import { Resvg } from "@resvg/resvg-js";
import path from "node:path";
import { ReactElement } from "react";

// The font of the site. resvg loads no system fonts, so the PNG looks the
// same on every machine that builds it.
const fontFile = path.join(
  process.cwd(),
  "public/fonts/Balgin/BalginText-Light.otf"
);

// Render an SVG element to a PNG response. The blog feeds use this, because
// DEV and most feed readers remove inline SVG from a post.
export async function svgPngResponse(svg: ReactElement): Promise<Response> {
  const { renderToStaticMarkup } = await import("react-dom/server");
  const png = new Resvg(renderToStaticMarkup(svg), {
    font: {
      fontFiles: [fontFile],
      loadSystemFonts: false,
      defaultFontFamily: "Balgin Text",
    },
  })
    .render()
    .asPng();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
