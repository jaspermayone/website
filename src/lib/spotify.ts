import { NowPlaying, NowPlayingResponse } from "./types";

const API = "https://api.spotify.com/v1/me";
const HOME = "https://open.spotify.com";
const TOP_ARTIST_CACHE = 6 * 60 * 60 * 1000;
// Short, so the widget is close to live, but many visitors at one time cause
// one Spotify request and not many.
const RESULT_CACHE = 5 * 1000;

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

// After an error, wait before the next try, so a Spotify block does not get
// a new request every few seconds.
const ERROR_CACHE = 60 * 1000;
let pending: Promise<NowPlayingResponse> | undefined;

async function readNowPlaying(): Promise<NowPlayingResponse> {
  const value: NowPlayingResponse = { current: null, topArtist: null };
  let failed = false;
  const report = (error: unknown) => {
    failed = true;
    console.error("Error reading Spotify:", error);
    return null;
  };
  const accessToken = await getAccessToken().catch(report);
  if (accessToken) {
    [value.current, value.topArtist] = await Promise.all([
      getCurrent(accessToken).catch(report),
      // The site does not show the top artist, so its failure must not hold
      // the song back.
      getTopArtist(accessToken).catch((error) => {
        console.error("Error reading the Spotify top artist:", error);
        return null;
      }),
    ]);
  }
  // A failed read keeps the last good song, and stays for a minute.
  if (failed && !value.current && result?.value.current) {
    value.current = { ...result.value.current, playing: false };
  }
  result = {
    value,
    readAt: Date.now() + (failed ? ERROR_CACHE - RESULT_CACHE : 0),
  };
  return value;
}

/**
 * Never throws: a part that fails is null, and the site hides it. Requests
 * that come while one read is in progress share that read.
 */
export async function getNowPlaying(): Promise<NowPlayingResponse> {
  if (result && Date.now() - result.readAt < RESULT_CACHE) return result.value;
  pending ??= readNowPlaying().finally(() => {
    pending = undefined;
  });
  return pending;
}
