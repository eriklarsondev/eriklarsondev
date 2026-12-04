// the stat row at the top of the overview panel
import { COLUMNS, TILE, dividers } from "./grid.mjs";
import { escape, tag } from "./markup.mjs";
import { monoText } from "./style.mjs";

const INSET = 16;
const LABEL_SIZE = 12;
const VALUE_SIZE = 14;
const LEADING = 20;

// baselines from the band's top. the band ends one line below the last
const LABEL_BASELINE = 28;
const VALUE_BASELINE = 52;

// one cell's mono label over its lines of text
function statCell({ x, top, label, lines }) {
  const labelText = monoText({
    x,
    y: top + LABEL_BASELINE,
    size: LABEL_SIZE,
    className: "f-mutedForeground",
    text: label,
  });

  const valueTexts = lines.map((line, i) =>
    tag(
      "text",
      {
        x,
        y: top + VALUE_BASELINE + i * LEADING,
        class: "f-foreground",
        "font-family": "Geist",
        "font-size": VALUE_SIZE,
      },
      escape(line),
    ),
  );

  return [labelText, ...valueTexts];
}

// one cell per stat, splitting the grid's width evenly
export function statBand({ top, stats }) {
  const cellWidth = (TILE * COLUMNS) / stats.length;
  const mostLines = Math.max(...stats.map((stat) => stat.lines.length));
  const height = VALUE_BASELINE + mostLines * LEADING;

  const cells = stats.flatMap(({ label, lines }, i) =>
    statCell({ x: i * cellWidth + INSET, top, label, lines }),
  );

  const lines = dividers({
    top,
    columns: stats.length,
    rows: 1,
    cellWidth,
    cellHeight: height,
  });

  return {
    height,
    title: stats
      .map(({ label, lines }) => `${label}: ${lines.join(" ")}`)
      .join(" · "),
    body: [...lines, ...cells],
  };
}
