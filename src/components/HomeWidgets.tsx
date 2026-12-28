// components/HomeWidgets.tsx
import LocationCard from "@/components/widgets/LocationCard";
import MusicWidget from "@/components/widgets/MusicWidget";
import { widgetCard } from "@/components/widgets/Widget";
import {
  batterySentence,
  getLocation,
  getVisitor,
  locationFacts,
  locationSentence,
  lowBattery,
} from "@/lib/location";
import { getNowPlaying } from "@/lib/spotify";
import { currentTime } from "@/lib/time-ago";
import { headers } from "next/headers";
import { Suspense } from "react";

/** Where I am and how far that is from the visitor, with a small map. */
async function LocationWidget() {
  const location = await getLocation().catch(() => null);
  if (!location) return null;
  const visitor = getVisitor(await headers());
  const { where, near } = locationFacts(location, visitor);
  const battery = lowBattery(location);
  const detail = [near, battery !== null && `Phone at ${battery}%`]
    .filter(Boolean)
    .join(" · ");

  return (
    <LocationCard
      place={location.place}
      where={where}
      detail={detail}
      sentence={locationSentence(location, visitor)}
      battery={batterySentence(location)}
      hasMap={Boolean(process.env.MAPBOX_TOKEN)}
    />
  );
}

/** The song on Spotify. The browser keeps it up to date after the load. */
async function Music() {
  const { current } = await getNowPlaying();
  if (!current) return null;
  return <MusicWidget initial={current} initialNow={currentTime()} />;
}

/**
 * The live widgets of the home page: location and music. Each one loads by
 * itself and shows nothing when it has no data, so the page does not wait.
 */
export default function HomeWidgets() {
  const placeholder = (
    <li className={`${widgetCard} h-[5.125rem] animate-pulse`} />
  );
  return (
    <ul className="flex flex-col gap-2 empty:hidden">
      <Suspense fallback={placeholder}>
        <LocationWidget />
      </Suspense>
      <Suspense fallback={placeholder}>
        <Music />
      </Suspense>
    </ul>
  );
}
