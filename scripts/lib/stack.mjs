// the stack at the bottom of the overview panel
import { COLUMNS, TILE, dividers } from "./grid.mjs";
import { brandMark } from "./markup.mjs";

const ICON_SIZE = 24;
const INSET = (TILE + 1 - ICON_SIZE) / 2;

// a brand mark centered in each tile, twelve to a row
export function stackBand({ top, marks }) {
  const rows = Math.ceil(marks.length / COLUMNS);

  const tiles = marks.map(({ side, path }, i) => {
    const column = i % COLUMNS;
    const row = Math.floor(i / COLUMNS);

    return brandMark({
      x: column * TILE + INSET,
      y: top + row * TILE + INSET,
      size: ICON_SIZE,
      side,
      path,
      className: "f-primary",
    });
  });

  const lines = dividers({
    top,
    columns: COLUMNS,
    rows,
    cellWidth: TILE,
    cellHeight: TILE,
  });

  return {
    height: rows * TILE,
    title: marks.map((mark) => mark.title).join(", "),
    body: [...lines, ...tiles],
  };
}
