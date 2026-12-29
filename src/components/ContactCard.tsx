// components/ContactCard.tsx
"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const face =
  "absolute inset-0 block overflow-hidden rounded-[4.5%/2.8%] bg-[#edf1e9] backface-hidden";

/** The printed contact card: The Aerialist, and a back with the QR code. The
    children go between the card and the button that turns it. */
export default function ContactCard({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [turned, setTurned] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-[22rem] flex-col items-center gap-4">
      {/* On a phone the card leaves room for the save button on the first
          screen. */}
      <button
        type="button"
        // The labelled button below does the same thing for the keyboard.
        tabIndex={-1}
        aria-label={turned ? "Show the card" : "Show my QR code"}
        onClick={() => setTurned(!turned)}
        className="block aspect-[680/1080] w-[max(15rem,(100svh-12rem)*0.63)] max-w-full cursor-pointer perspective-[1200px]"
      >
        <span
          className={cn(
            "relative block size-full transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none",
            turned && "rotate-y-180"
          )}
        >
          <span className={face} aria-hidden={turned}>
            <Image
              src="/images/card/front.svg"
              alt="The Aerialist: a performer hangs upside down from red silks above a Vermont ridge"
              fill
              priority
              unoptimized
            />
          </span>
          <span className={cn(face, "rotate-y-180")} aria-hidden={!turned}>
            <Image
              src="/images/card/back.svg"
              alt="QR code for this page"
              fill
              unoptimized
            />
          </span>
        </span>
      </button>

      <p className="sr-only" aria-live="polite">
        {turned ? "The QR code for this page" : "The Aerialist"}
      </p>

      {children}

      <button
        type="button"
        className="min-h-11 w-full cursor-pointer rounded-full border border-zinc-400 px-4 transition-colors hover:border-[#4c6b57] hover:text-[#4c6b57] dark:border-zinc-600 dark:hover:border-[#a8d0b8] dark:hover:text-[#a8d0b8]"
        onClick={() => setTurned(!turned)}
      >
        {turned ? "Show the card" : "Show my QR code"}
      </button>
    </div>
  );
}
