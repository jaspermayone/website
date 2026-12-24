"use client";

import SquigglyLine from "@/components/SquigglyLine";

const lines = Array.from({ length: 20 }, (_, i) => `squiggle-${i}`);

/**
 * The stack of 20 wide squiggles on the 404 page. It is a client component
 * on purpose: Next.js sends the 404 page inside the payload of every page,
 * and as a server component these 40 SVGs would add about 16 kB to each one.
 * As a client component the payload holds one short reference.
 */
export default function SquiggleStack() {
  return lines.map((id) => (
    <SquigglyLine
      key={id}
      frequency={10}
      amplitude={5.4}
      className="min-w-max"
      color="#56ba8e"
    />
  ));
}
