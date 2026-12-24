"use client";
import { NowPlayingResponse } from "@/lib/types";
import { useEffect, useState } from "react";

/** Where I am, how far that is from the visitor, and my artist of the month. */
export default function LiveStatus() {
  const [lines, setLines] = useState<string[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = <T,>(url: string): Promise<T | null> =>
      fetch(url, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);

    Promise.all([
      load<{ sentence: string | null }>("/api/location"),
      load<NowPlayingResponse>("/api/now-playing"),
    ]).then(([location, music]) => {
      if (controller.signal.aborted) return;
      setLines(
        [
          location?.sentence,
          music?.topArtist &&
            `Lately I've been listening to a lot of ${music.topArtist}.`,
        ].filter((line): line is string => Boolean(line))
      );
    });
    return () => controller.abort();
  }, []);

  // Keep the space while it loads, so the text below does not jump.
  if (lines === null) return <p className="min-h-15 sm:min-h-10" aria-hidden />;
  if (lines.length === 0) return null;
  return (
    <p className="min-h-15 text-sm text-zinc-600 sm:min-h-10 dark:text-white/70">
      {lines.join(" ")}
    </p>
  );
}
