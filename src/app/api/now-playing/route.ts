import { getNowPlaying } from "@/lib/spotify";

// It reads live data, so the build must not make a static copy.
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getNowPlaying(), {
    headers: {
      // No browser and no CDN keeps a copy, so each request gets the song of
      // this moment. The server keeps an answer for 5 seconds (spotify.ts),
      // which stops many visitors from sending many requests to Spotify.
      "Cache-Control": "no-store",
    },
  });
}
