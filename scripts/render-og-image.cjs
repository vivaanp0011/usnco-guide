/* eslint-disable @typescript-eslint/no-require-imports */
const { readFile, writeFile } = require("node:fs/promises");
const fontkit = require("fontkit");
const sharp = require("sharp");

function font(family) {
  return fontkit.openSync(
    "node_modules/@fontsource-variable/" + family + "/files/" + family + "-latin-wght-normal.woff2",
  );
}

// Converting glyphs to paths keeps this build independent of installed fonts.
function line(font, label, size, x, baseline, color, tracking = 0, stroke = 0) {
  const { glyphs, positions } = font.layout(label);
  const scale = size / font.unitsPerEm;
  let paths = "";
  for (const [i, glyph] of glyphs.entries()) {
    const { xAdvance, xOffset, yOffset } = positions[i];
    const transform =
      "translate(" +
      (x + xOffset * scale) +
      " " +
      (baseline - yOffset * scale) +
      ") scale(" +
      scale +
      " " +
      -scale +
      ")";
    paths += '<path d="' + glyph.path.toSVG() + '" transform="' + transform + '"/>';
    x += xAdvance * scale + tracking;
  }
  return {
    right: x,
    svg:
      '<g fill="' +
      color +
      '" stroke="' +
      color +
      '" stroke-linejoin="round" stroke-width="' +
      stroke / scale +
      '">' +
      paths +
      "</g>",
  };
}

async function renderCover() {
  const sans = font("hanken-grotesk");
  const ink = "#191918";
  const text = "#3d3c39";
  const lettering = [
    line(sans, "USNCO Guide", 84, 62, 440, ink, -3, 2.2),
    line(sans, "Free lessons, interactive models and practice", 30, 66, 508, text, -0.3, 0.3),
    line(sans, "for the U.S. National Chemistry Olympiad", 30, 66, 548, text, -0.3, 0.3),
  ];
  if (lettering.some((row) => row.right > 1140)) throw Error("Cover text overflows");
  const words = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">' +
      lettering.map((row) => row.svg).join("") +
      "</svg>",
  );
  const artwork = await sharp("public/art/hero.webp").resize(1200, 340).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
    .composite([{ input: artwork, top: 0, left: 0 }, { input: words }])
    .png({ compressionLevel: 9 })
    .toFile("public/og-image.png");
}

async function renderFavicon() {
  const src = await readFile("src/app/icon.svg");
  const sizes = [16, 32, 48, 64];
  const pngs = await Promise.all(sizes.map((size) => sharp(src).resize(size).png().toBuffer()));
  // ICONDIR followed by one 16-byte ICONDIRENTRY per embedded PNG.
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((size, i) => {
    const start = 6 + 16 * i;
    header[start] = header[start + 1] = size;
    header.writeUInt16LE(1, start + 4);
    header.writeUInt16LE(32, start + 6);
    header.writeUInt32LE(pngs[i].length, start + 8);
    header.writeUInt32LE(offset, start + 12);
    offset += pngs[i].length;
  });
  await writeFile("src/app/favicon.ico", Buffer.concat([header, ...pngs]));
}

Promise.all([renderCover(), renderFavicon()]).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
