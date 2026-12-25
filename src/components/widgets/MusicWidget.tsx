// components/widgets/MusicWidget.tsx
"use client";

import ExternalLink from "@/components/ExternalLink";
import Widget from "@/components/widgets/Widget";
import { titleLink } from "@/lib/styles";
import { timeAgo } from "@/lib/time-ago";
import type { NowPlaying, NowPlayingResponse } from "@/lib/types";
import { useEffect, useState } from "react";
import { LuMusic } from "react-icons/lu";
import { SiSpotify } from "react-icons/si";

// The server keeps a Spotify answer for 5 seconds and nothing else keeps a
// copy, so a change shows after 20 seconds at most.
const REFRESH = 15 * 1000;

/**
 * The song that plays on Spotify, or the last one, with its cover. The server
 * sends the first song. The browser then asks again each 15 seconds while the
 * tab is in view, and when the visitor comes back to the tab.
 */
export default function MusicWidget({
  initial,
  initialNow,
}: {
  initial: NowPlaying;
  initialNow: number;
}) {
  const [state, setState] = useState({ song: initial, now: initialNow });

  useEffect(() => {
    let stopped = false;
    const refresh = async () => {
      if (document.hidden) return;
      const data: NowPlayingResponse | null = await fetch("/api/now-playing", {
        cache: "no-store",
      })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);
      if (stopped) return;
      // Without an answer the last song stays, but not as a song that plays.
      setState((last) => ({
        song: data?.current ?? { ...last.song, playing: false },
        now: Date.now(),
      }));
    };
    // A page that comes back from the history has an old song, so ask once at
    // the start too.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) refresh();
    };
    window.addEventListener("pageshow", onShow);
    refresh();
    const timer = setInterval(refresh, REFRESH);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      stopped = true;
      clearInterval(timer);
      window.removeEventListener("pageshow", onShow);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const { song, now } = state;
  return (
    <Widget
      picture={
        song.image ? (
          // The cover comes from the Spotify CDN, which next/image may not
          // load.
          <img
            src={song.image}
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
          {song.playing
            ? "Listening to"
            : `Last played${song.playedAt ? ` ${timeAgo(song.playedAt, now)}` : ""}`}
          {song.playing && (
            <span className="now-playing-bars" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          )}
        </>
      }
      title={
        <ExternalLink href={song.url} className={titleLink} title={song.track}>
          {song.track}
        </ExternalLink>
      }
      detail={song.artist}
    />
  );
}
