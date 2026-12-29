// components/TarotDeck.tsx
"use client";

import { tarotCards } from "@/lib/defs";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

const face =
  "absolute inset-0 block overflow-hidden rounded-[4.5%/2.8%] bg-[#eef2e4] text-[#14231b] backface-hidden";
const control =
  "min-h-11 cursor-pointer rounded-full border border-zinc-400 px-4 transition-colors hover:border-[#4c6b57] hover:text-[#4c6b57] dark:border-zinc-600 dark:hover:border-[#a8d0b8] dark:hover:text-[#a8d0b8]";

// The deck starts on The Aerialist.
const firstCard = Math.max(
  tarotCards.findIndex((card) => card.image === "the-aerialist"),
  0
);

/** The contact card: one of ten faces, and a back with the QR code. The
    children go between the card and its controls. */
export default function TarotDeck({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [index, setIndex] = useState(firstCard);
  const [turned, setTurned] = useState(false);
  const card = tarotCards[index];

  const step = (by: number) => {
    setTurned(false);
    setIndex((index + by + tarotCards.length) % tarotCards.length);
  };

  return (
    <div className="mx-auto flex w-full max-w-[22rem] flex-col items-center gap-4">
      {/* The text sizes are in cqw, so the card scales as one picture. On a
          phone the card leaves room for the save button on the first screen. */}
      <button
        type="button"
        // The labelled button below does the same thing for the keyboard.
        tabIndex={-1}
        aria-label={turned ? "Show the card" : "Show my QR code"}
        onClick={() => setTurned(!turned)}
        className="@container block aspect-[680/1080] w-[max(15rem,(100svh-12rem)*0.63)] max-w-full cursor-pointer perspective-[1200px]"
      >
        <span
          className={cn(
            "relative block size-full transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none",
            turned && "rotate-y-180"
          )}
        >
          <span className={cn(face, "text-center")} aria-hidden={turned}>
            <Image
              src={`/images/card/${card.image}.svg`}
              alt={card.alt}
              fill
              priority
              unoptimized
            />
            <span className="font-im-fell absolute inset-x-0 top-[4.1%] text-[6.5cqw] leading-[7.65cqw]">
              {card.numeral}
            </span>
            <span
              className={cn(
                "font-im-fell absolute inset-x-0 top-[80.2%] leading-[13.5cqw] whitespace-nowrap",
                card.name.length > 11 ? "text-[10cqw]" : "text-[11.75cqw]"
              )}
            >
              {card.name}
            </span>
            <span className="font-cute-notes absolute inset-x-0 top-[91.5%] text-[4.85cqw] leading-[5.9cqw]">
              Jasper Mayone
            </span>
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
        {turned
          ? "The QR code for this page"
          : `Card ${card.numeral}, ${card.name}`}
      </p>

      {children}

      <div className="flex w-full items-stretch gap-2">
        <button
          type="button"
          className={control}
          onClick={() => step(-1)}
          aria-label="Previous card"
        >
          ←
        </button>
        <button
          type="button"
          className={cn(control, "flex-1")}
          onClick={() => setTurned(!turned)}
        >
          {turned ? "Show the card" : "Show my QR code"}
        </button>
        <button
          type="button"
          className={control}
          onClick={() => step(1)}
          aria-label="Next card"
        >
          →
        </button>
      </div>
    </div>
  );
}
