import { NowPlaying, NowPlayingResponse } from "./types";

const API = "https://api.spotify.com/v1/me";
const HOME = "https://open.spotify.com";
const TOP_ARTIST_CACHE = 6 * 60 * 60 * 1000;
const RESULT_CACHE = 30 * 1000;

interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  external_urls?: { spotify?: string };
  album?: { images?: { url: string; width?: number }[] };
}

let token: { value: string; expiresAt: number } | undefined;
type TopArtist = NowPlayingResponse["topArtist"];
let topArtist: { value: TopArtist; readAt: number } | undefined;
let result: { value: NowPlayingResponse; readAt: number } | undefined;

async function getAccessToken(): Promise<string | null> {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!id || !secret || !refreshToken) return null;
  if (token && Date.now() < token.expiresAt) return token.value;

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    // A 400 usually means that the refresh token passed its six months.
    throw new Error(
      `Spotify token error: ${response.status}. Run "bun run spotify-auth" to sign in again.`
    );
  }
  const data = await response.json();
  token = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };
  return token.value;
}

async function spotify(path: string, accessToken: string) {
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 204) return null;
  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.status} for ${path}`);
  }
  return response.json();
}

function toNowPlaying(
  track: SpotifyTrack,
  playing: boolean,
  playedAt?: string
): NowPlaying {
  const at = playedAt ? Date.parse(playedAt) : NaN;
  return {
    ...(Number.isNaN(at) ? {} : { playedAt: at }),
    track: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    url: track.external_urls?.spotify ?? HOME,
    playing,
    // Spotify lists the cover from large to small. 300 px is the middle one.
    image: (track.album?.images?.[1] ?? track.album?.images?.[0])?.url,
  };
}

async function getCurrent(accessToken: string): Promise<NowPlaying | null> {
  const now = await spotify("/player/currently-playing", accessToken);
  // Podcasts have another shape, so they fall through to the last song.
  // A paused song is not in the recent list yet, so use it as the last one.
  if (now?.item?.artists) return toNowPlaying(now.item, now.is_playing);
  const recent = await spotify("/player/recently-played?limit=1", accessToken);
  const last = recent?.items?.[0];
  return last?.track ? toNowPlaying(last.track, false, last.played_at) : null;
}

async function getTopArtist(accessToken: string): Promise<TopArtist> {
  if (topArtist && Date.now() - topArtist.readAt < TOP_ARTIST_CACHE) {
    return topArtist.value;
  }
  const top = await spotify(
    "/top/artists?time_range=short_term&limit=1",
    accessToken
  );
  const artist = top?.items?.[0];
  topArtist = {
    value: artist
      ? { name: artist.name, url: artist.external_urls?.spotify ?? HOME }
      : null,
    readAt: Date.now(),
  };
  return topArtist.value;
}

/** Never throws: a part that fails is null, and the site hides it. */
export async function getNowPlaying(): Promise<NowPlayingResponse> {
  if (result && Date.now() - result.readAt < RESULT_CACHE) return result.value;

  const value: NowPlayingResponse = { current: null, topArtist: null };
  const report = (error: unknown) => {
    console.error("Error reading Spotify:", error);
    return null;
  };
  const accessToken = await getAccessToken().catch(report);
  if (accessToken) {
    [value.current, value.topArtist] = await Promise.all([
      getCurrent(accessToken).catch(report),
      getTopArtist(accessToken).catch(report),
    ]);
  }
  result = { value, readAt: Date.now() };
  return value;
}

/** "5 minutes ago", "2 hours ago", "yesterday" or "3 days ago". */
export function timeAgo(at: number, now: number = Date.now()): string {
  const minutes = Math.max(0, Math.round((now - at) / 60000));
  if (minutes < 2) return "just now";
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}
