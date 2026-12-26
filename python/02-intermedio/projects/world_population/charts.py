"""
Generación de gráficos PNG reales con `matplotlib` (backend headless `Agg`).

Usar `matplotlib.use("Agg")` garantiza que funcione en Linux, WSL y tests automatizados
sin necesitar servidor gráfico X11/Wayland.
"""

from collections.abc import Sequence
from pathlib import Path

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter


def _format_population(value: float, _pos: int | None = None) -> str:
    if value >= 1_000_000_000:
        return f"{value / 1_000_000_000:.2f}B"
    if value >= 1_000_000:
        return f"{value / 1_000_000:.1f}M"
    if value >= 1_000:
        return f"{value / 1_000:.0f}K"
    return f"{value:.0f}"


def save_bar_chart(
    labels: Sequence[str],
    values: Sequence[float],
    title: str,
    output_path: Path,
    *,
    xlabel: str = "",
    ylabel: str = "Población",
) -> Path:
    """Genera y guarda un gráfico de barras legible en `output_path`."""
    output_path.parent.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(10, 5.5))
    bars = ax.bar(labels, values, color="#2563EB", edgecolor="#1E40AF", linewidth=0.8)

    ax.set_title(title, fontsize=14, fontweight="bold", pad=14)
    if xlabel:
        ax.set_xlabel(xlabel, fontsize=11)
    if ylabel:
        ax.set_ylabel(ylabel, fontsize=11)

    ax.yaxis.set_major_formatter(FuncFormatter(_format_population))
    ax.grid(axis="y", linestyle="--", alpha=0.35)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    if len(labels) > 6:
        plt.setp(ax.get_xticklabels(), rotation=25, ha="right")

    for bar, val in zip(bars, values, strict=True):
        ax.annotate(
            _format_population(val),
            xy=(bar.get_x() + bar.get_width() / 2, bar.get_height()),
            xytext=(0, 4),
            textcoords="offset points",
            ha="center",
            va="bottom",
            fontsize=8.5,
        )

    fig.tight_layout()
    fig.savefig(output_path, dpi=150)
    plt.close(fig)
    return output_path


def save_pie_chart(
    labels: Sequence[str],
    values: Sequence[float],
    title: str,
    output_path: Path,
) -> Path:
    """Genera y guarda un gráfico de torta (donut) con leyenda en `output_path`."""
    output_path.parent.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(9, 6))
    wedges, _texts, _autotexts = ax.pie(
        values,
        autopct="%1.1f%%",
        startangle=140,
        pctdistance=0.8,
        wedgeprops={"width": 0.45, "edgecolor": "white", "linewidth": 1.2},
    )
    ax.legend(
        wedges,
        [f"{label} ({val:.2f}%)" for label, val in zip(labels, values, strict=True)],
        title="Países (% mundial)",
        loc="center left",
        bbox_to_anchor=(1.0, 0.5),
        frameon=False,
    )
    ax.set_title(title, fontsize=14, fontweight="bold", pad=14)
    ax.axis("equal")

    fig.tight_layout()
    fig.savefig(output_path, dpi=150, bbox_inches="tight")
    plt.close(fig)
    return output_path
