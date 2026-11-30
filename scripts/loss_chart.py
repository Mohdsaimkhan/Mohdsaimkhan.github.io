"""Draw Pocket-SQL's training curve from its mlx-lm log into index.html (between the loss markers).

  python3 scripts/loss_chart.py ../pocket-sql/runs/qwen3-1.7b-lora/train.log
"""

import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOTAL = 2000  # planned iterations


def parse(log):
    train, val = [], []
    for line in Path(log).read_text().splitlines():
        if m := re.match(r"\s*(\d+)\s+val\s+([\d.]+)", line):
            val.append((int(m[1]), float(m[2])))
        elif m := re.match(r"\s*(\d+)\s+([\d.]+)\s", line):
            train.append((int(m[1]), float(m[2])))
    return train, val


def svg(train, val):
    W, H, L, R, T, B = 560, 300, 44, 16, 18, 34
    lo, hi = math.log10(0.05), math.log10(5)
    x = lambda s: L + (W - L - R) * s / TOTAL
    y = lambda v: T + (H - T - B) * (hi - math.log10(max(v, 0.05))) / (hi - lo)
    path = lambda pts: "M" + " L".join(f"{x(s):.1f},{y(v):.1f}" for s, v in pts)
    last_step = max(s for s, _ in train)

    out = [f'<svg viewBox="0 0 {W} {H}" role="img" aria-labelledby="loss-t loss-d">',
           '<title id="loss-t">Pocket-SQL training loss</title>',
           f'<desc id="loss-d">Validation loss fell from {val[0][1]:.2f} at step {val[0][0]} to {val[-1][1]:.3f} at step {val[-1][0]}; '
           f'training loss at step {train[-1][0]} was {train[-1][1]:.3f}. Training runs to step {TOTAL}.</desc>',
           '<g class="grid axis">']
    for v in (0.1, 0.3, 1, 3):
        out.append(f'<line x1="{L}" x2="{W - R}" y1="{y(v):.1f}" y2="{y(v):.1f}"/><text x="{L - 8}" y="{y(v) + 4:.1f}" text-anchor="end">{v:g}</text>')
    for s in range(0, TOTAL + 1, 500):
        out.append(f'<text x="{x(s):.1f}" y="{H - 12}" text-anchor="middle">{s}</text>')
    out.append('</g>')
    # the part still to run
    out.append(f'<rect x="{x(last_step):.1f}" y="{T}" width="{x(TOTAL) - x(last_step):.1f}" height="{H - T - B}" fill="currentColor" opacity=".04"/>')
    out.append(f'<text class="ann-2" x="{(x(last_step) + x(TOTAL)) / 2:.1f}" y="{T + 16}" text-anchor="middle">still training</text>')
    out.append(f'<path class="train" d="{path(train)}"/>')
    out.append(f'<path class="val" d="{path(val)}"/>')
    for s, v in val:
        out.append(f'<circle class="val-pt" cx="{x(s):.1f}" cy="{y(v):.1f}" r="3.5"/>')
    s, v = val[-1]
    out.append(f'<text class="ann" x="{x(s) + 8:.1f}" y="{y(v) - 10:.1f}">validation {v:.3f}</text>')
    out.append(f'<text class="ann-2" x="{x(train[0][0]) + 10:.1f}" y="{y(train[0][1]) + 4:.1f}">training</text>')
    out.append("</svg>")
    return "".join(out)


def main():
    train, val = parse(sys.argv[1])
    page = ROOT / "index.html"
    s = page.read_text()
    a, b = "<!-- loss:start -->", "<!-- loss:end -->"
    s = s[: s.index(a) + len(a)] + "\n          " + svg(train, val) + "\n          " + s[s.index(b):]
    page.write_text(s)
    print(f"chart updated: {len(train)} training points, {len(val)} validation points, last step {train[-1][0]}")


if __name__ == "__main__":
    main()
