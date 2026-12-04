// the link buttons under the overview panel
import { brandMark, svg, tag } from "./markup.mjs";
import { MONO_ADVANCE, TRACKING, monoText, themeStyle } from "./style.mjs";

// the site's primary button: a label, then an arrow in its own cell
export function siteButton({ label, fonts }) {
  const height = 44;
  const size = 12;

  // no tracking after the last letter
  const labelWidth =
    label.length * size * MONO_ADVANCE + (label.length - 1) * size * TRACKING;
  const divider = 20 + labelWidth + 20;
  const width = divider + 14 + 16 + 14;

  return svg({
    width,
    height,
    title: label,
    body: [
      themeStyle([fonts.mono]),
      tag("rect", { width, height, class: "f-primary" }),
      monoText({
        x: 20,
        y: height / 2 + 4.2,
        size,
        className: "f-primaryForeground",
        text: label,
      }),
      tag("line", {
        x1: divider + 0.5,
        y1: 0,
        x2: divider + 0.5,
        y2: height,
        class: "s-primaryForeground",
        "stroke-opacity": 0.25,
      }),
      // the site's external link arrow
      tag(
        "g",
        {
          transform: `translate(${divider + 14} ${height / 2 - 8}) scale(${16 / 24})`,
          class: "s-primaryForeground",
          fill: "none",
          "stroke-width": 2,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        },
        tag("path", { d: "M7 17 17 7M8 7h9v9" }),
      ),
    ],
  });
}

// the site's outline button around a brand mark
export function iconButton({ title, path }) {
  const size = 44;
  const iconSize = 18;
  const inset = (size - iconSize) / 2;

  return svg({
    width: size,
    height: size,
    title,
    body: [
      themeStyle(),
      tag("rect", {
        x: 0.5,
        y: 0.5,
        width: size - 1,
        height: size - 1,
        class: "f-background s-input",
      }),
      brandMark({
        x: inset,
        y: inset,
        size: iconSize,
        side: 24,
        path,
        className: "f-foreground",
      }),
    ],
  });
}
