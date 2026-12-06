/* eslint-disable @typescript-eslint/no-require-imports */
const { writeFile } = require("node:fs/promises");
const React = require("react");
const { ImageResponse } = require("next/og");

const fontSources = {
  syne: "https://fonts.gstatic.com/s/syne/v24/8vIS7w4qzmVxsWxjBZRjr0FKM_3fvj6k.ttf",
  outfit: "https://fonts.gstatic.com/s/outfit/v15/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC1C4E.ttf",
};

async function loadFont(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return await response.arrayBuffer();
}

async function main() {
  const [syne, outfit] = await Promise.all([
    loadFont(fontSources.syne),
    loadFont(fontSources.outfit),
  ]);

  const image = new ImageResponse(
    React.createElement(
      "div",
      {
        style: {
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#030303",
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(255,255,255,0.14), transparent 60%)",
          color: "#fafafa",
          padding: "76px 84px 64px",
          fontFamily: "Outfit",
        },
      },
      React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column" } },
        React.createElement(
          "div",
          {
            style: {
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#a3a3a3",
            },
          },
          "U.S. National Chemistry Olympiad",
        ),
        React.createElement(
          "div",
          {
            style: {
              marginTop: 28,
              fontFamily: "Syne",
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
            },
          },
          "The USNCO Guide",
        ),
        React.createElement("div", {
          style: {
            marginTop: 32,
            width: 84,
            height: 3,
            backgroundColor: "#fafafa",
          },
        }),
        React.createElement(
          "div",
          {
            style: {
              marginTop: 28,
              maxWidth: 820,
              fontSize: 32,
              lineHeight: 1.35,
              color: "#a3a3a3",
            },
          },
          "Free lessons, practice, and a 13-question diagnostic for the Local and National Exams.",
        ),
      ),
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#737373",
          },
        },
        React.createElement("div", null, "Independent study guide"),
        React.createElement("div", null, "Not affiliated with ACS"),
        React.createElement("div", null, "usncoguide.vercel.app"),
      ),
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Syne", data: syne, weight: 700, style: "normal" },
        { name: "Outfit", data: outfit, weight: 400, style: "normal" },
      ],
    },
  );

  const bytes = Buffer.from(await image.arrayBuffer());
  await writeFile("public/og-image.png", bytes);
  console.log(`wrote ${bytes.length} bytes`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
