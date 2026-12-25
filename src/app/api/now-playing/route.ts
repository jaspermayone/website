import { getNowPlaying } from "@/lib/spotify";

// It reads live data, so the build must not make a static copy.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getNowPlaying(), {
    headers: {
      "Cache-Control":
        "public, max-age=30, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
