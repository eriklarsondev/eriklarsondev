// builds the readme images as svg, styled after eriklarson.dev
//
//   node scripts/build-assets.mjs
//
// a readme can't load css, fonts or scripts, so it all goes into the svgs:
// fonts are embedded, brand marks are inlined, and each file switches between
// light and dark on its own (github wraps images in links, which breaks <picture>)
import { mkdir, writeFile } from "node:fs/promises";
import { iconButton, siteButton } from "./lib/buttons.mjs";
import { ICON_BUTTONS, SITE_BUTTON, STACK, STATS } from "./lib/content.mjs";
import { loadFonts, loadMarks } from "./lib/download.mjs";
import { overview } from "./lib/overview.mjs";

const OUT = new URL("../assets/", import.meta.url);

const fonts = await loadFonts();
const marks = await loadMarks(STACK);

const files = [
  ["overview.svg", overview({ stats: STATS, marks, fonts })],
  [`button-${SITE_BUTTON.slug}.svg`, siteButton({ ...SITE_BUTTON, fonts })],
  ...ICON_BUTTONS.map((button) => [
    `button-${button.slug}.svg`,
    iconButton(button),
  ]),
];

await mkdir(OUT, { recursive: true });

for (const [name, content] of files) {
  await writeFile(new URL(name, OUT), content);
}

console.log(`Wrote ${files.length} files to assets/`);
