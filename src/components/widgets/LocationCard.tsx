// components/widgets/LocationCard.tsx
"use client";

import Widget from "@/components/widgets/Widget";
import { link, muted, sectionTitle } from "@/lib/styles";
import { Link } from "next-view-transitions";
import { useEffect, useId, useRef, useState } from "react";
import { LuMapPin, LuX } from "react-icons/lu";

/** The map image, light or dark. The route sends an image of a fixed size,
    which next/image cannot change. */
function LocationMap({
  size,
  place,
  width,
  height,
  retry = 0,
  onMissing,
}: {
  size: "thumb" | "large";
  place: string;
  width: number;
  height: number;
  // How many times this image failed. A new address makes the browser ask
  // again, because it reuses an image that the page loaded before.
  retry?: number;
  // The route sends an image 1 pixel high when it has no map.
  onMissing?: () => void;
}) {
  const src = `/api/location/map?size=${size}${retry ? `&retry=${retry}` : ""}`;
  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={`${src}&theme=dark`}
      />
      {/* The large map is in a closed dialog, so "lazy" loads it only when the
          visitor opens the popup. */}
      <img
        src={src}
        alt={`A map of the area around ${place}`}
        width={width}
        height={height}
        loading={size === "large" ? "lazy" : undefined}
        onLoad={(event) => {
          if (event.currentTarget.naturalHeight <= 1) onMissing?.();
        }}
        onError={onMissing}
        className="size-full object-cover"
      />
    </picture>
  );
}

/**
 * The location card of the home page. A click anywhere on it opens a popup
 * with a large map and the full text.
 */
export default function LocationCard({
  place,
  where,
  detail,
  sentence,
  battery,
  hasMap,
}: {
  place: string;
  where: string;
  detail: string;
  sentence: string;
  battery: string | null;
  hasMap: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [mapMissing, setMapMissing] = useState(false);
  const [failures, setFailures] = useState(0);
  const showMap = hasMap && !mapMissing;

  // Safari has no closedby, so there a click on the backdrop closes the popup
  // here. The press must start outside too, because a text selection can end
  // on the backdrop.
  useEffect(() => {
    const node = dialog.current;
    if (!node || "closedBy" in HTMLDialogElement.prototype) return;
    const isOutside = (event: MouseEvent) => {
      const box = node.getBoundingClientRect();
      return (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      );
    };
    let pressed = false;
    const onDown = (event: PointerEvent) => {
      pressed = isOutside(event);
    };
    const onClick = (event: MouseEvent) => {
      // The keyboard also sends a click, with no place on the screen.
      if (pressed && isOutside(event)) node.close();
      pressed = false;
    };
    node.addEventListener("pointerdown", onDown);
    node.addEventListener("click", onClick);
    return () => {
      node.removeEventListener("pointerdown", onDown);
      node.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <Widget
      className="relative transition-colors hover:border-zinc-400 hover:bg-zinc-500/5 dark:hover:border-zinc-500"
      picture={
        hasMap ? (
          <LocationMap size="thumb" place={place} width={160} height={160} />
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
      title={
        // The ::after covers the card, so all of the card is the button.
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            // A map that failed before can work now, so try it again.
            setMapMissing(false);
            if (!dialog.current?.open) dialog.current?.showModal();
          }}
          className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#4c6b57] dark:focus-visible:after:outline-[#a8d0b8]"
        >
          {where}
        </button>
      }
      detail={detail}
      noSnippet
      wrap
    >
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        // The lint rule does not know closedby yet.
        {...{ closedby: "any" }}
        className="location-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-[36rem] overflow-y-auto rounded-lg bg-white p-4 text-zinc-900 sm:p-5 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id={titleId} className={sectionTitle}>
            {where}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className={`-mr-2 shrink-0 cursor-pointer rounded-full p-2 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-[#4c6b57] dark:hover:text-white dark:focus-visible:outline-[#a8d0b8] ${muted}`}
          >
            <LuX size={20} aria-hidden />
          </button>
        </div>
        {showMap && (
          <div className="mt-3 aspect-3/2 overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-800">
            <LocationMap
              size="large"
              place={place}
              width={600}
              height={400}
              retry={failures}
              onMissing={() => {
                setMapMissing(true);
                setFailures((count) => count + 1);
              }}
            />
          </div>
        )}
        <p className="mt-4 text-pretty">{sentence}</p>
        {battery && <p className="mt-2 text-pretty">{battery}</p>}
        <p className={`mt-3 text-sm ${muted}`}>
          {showMap && "The map only shows the general area. "}
          <Link href="/contact" className={link}>
            Get in touch
          </Link>
        </p>
      </dialog>
    </Widget>
  );
}
