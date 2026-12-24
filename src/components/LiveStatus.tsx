"use client";
import ExternalLink from "@/components/ExternalLink";
import { NowPlayingResponse } from "@/lib/types";
import { useEffect, useState } from "react";

/** Where I am, how far that is from the visitor, and my artist of the month. */
export default function LiveStatus() {
  // Undefined while it loads, null when there is nothing to show.
  const [sentence, setSentence] = useState<string | null>();
  const [topArtist, setTopArtist] = useState<NowPlayingResponse["topArtist"]>();

  useEffect(() => {
    const controller = new AbortController();
    const load = <T,>(url: string, done: (data: T | null) => void) =>
      fetch(url, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null)
        .then((data) => {
          if (!controller.signal.aborted) done(data);
        });

    load<{ sentence: string | null }>("/api/location", (data) =>
      setSentence(data?.sentence ?? null)
    );
    load<NowPlayingResponse>("/api/now-playing", (data) =>
      setTopArtist(data?.topArtist ?? null)
    );
    return () => controller.abort();
  }, []);

  if (sentence === null && topArtist === null) return null;
  // The height is there from the start, so the text below does not jump.
  return (
    <p className="min-h-15 text-sm text-zinc-600 sm:min-h-10 dark:text-white/70">
      {sentence}
      {topArtist && (
        <>
          {" "}
          Lately I&apos;ve been listening to a lot of{" "}
          <ExternalLink className="lnk" href={topArtist.url}>
            {topArtist.name}
          </ExternalLink>{" "}
          on Spotify.
        </>
      )}
    </p>
  );
}
