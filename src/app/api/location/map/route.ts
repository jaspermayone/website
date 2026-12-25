import { getLocation } from "@/lib/location";
import { mapUrl } from "@/lib/location-map";

function unavailable(status: number) {
  return new Response("No map right now", {
    status,
    headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
  });
}

/** A map of where I am, for the GitHub profile README. ?theme=dark is optional. */
export async function GET(request: Request) {
  const token = process.env.MAPBOX_TOKEN;
  if (!token) return unavailable(404);
  const theme =
    new URL(request.url).searchParams.get("theme") === "dark"
      ? "dark"
      : "light";

  try {
    const location = await getLocation();
    if (!location) return unavailable(404);

    // Next.js keeps the image by its Mapbox address. Other query parameters on
    // our own address (GitHub adds a version) cause no new Mapbox request.
    const image = await fetch(mapUrl(location, theme, token), {
      cache: "force-cache",
      next: { revalidate: 24 * 60 * 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!image.ok) {
      console.error("Mapbox error:", image.status);
      return unavailable(502);
    }
    return new Response(await image.arrayBuffer(), {
      headers: {
        "Content-Type": image.headers.get("content-type") ?? "image/png",
        "Cache-Control": "public, max-age=600, s-maxage=600",
      },
    });
  } catch (error) {
    // Only the name: the message can hold the address, which has the token.
    console.error("Map failed:", error instanceof Error ? error.name : "error");
    return unavailable(502);
  }
}
