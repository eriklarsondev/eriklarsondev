// the overview panel: the stat row over the stack
import { GRID_WIDTH, gridLine } from "./grid.mjs";
import { svg, tag } from "./markup.mjs";
import { stackBand } from "./stack.mjs";
import { statBand } from "./stats.mjs";
import { themeStyle } from "./style.mjs";

// one image sharing a single line between the two rows, since github leaves a
// gap under each inline image. the fill keeps it readable if the page and
// system themes differ
export function overview({ stats, marks, fonts }) {
  const statRow = statBand({ top: 0, stats });
  const stackRow = stackBand({ top: statRow.height, marks });
  const height = statRow.height + stackRow.height + 1;
  const between = statRow.height + 0.5;

  return svg({
    width: GRID_WIDTH,
    height,
    title: `${statRow.title}. Stack: ${stackRow.title}`,
    body: [
      themeStyle([fonts.sans, fonts.mono]),
      tag("rect", {
        x: 0.5,
        y: 0.5,
        width: GRID_WIDTH - 1,
        height: height - 1,
        class: "f-background s-input",
      }),
      gridLine({ x1: 0, y1: between, x2: GRID_WIDTH, y2: between }),
      ...statRow.body,
      ...stackRow.body,
    ],
  });
}
