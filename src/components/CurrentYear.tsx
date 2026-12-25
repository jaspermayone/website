"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const clockYear = () => new Date().getFullYear();

/**
 * The current year. The footer is a server component on static pages, so the
 * year in the HTML is the year of the build (`buildYear`). The page hydrates
 * with that year, then shows the year on the visitor's clock, so a page built
 * in December is right in January with no new deploy.
 */
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, clockYear, () => buildYear);
}
