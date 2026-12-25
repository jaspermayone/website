// components/HomeWidgets.tsx
import ExternalLink from "@/components/ExternalLink";
import {
  getLocation,
  getVisitor,
  locationFacts,
  lowBattery,
} from "@/lib/location";
import { getNowPlaying, timeAgo } from "@/lib/spotify";
import { muted, rule, titleLink } from "@/lib/styles";
import { headers } from "next/headers";
import { Suspense } from "react";
import { LuMapPin, LuMusic } from "react-icons/lu";
import { SiSpotify } from "react-icons/si";

const card = `flex items-center gap-3 rounded-lg border p-1.5 ${rule}`;
const art =
  "flex size-13 shrink-0 items-center justify-center overflow-hidden rounded-md bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400";

function Widget({
  picture,
  label,
  title,
  detail,
}: {
  picture: React.ReactNode;
  label: React.ReactNode;
  title: React.ReactNode;
  detail?: React.ReactNode;
}) {
  return (
    <li className={card}>
      <div className={art}>{picture}</div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className={`flex items-center gap-1.5 text-xs ${muted}`}>
          {label}
        </span>
        <span className="truncate leading-snug">{title}</span>
        {detail && (
          <span className={`truncate text-sm ${muted}`}>{detail}</span>
        )}
      </div>
    </li>
  );
}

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
    />
  );
}

/** The song that plays on Spotify, or the last one, with its cover. */
async function MusicWidget() {
  const { current } = await getNowPlaying();
  if (!current) return null;

  return (
    <Widget
      picture={
        current.image ? (
          // The cover comes from the Spotify CDN, which next/image may not
          // load.
          <img
            src={current.image}
            alt=""
            width={300}
            height={300}
            className="size-full object-cover"
          />
        ) : (
          <LuMusic size={22} aria-hidden />
        )
      }
      label={
        <>
          {/* Spotify asks for its icon and a link next to its data. */}
          <SiSpotify size={12} role="img" title="Spotify" />
          {current.playing
            ? "Listening to"
            : `Last played${current.playedAt ? ` ${timeAgo(current.playedAt)}` : ""}`}
          {current.playing && (
            <span className="now-playing-bars" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          )}
        </>
      }
      title={
        <ExternalLink
          href={current.url}
          className={titleLink}
          title={current.track}
        >
          {current.track}
        </ExternalLink>
      }
      detail={current.artist}
    />
  );
}

/**
 * The live widgets of the home page: location and music. Each one loads by
 * itself and shows nothing when it has no data, so the page does not wait.
 */
export default function HomeWidgets() {
  const placeholder = <li className={`${card} h-[4.125rem] animate-pulse`} />;
  return (
    <ul className="flex flex-col gap-2 empty:hidden">
      <Suspense fallback={placeholder}>
        <LocationWidget />
      </Suspense>
      <Suspense fallback={placeholder}>
        <MusicWidget />
      </Suspense>
    </ul>
  );
}
