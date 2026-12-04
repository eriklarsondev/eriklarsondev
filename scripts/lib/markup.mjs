// writes svg markup

export function escape(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// one svg element. attributes keep their order; children must already be escaped
export function tag(name, attributes = {}, children = []) {
  const attrs = Object.entries(attributes)
    .map(([key, value]) => ` ${key}="${escape(String(value))}"`)
    .join("");
  const content = [children].flat().join("");

  if (content === "") {
    return `<${name}${attrs}/>`;
  }

  return `<${name}${attrs}>${content}</${name}>`;
}

// a complete svg file, with a title for screen readers
export function svg({ width, height, title, body }) {
  const root = tag(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width,
      height,
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": title,
    },
    [tag("title", {}, escape(title)), ...body],
  );

  return `${root}\n`;
}

// a brand mark scaled into a square at (x, y)
export function brandMark({ x, y, size, side, path, className }) {
  return tag(
    "g",
    { transform: `translate(${x} ${y}) scale(${size / side})` },
    tag("path", { d: path, class: className }),
  );
}
