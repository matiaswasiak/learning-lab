"""Prepara el directorio temporal `site_docs/` para compilar el portal con MkDocs Material.

- Copia todos los archivos `.md` del monorepo manteniendo la estructura de carpetas.
- Convierte `README.md` raíz en `index.md` (y cualquier enlace relativo a archivos de código
  fuente como `.py`, `.js`, `.ts`, `.java`, `.html`, `.css`, `.scss`, `.graphql`, `.env.example`
  en enlaces directos al blob correspondiente en GitHub para evitar 404 en el portal estático).
"""

from __future__ import annotations

import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "site_docs"
REPO_BLOB_BASE = "https://github.com/matiaswasiak/learning-lab/blob/main"
REPO_TREE_BASE = "https://github.com/matiaswasiak/learning-lab/tree/main"

EXCLUDED_DIRS = {
    ".git",
    ".github",
    ".venv",
    "node_modules",
    "site_docs",
    "site",
    "scripts",
    "_templates",
    "docker",
    "aws",
}

LINK_RE = re.compile(r"(?<!!)\[([^\]]+)\]\(([^)]+)\)")


def rewrite_link(match: re.Match[str], src_file: pathlib.Path) -> str:
    label, raw_target = match.group(1), match.group(2).strip()
    if raw_target.startswith(("http://", "https://", "mailto:", "#")):
        return match.group(0)

    target_path, sep, anchor = raw_target.partition("#")
    anchor_suffix = f"#{anchor}" if sep else ""

    resolved = (src_file.parent / target_path).resolve()
    try:
        rel_from_root = resolved.relative_to(ROOT)
    except ValueError:
        return match.group(0)

    # Si apunta a un directorio con README.md incluido en el sitio, enlazar al README interno
    if resolved.is_dir():
        readme = resolved / "README.md"
        if readme.exists() and rel_from_root.parts[0] not in EXCLUDED_DIRS:
            rel_md = readme.relative_to(ROOT)
            dest_parent = (OUT / src_file.relative_to(ROOT)).parent
            if src_file == ROOT / "README.md":
                dest_parent = OUT
            rel_link = pathlib.Path(rel_md).as_posix()
            # Calcular relativo desde el archivo destino en OUT
            computed = pathlib.Path(
                __import__("os").path.relpath(OUT / rel_md, dest_parent)
            ).as_posix()
            return f"[{label}]({computed}{anchor_suffix})"
        return f"[{label}]({REPO_TREE_BASE}/{rel_from_root.as_posix()})"

    # Si apunta a un .md que se publica dentro del portal, mantener enlace interno relativo
    if resolved.is_file() and resolved.suffix.lower() == ".md":
        if rel_from_root.parts[0] in EXCLUDED_DIRS:
            return f"[{label}]({REPO_BLOB_BASE}/{rel_from_root.as_posix()}{anchor_suffix})"
        dest_target = OUT / ("index.md" if rel_from_root == pathlib.Path("README.md") else rel_from_root)
        dest_parent = OUT if src_file == ROOT / "README.md" else (OUT / src_file.relative_to(ROOT)).parent
        computed = pathlib.Path(__import__("os").path.relpath(dest_target, dest_parent)).as_posix()
        return f"[{label}]({computed}{anchor_suffix})"

    # Cualquier archivo de código fuente (.py, .ts, .js, .java, etc.) apunta a GitHub blob
    return f"[{label}]({REPO_BLOB_BASE}/{rel_from_root.as_posix()}{anchor_suffix})"


def build_site_docs() -> int:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True, exist_ok=True)

    count = 0
    for md_file in sorted(ROOT.rglob("*.md")):
        rel = md_file.relative_to(ROOT)
        if any(part in EXCLUDED_DIRS for part in rel.parts):
            continue

        dest = OUT / ("index.md" if rel == pathlib.Path("README.md") else rel)
        dest.parent.mkdir(parents=True, exist_ok=True)

        content = md_file.read_text(encoding="utf-8")
        rewritten = LINK_RE.sub(lambda m: rewrite_link(m, md_file), content)
        dest.write_text(rewritten, encoding="utf-8")
        count += 1

    return count


if __name__ == "__main__":
    copied = build_site_docs()
    print(f"Prepared {copied} Markdown pages in {OUT}")
