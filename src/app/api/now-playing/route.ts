import { getNowPlaying } from "@/lib/spotify";

// It reads live data, so the build must not make a static copy.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getNowPlaying(), {
    headers: {
      // The widget asks again every 20 seconds and must get a new answer, so
      // the browser keeps nothing. The CDN keeps one answer for 15 seconds,
      // which all visitors share, and serves no stale copy after that.
      "Cache-Control": "public, max-age=0, s-maxage=15",
    },
  });
}
