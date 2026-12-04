// the site's colors and type, and the css each svg carries
import { escape, tag } from "./markup.mjs";

// the site's color tokens
const THEMES = {
  light: {
    background: "#ffffff",
    foreground: "#171717",
    mutedForeground: "#404040",
    primary: "#0a0a0a",
    primaryForeground: "#ffffff",
    input: "#d4d4d4",
  },
  dark: {
    background: "#0a0a0a",
    foreground: "#e8e8e8",
    mutedForeground: "#bababa",
    primary: "#ffffff",
    primaryForeground: "#0a0a0a",
    input: "#3a3a3a",
  },
};

// the site's normal font weight
const WEIGHT_NORMAL = 300;

// geist mono character width, in ems
export const MONO_ADVANCE = 0.6;

// letter spacing for lowercase labels, in ems
export const TRACKING = 0.04;

// .f-name (fill) and .s-name (stroke) classes for each token
function tokenRules(tokens) {
  return Object.entries(tokens)
    .map(
      ([name, color]) => `.f-${name}{fill:${color}}.s-${name}{stroke:${color}}`,
    )
    .join("");
}

function fontFace({ name, data }) {
  return `@font-face{font-family:'${name}';src:url(data:font/woff2;base64,${data}) format('woff2');font-weight:100 900}`;
}

// token classes for light and dark, plus any fonts to embed
export function themeStyle(fonts = []) {
  const css = [
    ...fonts.map((font) => fontFace(font)),
    tokenRules(THEMES.light),
    `@media (prefers-color-scheme:dark){${tokenRules(THEMES.dark)}}`,
  ];

  return tag("style", {}, css);
}

// a line of geist mono label text
export function monoText({ x, y, size, className, text }) {
  return tag(
    "text",
    {
      x,
      y,
      class: className,
      "font-family": "'Geist Mono'",
      "font-size": size,
      "font-weight": WEIGHT_NORMAL,
      "letter-spacing": TRACKING * size,
    },
    escape(text),
  );
}
