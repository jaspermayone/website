// components/BackLink.tsx
"use client";

import { Link, useTransitionRouter } from "next-view-transitions";

type NavigationLike = { currentEntry?: { index: number } | null };

/**
 * "Back" above a page title. It goes to the page the visitor came from when
 * that page is on this site, and to the list of all pages when the visitor
 * opened this page first (the Navigation API holds only same-site entries).
 */
export default function BackLink() {
  const router = useTransitionRouter();

  return (
    <Link
      href="/slashes"
      className="text-sm text-zinc-600 transition-colors hover:text-[#4c6b57] dark:text-zinc-400 dark:hover:text-[#a8d0b8]"
      onClick={(event) => {
        // A click with a modifier key opens the link in a new tab or window.
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        const navigation = (window as { navigation?: NavigationLike })
          .navigation;
        if ((navigation?.currentEntry?.index ?? 0) > 0) {
          event.preventDefault();
          router.back();
        }
      }}
    >
      <span aria-hidden>←</span> Back
    </Link>
  );
}
