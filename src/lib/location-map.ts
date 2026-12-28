import { homeAreas } from "./defs";
import { LiveLocation } from "./types";

export type MapTheme = "light" | "dark";
export type MapSize = "banner" | "thumb" | "large";

const STYLES: Record<MapTheme, string> = {
  light: "mapbox/streets-v12",
  dark: "mapbox/navigation-night-v1",
};
// The green of the site, light and dark.
const PIN_COLOR: Record<MapTheme, string> = {
  light: "4c6b57",
  dark: "a8d0b8",
};
// At zoom 9 the banner is about 90 km wide in New England, so the map shows an
// area and not a street.
const SIZES: Record<MapSize, { pixels: string; zoom: number }> = {
  // The width of the text on a GitHub profile. The height keeps it a banner.
  banner: { pixels: "742x200@2x", zoom: 9 },
  // The small square map of the widget on the home page.
  thumb: { pixels: "160x160@2x", zoom: 8 },
  // The map in the popup of that widget.
  large: { pixels: "600x400@2x", zoom: 9 },
};

/**
 * The Mapbox image address. It uses only the stored location, which holds the
 * middle of a home area or rounded coordinates, so the map is not exact.
 */
export function mapUrl(
  me: LiveLocation,
  theme: MapTheme,
  token: string,
  size: MapSize = "banner"
) {
  const { pixels, zoom } = SIZES[size];
  const bounds =
    me.home && homeAreas.find((area) => area.name === me.place)?.bounds;
  const frame = bounds
    ? `[${bounds.join(",")}]`
    : `${me.lng},${me.lat},${zoom},0`;
  // A pin at the stored point: the middle of a home area, or the rounded
  // coordinates of a trip. It is never the exact place.
  const pin = `pin-s+${PIN_COLOR[theme]}(${me.lng},${me.lat})`;
  // Do not encode the frame: Mapbox answers 404 when its commas are %2C.
  const url = new URL(
    `https://api.mapbox.com/styles/v1/${STYLES[theme]}/static/${pin}/${frame}/${pixels}`
  );
  if (bounds) url.searchParams.set("padding", "10");
  // The logo and the attribution stay on the image. The map license needs them.
  url.searchParams.set("access_token", token);
  return url;
}
