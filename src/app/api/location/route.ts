import { createHash, timingSafeEqual } from "node:crypto";
import {
  batterySentence,
  getLocation,
  getVisitor,
  locationSentence,
  parseBattery,
  parseUpdate,
  saveLocation,
} from "@/lib/location";

// The sentence depends on the visitor, so no shared cache may keep it.
const headers = { "Cache-Control": "private, no-store" };

function isAuthorized(request: Request): boolean {
  const secret = process.env.LOCATION_SECRET;
  if (!secret) return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(
    hash(request.headers.get("authorization") ?? ""),
    hash(`Bearer ${secret}`)
  );
}

export async function GET(request: Request) {
  try {
    const location = await getLocation();
    const sentence = location
      ? [
          locationSentence(location, getVisitor(request.headers)),
          batterySentence(location),
        ]
          .filter(Boolean)
          .join(" ")
      : null;
    // The profile README uses the place to version and label its map.
    return Response.json(
      { sentence, place: location?.place ?? null },
      { headers }
    );
  } catch (error) {
    console.error("Error reading the location:", error);
    return Response.json({ sentence: null, place: null }, { headers });
  }
}

/** The phone sends { lat, lng, city, state, country, battery } here. */
export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  }
  const body = await request.json().catch(() => null);
  const update = parseUpdate(body);
  if (!update) {
    return Response.json(
      { error: "Send lat, lng, city, state and country as JSON." },
      { status: 400, headers }
    );
  }
  try {
    const result = await saveLocation(update, parseBattery(body));
    return Response.json({ place: update.place, ...result }, { headers });
  } catch (error) {
    console.error("Error saving the location:", error);
    return Response.json({ error: "Not saved" }, { status: 500, headers });
  }
}
