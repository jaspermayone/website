import { svgPngResponse } from "@/lib/svg-png";
import { createElement } from "react";
import { WideDiagram } from "../BranchFlow";

export const dynamic = "force-static";

// The branch diagram as a PNG, made from the same component as the page, so
// the image in the feeds never goes out of date.
export async function GET() {
  return svgPngResponse(createElement(WideDiagram, { standalone: true }));
}
