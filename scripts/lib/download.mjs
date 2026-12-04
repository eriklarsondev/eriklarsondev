// fetches the fonts and brand marks the svgs embed

const FONTSOURCE = "https://cdn.jsdelivr.net/npm/@fontsource-variable";

// fetches a url, failing the build on a bad response
async function download(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${url}: HTTP ${res.status}`);
  }

  return res;
}

// a font file as base64
async function downloadFont(url) {
  const res = await download(url);
  const bytes = await res.arrayBuffer();

  return Buffer.from(bytes).toString("base64");
}

// a brand mark's path and the size of its square viewbox
async function downloadMark(url) {
  const res = await download(url);
  const file = await res.text();
  const viewBox = file.match(/viewBox="0 0 (\d+) \1"/);
  const paths = [...file.matchAll(/<path[^>]* d="([^"]+)"/g)].map(
    (match) => match[1],
  );

  if (!viewBox || paths.length !== 1) {
    throw new Error(`${url}: expected one path in a square viewbox`);
  }

  return { side: Number(viewBox[1]), path: paths[0] };
}

// geist and geist mono, pinned so rebuilds match
export async function loadFonts() {
  const [sans, mono] = await Promise.all([
    downloadFont(
      `${FONTSOURCE}/geist@5.3.0/files/geist-latin-wght-normal.woff2`,
    ),
    downloadFont(
      `${FONTSOURCE}/geist-mono@5.3.0/files/geist-mono-latin-wght-normal.woff2`,
    ),
  ]);

  return {
    sans: { name: "Geist", data: sans },
    mono: { name: "Geist Mono", data: mono },
  };
}

// each stack entry with its mark's path and viewbox size
export async function loadMarks(stack) {
  return Promise.all(
    stack.map(async ({ title, url }) => {
      const mark = await downloadMark(url);

      return { title, ...mark };
    }),
  );
}
