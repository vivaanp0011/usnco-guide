/* eslint-disable @typescript-eslint/no-require-imports */
const { readFile, writeFile } = require("node:fs/promises");
const fontkit = require("fontkit");
const sharp = require("sharp");

function font(family, style = "normal") {
  return fontkit.openSync(
    "node_modules/@fontsource-variable/" +
      family +
      "/files/" +
      family +
      "-latin-wght-" +
      style +
      ".woff2",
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
  const serif = font("newsreader");
  const italic = font("newsreader", "italic");
  const sans = font("dm-sans");
  const ink = "#1c1b2e";
  const purple = "#6342c8";
  const text = "#444459";
  const title = line(serif, "USNCO", 99, 69, 287, ink, -4, 1.6);
  const lettering = [
    line(sans, "U.S. NATIONAL CHEMISTRY OLYMPIAD", 17, 74, 160, purple, 2.25, 0.68),
    title,
    line(italic, "Guide", 99, title.right + 21, 287, purple, -3, 1.1),
    line(sans, "Free lessons, interactive models and", 29, 74, 365, text, -0.4, 0.32),
    line(sans, "practice for the Local and National Exams.", 29, 74, 405, text, -0.4, 0.32),
    line(sans, "usncoguide.vercel.app", 21, 122, 549, purple, 0, 0.58),
  ];
  if (lettering.some((row) => row.right > 672)) throw Error("Cover text overlaps illustration");
  const backdrop = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="paper" x1="0" x2="1" y1="0" y2="0.28">
        <stop offset="0" stop-color="#fcfcfa"/><stop offset="1" stop-color="#efebff"/>
      </linearGradient>
      <pattern id="dots" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#6745d2" opacity=".26"/></pattern>
      <linearGradient id="fade"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <mask id="mask"><rect width="1200" height="630" fill="url(#fade)"/></mask>
    </defs>
    <rect width="1200" height="630" fill="url(#paper)"/>
    <rect width="1200" height="630" mask="url(#mask)" fill="url(#dots)"/>
    ${lettering.map((row) => row.svg).join("")}
    </svg>`);
  const artwork = await sharp("public/chemistry.webp").resize(576).png().toBuffer();
  const icon = await sharp("src/app/icon.svg").resize(36).png().toBuffer();
  await sharp(backdrop)
    .composite([
      { input: artwork, top: 120, left: 611 },
      { input: icon, top: 524, left: 74 },
    ])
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
