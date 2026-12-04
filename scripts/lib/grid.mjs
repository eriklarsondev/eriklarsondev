// the tile grid the overview panel is laid on
import { tag } from "./markup.mjs";

// twelve square tiles across, shared by the stat row and the stack so their
// lines meet. +1 for the closing border
export const TILE = 60;
export const COLUMNS = 12;
export const GRID_WIDTH = TILE * COLUMNS + 1;

// a one-pixel border line, on a half pixel so it stays sharp
export function gridLine({ x1, y1, x2, y2 }) {
  return tag("line", { x1, y1, x2, y2, class: "s-input" });
}

// the inner lines of a band of cells that starts at top.
// the outline is drawn once, around the whole panel
export function dividers({ top, columns, rows, cellWidth, cellHeight }) {
  const bottom = top + rows * cellHeight + 1;
  const lines = [];

  for (let column = 1; column < columns; column++) {
    const x = column * cellWidth + 0.5;
    lines.push(gridLine({ x1: x, y1: top, x2: x, y2: bottom }));
  }

  for (let row = 1; row < rows; row++) {
    const y = top + row * cellHeight + 0.5;
    lines.push(gridLine({ x1: 0, y1: y, x2: GRID_WIDTH, y2: y }));
  }

  return lines;
}
