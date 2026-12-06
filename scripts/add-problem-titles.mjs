import fs from "node:fs";
import path from "node:path";

const dir = path.join(import.meta.dirname, "..", "content/problems");

function simplifyTex(tex) {
  return tex
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\rightleftharpoons/g, "⇌")
    .replace(/\\approx/g, "≈")
    .replace(/[{}\\^_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function latexToPlain(input) {
  return input
    .replace(/\*\*/g, "")
    .replace(/\$([^$]+)\$/g, (_, tex) => simplifyTex(tex))
    .replace(/\s+/g, " ")
    .trim();
}

function shortTitle(question) {
  const plain = latexToPlain(question);
  if (plain.length <= 72) return plain;
  return `${plain.slice(0, 69)}…`;
}

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const fp = path.join(dir, file);
  const src = fs.readFileSync(fp, "utf8");
  if (src.includes("title:")) {
    console.log("skip (has titles)", file);
    continue;
  }
  const blocks = src.split(/\n  \},\n/);
  let out = blocks[0];
  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i];
    const idM = block.match(/id: "([^"]+)"/);
    const qM = block.match(/question:\s*\n\s*"((?:[^"\\]|\\.)*)"/s)
      || block.match(/question:\s*"([^"]*)"/);
    if (idM && qM && !block.includes("title:")) {
      const title = shortTitle(qM[1]).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      const patched = block.replace(/(id: "[^"]+",)/, `$1\n    title: "${title}",`);
      out += `\n  },\n${patched}`;
    } else {
      out += `\n  },\n${block}`;
    }
  }
  if (out !== blocks[0]) {
    fs.writeFileSync(fp, out);
    console.log("updated", file);
  }
}