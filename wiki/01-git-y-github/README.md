# 01 — Git y GitHub Profesional

Guía consolidada y actualizada a **Git 2.x+** y buenas prácticas modernas de **GitHub** (incluyendo `main`, `git switch`, `git restore`, llaves SSH **Ed25519** y `git stash push`).

*Documentación oficial:* [Pro Git Book (`git-scm.com/book`)](https://git-scm.com/book/en/v2) · [GitHub SSH Docs](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

---

## 1. Ciclo de vida de los archivos y áreas de Git

```mermaid
flowchart LR
    WD["Working Directory\n(Untracked / Modified)"] -- "git add" --> SA["Staging Area (Index)\n(Staged)"]
    SA -- "git commit" --> LR["Repositorio Local (.git)\n(Committed)"]
    LR -- "git push" --> RR["Repositorio Remoto\n(GitHub / origin)"]
    RR -- "git fetch / pull" --> LR
    SA -- "git restore --staged" --> WD
```

| Estado | Significado | Cómo moverlo |
|---|---|---|
| **Untracked** | Archivo nuevo que Git aún no rastrea | `git add <archivo>` |
| **Unstaged (Modified)** | Archivo rastreado con cambios aún no preparados | `git add <archivo>` o `git restore <archivo>` |
| **Staged** | Cambios preparados en el índice para el próximo commit | `git commit -m "..."` o `git restore --staged <archivo>` |
| **Tracked (Committed)** | Instantánea guardada de forma atómica en `.git` | `git push origin main` |

### Comandos esenciales de terminal (UNIX / Git Bash)
* Navegación: `pwd`, `ls -la`, `cd <ruta>`, `cd ..`, `cd ~`
* Archivos: `mkdir <dir>`, `touch <archivo>`, `cat <archivo>`, `rm <archivo>`
* Productividad: `history`, `!<num>`, `clear` (`Ctrl+L`), autocompletado con `Tab`, `<cmd> --help`

---

## 2. Inspección del historial y diferencias

```bash
git status                              # Estado actual del árbol y rama
git show <commit>                       # Detalle de un commit específico
git diff <commitA> <commitB>            # Diferencia exacta entre dos commits
git log --oneline --graph --decorate    # Grafo compacto de ramas e historial
git log --stat -n 5                     # Últimos 5 commits con resumen de líneas
git log -p <archivo>                    # Historial completo de parches de un archivo
git log --author="Nombre" --grep="fix"  # Filtrar por autor y mensaje
git log -S "textoBuscado"               # Commits que agregaron/borraron un texto
```

### Búsqueda rápida en el repositorio (`git grep`)
```bash
git grep -n "color"         # Muestra archivo y número de línea
git grep -c "color"         # Cuenta apariciones por archivo
git grep -c "<p>"           # Busca fragmentos HTML o símbolos
```

---

## 3. Ramas (Branches), Merge y Conflictos

Una rama en Git es simplemente un **puntero móvil** hacia un commit. `HEAD` señala la rama o commit activo.

```bash
# Comandos modernos recomendados (Git 2.23+)     # Equivalente clásico
git switch -c feature/login                     # git checkout -b feature/login
git switch main                                 # git checkout main
git merge feature/login                         # Fusiona feature/login sobre la rama actual
git branch -d feature/login                     # Borra la rama ya fusionada
```

### Flujo estándar en equipos
* `main` (antes `master`): siempre estable y desplegable a producción (protegida con revisión obligatoria vía **Pull Request**).
* `feature/*`: nuevas funcionalidades desarrolladas en aislamiento.
* `hotfix/*`: correcciones urgentes directas sobre producción.

### Resolución de conflictos
Cuando dos ramas modifican las mismas líneas, Git marca los archivos como **Unmerged** e inserta marcadores (`<<<<<<<`, `=======`, `>>>>>>>`). Pasos para resolver:
1. Abrir el archivo y elegir o combinar los cambios correctos.
2. Ejecutar `git add <archivo-resuelto>`.
3. Finalizar con `git commit`.

---

## 4. `git restore`, `git rm`, `git reset` y `git reflog`

| Comando | Qué hace | ¿Destructivo? |
|---|---|---|
| `git restore --staged <archivo>` *(moderno de `git reset HEAD`)* | Saca el archivo de Staging sin perder los cambios en disco | No |
| `git rm --cached <archivo>` | Deja de trackear el archivo en Git pero lo conserva en disco | No (cuidado en remotos) |
| `git rm -f <archivo>` | Elimina el archivo de Git y del disco (permanece en commits previos) | Sí (en working tree) |
| `git reset --soft <commit>` | Retrocede `HEAD` manteniendo los cambios en Staging | Reescribe historial local |
| `git reset --hard <commit>` | Retrocede `HEAD` y **descarta** cambios en Staging y Working Directory | **Muy destructivo** |

> **Red de seguridad (`git reflog`):** Git registra localmente cada movimiento de `HEAD` durante ~30–90 días. Si un `reset` salió mal, `git reflog` permite recuperar el hash perdido y volver con `git switch -c rescate <hash>` o `git reset --hard <hash>`.

---

## 5. Remotos, Pull Requests, Forks y Tags

```bash
# Conectar un repo local existente a GitHub
git remote add origin git@github.com:usuario/repo.git
git remote -v
git push -u origin main

# Flujo Open Source con Fork + upstream
git remote add upstream https://github.com/org/proyecto-original.git
git fetch upstream
git switch main && git merge upstream/main
git push origin main
```

### Tags (versionado semántico / releases)
```bash
git tag -a v1.0.0 -m "Primera versión estable"
git tag                         # Listar tags locales
git push origin --tags          # Publicar tags en el remoto
git tag -d v1.0.0 && git push origin :refs/tags/v1.0.0  # Borrar local y remoto
```

---

## 6. Autenticación SSH con GitHub (Ed25519)

En criptografía asimétrica, la **llave pública** (`.pub`) se carga en GitHub y la **llave privada** nunca sale de tu equipo.

```bash
# 1. Generar par de llaves moderno (Ed25519 recomendado hoy por GitHub)
ssh-keygen -t ed25519 -C "tu-email@example.com"

# 2. Iniciar agente SSH y registrar la llave privada
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 3. Probar autenticación y cambiar remoto a SSH
ssh -T git@github.com
git remote set-url origin git@github.com:usuario/repo.git
```

---

## 7. `git stash`: pausar cambios temporales (LIFO)

Útil para cambiar de rama rápidamente sin crear un commit incompleto:

```bash
git stash push -u -m "wip: ajuste de estilos"  # Guarda tracked + untracked (-u)
git stash list                                 # Lista la pila (stash@{0} es el más reciente)
git stash pop                                  # Aplica el último y lo elimina de la pila
git stash apply stash@{1}                      # Aplica uno específico sin borrarlo
git stash branch fix/recuperado stash@{0}      # Crea una rama nueva con ese stash
git stash drop stash@{0}                       # Elimina un elemento puntual
```
