import { get, put } from "@vercel/blob";
import { homeAreas, homeGitHubLocation } from "./defs";
import { HomeArea, LiveLocation } from "./types";

const BLOB_PATH = "location.json";
const HOUR = 60 * 60 * 1000;
// An unchanged place is written again after this time, to show it is still true.
const REFRESH_AFTER = 24 * HOUR;
// Older data is hidden, because the phone probably stopped sending it.
const STALE_AFTER = 4 * 24 * HOUR;
const READ_CACHE = 5 * 60 * 1000;

// A battery level is old news much sooner than a city.
const BATTERY_STALE_AFTER = 3 * HOUR;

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
  if (typeof value === "string" && !value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && Math.abs(number) <= limit ? number : null;
}

/** The battery level in percent. It is optional, so a bad value is ignored. */
export function parseBattery(body: unknown): number | null {
  const value = (body as { battery?: unknown } | null)?.battery;
  const level = coordinate(
    typeof value === "string" ? value.replace("%", "") : value,
    100
  );
  return level !== null && level >= 0 ? Math.round(level) : null;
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
  if (lat === null || lng === null) return null;

  // Coordinates decide what is home. The names from the phone can be empty or
  // in another language, and that must never show the town.
  // A home area keeps only its own name and middle point. The distance that
  // visitors see comes from that point, so it cannot reveal the town.
  const home = homeAreas.find((area) => isInside(area, lat, lng, state));
  if (home) {
    return {
      place: home.name,
      region: home.region,
      home: true,
      lat: home.lat,
      lng: home.lng,
    };
  }

  if (!city || !country) return null;
  const inUS = US_NAMES.includes(country.toLowerCase());
  const region = inUS && state.length === 2 ? state.toUpperCase() : "";
  return {
    place: [city, inUS ? region || state : country].filter(Boolean).join(", "),
    region,
    home: false,
    // One decimal is about 11 km: enough for a distance, not for an address.
    lat: Math.round(lat * 10) / 10,
    lng: Math.round(lng * 10) / 10,
  };
}

function isInside(area: HomeArea, lat: number, lng: number, state: string) {
  if (area.radiusKm) return distanceKm(area, { lat, lng }) <= area.radiusKm;
  if (!area.bounds) return false;
  const [west, south, east, north] = area.bounds;
  return (
    lng >= west &&
    lng <= east &&
    lat >= south &&
    lat <= north &&
    !area.neighbors?.includes(state.toUpperCase())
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
  update: Omit<LiveLocation, "updatedAt">,
  battery: number | null
): Promise<{ changed: boolean; github: "updated" | "unchanged" | "failed" }> {
  const previous = await readStored(false);
  const changed = previous?.place !== update.place;
  const wanted = update.home ? homeGitHubLocation : update.place;
  const old = Date.now() - (previous?.updatedAt ?? 0) > REFRESH_AFTER;
  let githubLocation = previous?.githubLocation;
  let github: "updated" | "unchanged" | "failed" = "unchanged";

  // The daily refresh also sends it again, to repair a profile that drifted.
  const token = process.env.GITHUB_TOKEN;
  if (token && (githubLocation !== wanted || old)) {
    try {
      await updateGitHubProfile(token, wanted);
      githubLocation = wanted;
      github = "updated";
    } catch (error) {
      // Forget the last value, so the next update tries again.
      githubLocation = undefined;
      console.error("GitHub profile location update failed:", error);
      github = "failed";
    }
  }

  const moved = changed || old || github === "updated";
  if (moved || battery !== null) {
    const next: LiveLocation = {
      ...update,
      // A battery level alone must not delay the daily refresh.
      updatedAt: moved || !previous ? Date.now() : previous.updatedAt,
      battery:
        battery === null
          ? previous?.battery
          : { level: battery, at: Date.now() },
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

/** "210 miles" for a visitor in the US or the UK, "340 km" for the others. */
function distanceText(km: number, you: Visitor): string {
  const miles = you.country === "US" || you.country === "GB";
  const amount = Math.round((miles ? km * 0.621371 : km) / 10) * 10;
  return `${amount.toLocaleString("en-US")} ${miles ? "miles" : "km"}`;
}

/** If the visitor is in the home state that the location shows as a whole. */
function inSameWholeState(me: LiveLocation, you: Visitor): boolean {
  return (
    you.country === "US" &&
    you.region === me.region &&
    homeAreas.some((area) => me.home && area.name === me.place && area.bounds)
  );
}

/**
 * The facts of locationSentence as two short lines, for the widget on the
 * home page: where I am, and how far that is from the visitor.
 */
export function locationFacts(
  me: LiveLocation,
  you: Visitor | null
): { where: string; near: string | null } {
  const where = me.home ? `Home in ${me.place}` : `In ${me.place}`;
  if (!you) return { where, near: null };
  if (inSameWholeState(me, you)) {
    return { where, near: `You're in ${me.place} too` };
  }
  const km = distanceKm(me, you);
  if (km < 25) return { where, near: "Right around the corner from you" };
  return { where, near: `About ${distanceText(km, you)} from you` };
}

/** The phone battery in percent when it is low and the value is new. */
export function lowBattery(me: LiveLocation): number | null {
  if (!me.battery || Date.now() - me.battery.at > BATTERY_STALE_AFTER) {
    return null;
  }
  return me.battery.level <= 20 ? me.battery.level : null;
}

export function locationSentence(me: LiveLocation, you: Visitor | null) {
  const here = me.home ? `home in ${me.place}` : `in ${me.place}`;
  if (!you) return `Right now I'm ${here}.`;

  // The middle of a state says nothing useful to somebody else in that state.
  if (inSameWholeState(me, you)) {
    return `Right now I'm ${here}, and it looks like you're in ${me.place} too. Say hi!`;
  }

  const km = distanceKm(me, you);
  if (km < 25) {
    return `Right now I'm ${here}, and it looks like you're right around the corner. Let's grab a coffee!`;
  }

  const distance = distanceText(km, you);
  const area = you.country === "US" ? you.region : you.country;
  const place = [you.city, area].filter(Boolean).join(", ");
  const start = `Right now I'm ${here}, about ${distance} from you${place ? ` (${place})` : ""}.`;

  if (km < 150) return `${start} That's a doable drive, so let's meet up!`;
  if (km < 800) return `${start} That's a road trip, but I'm up for it.`;
  if (km < 5000) return `${start} When we're closer, let's meet up!`;
  return `${start} That's a whole world away!`;
}

/** A line for a phone that is almost empty, or null. */
export function batterySentence(me: LiveLocation): string | null {
  if (!me.battery || Date.now() - me.battery.at > BATTERY_STALE_AFTER) {
    return null;
  }
  const { level } = me.battery;
  if (level <= 10) {
    return `My phone is extremely low on battery (${level}%), so I might not answer.`;
  }
  if (level <= 20) {
    return `My phone is running low on battery (${level}%), so be quick if you call.`;
  }
  return null;
}
