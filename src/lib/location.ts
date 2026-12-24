import { get, put } from "@vercel/blob";
import { homeAreas, homeGitHubLocation } from "./defs";
import { LiveLocation } from "./types";

const BLOB_PATH = "location.json";
const HOUR = 60 * 60 * 1000;
// An unchanged place is written again after this time, to show it is still true.
const REFRESH_AFTER = 24 * HOUR;
// Older data is hidden, because the phone probably stopped sending it.
const STALE_AFTER = 4 * 24 * HOUR;
const READ_CACHE = 5 * 60 * 1000;

const US_NAMES = ["us", "usa", "united states", "united states of america"];

export interface Visitor {
  lat: number;
  lng: number;
  city: string;
  region: string;
  country: string;
}

function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) *
      Math.cos(rad(b.lat)) *
      Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

function text(value: unknown): string {
  return typeof value === "string"
    ? value.replace(/\p{C}/gu, "").trim().slice(0, 80)
    : "";
}

function coordinate(value: unknown, limit: number): number | null {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
}

/** Turn what the phone sent into what is safe to store. Null when invalid. */
export function parseUpdate(
  body: unknown
): Omit<LiveLocation, "updatedAt"> | null {
  if (typeof body !== "object" || body === null) return null;
  const input = body as Record<string, unknown>;
  const lat = coordinate(input.lat, 90);
  const lng = coordinate(input.lng, 180);
  const city = text(input.city);
  const state = text(input.state);
  const country = text(input.country);
  if (lat === null || lng === null || !city || !country) return null;

  const inUS = US_NAMES.includes(country.toLowerCase());
  const region = inUS ? stateCode(state) : "";

  // A home area keeps only its own name and middle point. The distance that
  // visitors see comes from that point, so it cannot reveal the town.
  const home = homeAreas.find(
    (area) =>
      area.region === region &&
      (!area.radiusKm || distanceKm(area, { lat, lng }) <= area.radiusKm)
  );
  if (home) {
    return {
      place: home.name,
      region,
      home: true,
      lat: home.lat,
      lng: home.lng,
    };
  }

  return {
    place: [city, inUS ? region : country].filter(Boolean).join(", "),
    region,
    home: false,
    // One decimal is about 11 km: enough for a distance, not for an address.
    lat: Math.round(lat * 10) / 10,
    lng: Math.round(lng * 10) / 10,
  };
}

// Phones send the code or the full name. Only home states need the code.
function stateCode(state: string): string {
  const names: Record<string, string> = { massachusetts: "MA", vermont: "VT" };
  return (
    names[state.toLowerCase()] ??
    (state.length === 2 ? state.toUpperCase() : state)
  );
}

async function readStored(useCache: boolean): Promise<LiveLocation | null> {
  const result = await get(BLOB_PATH, { access: "private", useCache });
  if (!result?.stream) return null;
  return (await new Response(result.stream).json()) as LiveLocation;
}

let cached: { value: LiveLocation | null; readAt: number } | undefined;

/** The current location, or null when it is unknown or stale. */
export async function getLocation(): Promise<LiveLocation | null> {
  // Vercel sets one of these when the Blob store is connected.
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) {
    return null;
  }
  if (!cached || Date.now() - cached.readAt > READ_CACHE) {
    cached = { value: await readStored(true), readAt: Date.now() };
  }
  const { value } = cached;
  return value && Date.now() - value.updatedAt < STALE_AFTER ? value : null;
}

/** Store a new location and copy it to the GitHub profile when it changed. */
export async function saveLocation(
  update: Omit<LiveLocation, "updatedAt">
): Promise<{ changed: boolean; github: "updated" | "unchanged" | "failed" }> {
  const previous = await readStored(false);
  const changed = previous?.place !== update.place;
  const wanted = update.home ? homeGitHubLocation : update.place;
  let githubLocation = previous?.githubLocation;
  let github: "updated" | "unchanged" | "failed" = "unchanged";

  const token = process.env.GITHUB_PROFILE_TOKEN;
  if (token && githubLocation !== wanted) {
    try {
      await updateGitHubProfile(token, wanted);
      githubLocation = wanted;
      github = "updated";
    } catch (error) {
      // The next update tries again, because githubLocation did not change.
      console.error("GitHub profile location update failed:", error);
      github = "failed";
    }
  }

  const old = Date.now() - (previous?.updatedAt ?? 0) > REFRESH_AFTER;
  if (changed || old || github === "updated") {
    const next: LiveLocation = {
      ...update,
      updatedAt: Date.now(),
      githubLocation,
    };
    await put(BLOB_PATH, JSON.stringify(next), {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    cached = { value: next, readAt: Date.now() };
  }
  return { changed, github };
}

async function updateGitHubProfile(token: string, location: string) {
  const response = await fetch("https://api.github.com/user", {
    method: "PATCH",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "JasperMayone-Website",
    },
    body: JSON.stringify({ location }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);
}

function header(headers: Headers, name: string): string {
  const value = headers.get(name) ?? "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Where Vercel thinks the visitor is, from their IP address. */
export function getVisitor(headers: Headers): Visitor | null {
  const lat = coordinate(headers.get("x-vercel-ip-latitude"), 90);
  const lng = coordinate(headers.get("x-vercel-ip-longitude"), 180);
  if (lat === null || lng === null) return null;
  return {
    lat,
    lng,
    city: header(headers, "x-vercel-ip-city"),
    region: header(headers, "x-vercel-ip-country-region"),
    country: header(headers, "x-vercel-ip-country"),
  };
}

export function locationSentence(me: LiveLocation, you: Visitor | null) {
  const here = me.home ? `home in ${me.place}` : `in ${me.place}`;
  if (!you) return `Right now I'm ${here}.`;

  const sameState = you.country === "US" && you.region === me.region;
  const wholeState = homeAreas.some(
    (area) => me.home && area.name === me.place && !area.radiusKm
  );
  // The middle of a state says nothing useful to somebody else in that state.
  if (wholeState && sameState) {
    return `Right now I'm ${here}, and it looks like you're in ${me.place} too. Say hi!`;
  }

  const km = distanceKm(me, you);
  if (km < 25) {
    return `Right now I'm ${here}, and it looks like you're right around the corner. Let's grab a coffee!`;
  }

  const miles = you.country === "US" || you.country === "GB";
  const amount = Math.round((miles ? km * 0.621371 : km) / 10) * 10;
  const distance = `${amount.toLocaleString("en-US")} ${miles ? "miles" : "km"}`;
  const area = you.country === "US" ? you.region : you.country;
  const place = [you.city, area].filter(Boolean).join(", ");
  const start = `Right now I'm ${here}, about ${distance} from you${place ? ` (${place})` : ""}.`;

  if (km < 150) return `${start} That's a doable drive, so let's meet up!`;
  if (km < 800) return `${start} That's a road trip, but I'm up for it.`;
  if (km < 5000) return `${start} When we're closer, let's meet up!`;
  return `${start} That's a whole world away!`;
}
