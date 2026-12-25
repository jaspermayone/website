import { getLocation } from "@/lib/location";
import { mapUrl } from "@/lib/location-map";

// After an error, wait before the next Mapbox request. A visitor can miss the
// CDN with random query parameters, and Next.js does not keep an error.
const RETRY_AFTER = 60 * 1000;
// One time for each size, so a failure of the small map of the home page does
// not blank the README banner.
const retryAt = { banner: 0, thumb: 0 };

/** The profile README has one fixed address, so every copy must be checked. */
function imageResponse(body: BodyInit, type: string, seconds: number) {
  return new Response(body, {
    headers: {
      "Content-Type": type,
      // GitHub and browsers ask again each time. The Vercel CDN answers them.
      "Cache-Control": "no-cache",
      "Vercel-CDN-Cache-Control": `public, max-age=${seconds}`,
    },
  });
}

/** A thin empty image, because a README cannot hide a broken one. */
function blank() {
  return imageResponse(
    '<svg xmlns="http://www.w3.org/2000/svg" width="742" height="1"/>',
    "image/svg+xml",
    60
  );
}

/** A map of where I am, for the GitHub profile README. ?theme=dark and ?size=thumb are optional. */
export async function GET(request: Request) {
  const token = process.env.MAPBOX_TOKEN;
  const params = new URL(request.url).searchParams;
  const theme = params.get("theme") === "dark" ? "dark" : "light";
  // ?size=thumb is the small square map of the home page.
  const thumb = params.get("size") === "thumb";
  const size = thumb ? "thumb" : "banner";
  if (!token || Date.now() < retryAt[size]) return blank();

  try {
    const location = await getLocation();
    if (!location) return blank();

    // Next.js keeps a good image by its Mapbox address, with no end date. An
    // old entry would refresh in the background, where errors skip the backoff.
    const image = await fetch(mapUrl(location, theme, token, thumb), {
      cache: "force-cache",
      next: { revalidate: false },
      signal: AbortSignal.timeout(8000),
    });
    if (!image.ok) throw new Error(`Mapbox ${image.status}`);
    return imageResponse(
      await image.arrayBuffer(),
      image.headers.get("content-type") ?? "image/png",
      600
    );
  } catch (error) {
    retryAt[size] = Date.now() + RETRY_AFTER;
    // Never log the address: it has the token, which is public but ours.
    const reason = error instanceof Error ? error : new Error("unknown");
    console.error(
      "Map failed:",
      reason.message.startsWith("Mapbox ") ? reason.message : reason.name
    );
    return blank();
  }
}
