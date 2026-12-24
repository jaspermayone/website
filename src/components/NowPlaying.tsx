"use client";
import { NowPlayingResponse } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { SiSpotify } from "react-icons/si";

/** The song that plays on Spotify, or the last one. Empty without data. */
export default function NowPlaying({
  color,
  addBackground,
}: {
  color: string;
  addBackground?: boolean;
}) {
  const [data, setData] = useState<NowPlayingResponse | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/now-playing", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then(setData)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!data?.current) return null;
  const { track, artist, url, playing } = data.current;

  return (
    <p className="flex max-w-full min-w-0 items-center gap-x-1.5">
      {/* Spotify asks for its icon, in black or white, and a link next to its
          data. */}
      <SiSpotify
        size={21}
        role="img"
        title="Spotify"
        className={cn(
          "shrink-0 text-black",
          !addBackground && "dark:text-white"
        )}
      />
      <span className="shrink-0">
        {playing ? "Listening to" : "Last played"}
      </span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={track}
        className="max-w-48 truncate underline underline-offset-2 transition-colors duration-200 hover:!text-[#56ba8e]"
        style={{ color }}
      >
        {track}
      </a>
      <span className="max-w-40 truncate" title={artist}>
        by {artist}
      </span>
    </p>
  );
}
