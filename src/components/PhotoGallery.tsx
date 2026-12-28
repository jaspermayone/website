// components/PhotoGallery.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import type { Photo } from "@/lib/photos";

function altText(photo: Photo, index: number, total: number) {
  return photo.exif?.camera
    ? `A photo taken by Jasper Mayone on a ${photo.exif.camera}`
    : `A photo taken by Jasper Mayone (${index + 1} of ${total})`;
}

// "Camera · date" and "24mm · f/2.8 · 1/200s · ISO 100", when the photo has
// them.
function exifLines(photo: Photo): string[] {
  const { exif } = photo;
  if (!exif) return [];
  return [
    [exif.camera, exif.date].filter(Boolean).join(" · "),
    [exif.focalLength, exif.aperture, exif.shutter, exif.iso]
      .filter(Boolean)
      .join(" · "),
  ].filter(Boolean);
}

const control =
  "rounded-full px-3 py-2 text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white";

/**
 * The photo grid of /photos. A click on a photo opens it large in the middle
 * of the screen on a dark backdrop. The viewer is a native <dialog>, so the
 * browser handles the focus trap and the return of focus. View transitions
 * move the photo between the grid and the viewer.
 */
export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);
  // The view transition that started last. An older one that ends later must
  // not remove the classes of this one.
  const latest = useRef<ViewTransition | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  // The grid photo that has the shared name "photo" for a view transition.
  // The large photo has the name while the viewer is open.
  const [morph, setMorph] = useState<number | null>(null);
  const current = open === null ? undefined : photos[open];

  // Run a change of the page as a view transition: the photo grows from its
  // place in the grid, changes into the next photo, or goes back to the grid.
  // A browser without view transitions, or a visitor who asked for reduced
  // motion, gets the change at once.
  const transition = (update: () => void, morph = false) => {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      update();
      // No transition ran, so no grid photo keeps the shared name.
      setMorph(null);
      return;
    }
    const root = document.documentElement;
    root.classList.add("photo-transition");
    // Between the grid and the viewer the two snapshots are the same photo,
    // so the new one moves alone. A crossfade lets the page show through.
    root.classList.toggle("photo-morph", morph);
    const started = document.startViewTransition(update);
    latest.current = started;
    started.finished.finally(() => {
      if (latest.current !== started) return;
      latest.current = null;
      root.classList.remove("photo-transition", "photo-morph");
      setMorph(null);
    });
  };

  const show = (index: number) => {
    flushSync(() => setMorph(index));
    transition(() => {
      // The photo and the controls must be in the page before the dialog
      // opens, so that focus goes to the Close button that the visitor sees.
      flushSync(() => {
        setMorph(null);
        setOpen(index);
      });
      // A double click starts this two times, and a dialog that is open
      // throws on a second showModal.
      if (!dialog.current?.open) dialog.current?.showModal();
      closeButton.current?.focus();
    }, true);
  };
  const close = () => {
    if (open === null) return;
    const index = open;
    transition(() => {
      flushSync(() => {
        setMorph(index);
        setOpen(null);
      });
      dialog.current?.close();
      // After some steps, the photo can be out of view in the grid.
      thumbs.current[index]?.scrollIntoView({ block: "nearest" });
    }, true);
  };
  const step = (by: number) =>
    transition(() =>
      flushSync(() =>
        setOpen((index) =>
          index === null ? index : (index + by + photos.length) % photos.length
        )
      )
    );

  // The arrow keys go to the previous and the next photo while the viewer is
  // open.
  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      // Cmd, Ctrl and Alt with an arrow are browser shortcuts, such as Back.
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // step only reads the count of photos, which does not change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <>
      <div className="columns-1 gap-2 sm:columns-2 lg:columns-3 2xl:columns-4">
        {photos.map((photo, index) => (
          <button
            key={photo.image.src}
            ref={(node) => {
              thumbs.current[index] = node;
            }}
            type="button"
            onClick={() => show(index)}
            aria-label={`Open photo ${index + 1} of ${photos.length}`}
            className="group relative mb-2 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c6b57] dark:focus-visible:outline-[#a8d0b8]"
          >
            <Image
              src={photo.image}
              alt={altText(photo, index, photos.length)}
              placeholder="blur"
              quality={60}
              priority={index < 4}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1184px) 33vw, (max-width: 1536px) 374px, 280px"
              className="h-auto w-full rounded-lg"
              style={
                morph === index && open === null
                  ? { viewTransitionName: "photo" }
                  : undefined
              }
              draggable={false}
            />
            <span className="pointer-events-none absolute right-2 bottom-2 text-[0.6rem] text-white/60 drop-shadow-sm select-none">
              &copy; Jasper Mayone
            </span>
            {photo.exif && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 block rounded-b-lg bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {exifLines(photo).map((line, i) => (
                  <span
                    key={line}
                    className={`block text-xs ${i === 0 ? "text-white" : "text-white/70"}`}
                  >
                    {line}
                  </span>
                ))}
              </span>
            )}
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        // Escape closes with the same transition as the Close button.
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setOpen(null)}
        style={{ viewTransitionName: "photo-viewer" }}
        className="photo-viewer m-0 h-dvh max-h-none w-screen max-w-none bg-black/85 p-0 outline-none backdrop:bg-transparent"
      >
        {/* The dark area behind the photo: a click on it closes the viewer. */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close the photo viewer"
          onClick={close}
          className="absolute inset-0 size-full cursor-zoom-out"
        />
        {current && open !== null && (
          <div className="pointer-events-none relative flex h-full flex-col items-center justify-center gap-3 p-4 sm:p-8">
            <Image
              key={current.image.src}
              // Until the large file loads, show the grid's copy of the photo,
              // which the browser has already. It is sharper than the blur
              // placeholder, so the photo stays clear while it grows.
              ref={(img) => {
                const loaded =
                  thumbs.current[open]?.querySelector("img")?.currentSrc;
                if (img && !img.complete && loaded) {
                  img.style.backgroundImage = `url("${loaded}")`;
                }
              }}
              src={current.image}
              alt={altText(current, open, photos.length)}
              placeholder="blur"
              quality={75}
              sizes="100vw"
              className="pointer-events-auto h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full cursor-default rounded-lg object-contain"
              style={{ viewTransitionName: "photo" }}
              draggable={false}
            />
            <div className="pointer-events-auto flex w-full max-w-[60rem] cursor-default flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-white/70">
              <p>{exifLines(current).join(" · ") || "\u00A9 Jasper Mayone"}</p>
              <p className="flex items-center gap-1">
                <button
                  type="button"
                  className={control}
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                >
                  ←
                </button>
                <span className="tabular-nums" aria-live="polite">
                  {open + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  className={control}
                  onClick={() => step(1)}
                  aria-label="Next photo"
                >
                  →
                </button>
                <button
                  ref={closeButton}
                  type="button"
                  className={control}
                  onClick={close}
                >
                  Close
                </button>
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
