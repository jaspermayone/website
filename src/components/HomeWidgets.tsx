// components/HomeWidgets.tsx
import MusicWidget from "@/components/widgets/MusicWidget";
import Widget, { widgetCard } from "@/components/widgets/Widget";
import {
  getLocation,
  getVisitor,
  locationFacts,
  lowBattery,
} from "@/lib/location";
import { getNowPlaying } from "@/lib/spotify";
import { currentTime } from "@/lib/time-ago";
import { headers } from "next/headers";
import { Suspense } from "react";
import { LuMapPin } from "react-icons/lu";

/** Where I am and how far that is from the visitor, with a small map. */
async function LocationWidget() {
  const location = await getLocation().catch(() => null);
  if (!location) return null;
  const { where, near } = locationFacts(location, getVisitor(await headers()));
  const battery = lowBattery(location);
  const detail = [near, battery !== null && `Phone at ${battery}%`]
    .filter(Boolean)
    .join(" · ");

  return (
    <Widget
      picture={
        process.env.MAPBOX_TOKEN ? (
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcSet="/api/location/map?size=thumb&theme=dark"
            />
            {/* The route sends the Mapbox image, which next/image cannot
                size. */}
            <img
              src="/api/location/map?size=thumb"
              alt={`A map of the area around ${location.place}`}
              width={160}
              height={160}
              className="size-full object-cover"
            />
          </picture>
        ) : (
          <LuMapPin size={22} aria-hidden />
        )
      }
      label={
        <>
          <span className="size-1.5 rounded-full bg-[#4c6b57] dark:bg-[#a8d0b8]" />
          Right now
        </>
      }
      title={where}
      detail={detail}
      noSnippet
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
