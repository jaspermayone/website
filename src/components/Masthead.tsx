// components/Masthead.tsx
import SquigglyLine from "@/components/SquigglyLine";
import { pageHref, pages } from "@/lib/defs";
import { Link } from "next-view-transitions";

const navPages = pages
  .filter((item) => item.showInNav && item.slug !== "home")
  .toSorted((a, b) => a.order - b.order);

// The name sits between the two halves of the nav.
const half = Math.ceil(navPages.length / 2);
const groups = [navPages.slice(0, half), navPages.slice(half)];

const navLink =
  "nav-press py-2 text-zinc-900 transition-colors hover:text-[#177a4e] dark:text-zinc-100 dark:hover:text-[#6fd3a4]";

/**
 * The v6 page header: the name in the middle, half of the nav on each side
 * and one squiggle below. On a narrow screen the name goes on top and the
 * links share one row.
 */
export default function Masthead() {
  return (
    <header className="flex flex-col gap-2">
      <nav
        aria-label="main menu"
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 md:grid md:grid-cols-[1fr_auto_1fr]"
        style={{ viewTransitionName: "main-navigation" }}
      >
        {groups.map((group, index) => (
          <ul
            key={index}
            className={`flex gap-6 ${index === 0 ? "md:justify-self-start" : "md:order-last md:justify-self-end"}`}
          >
            {group.map((item) => (
              <li key={item.slug}>
                <Link href={pageHref(item.slug)} className={navLink}>
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        ))}
        <h1
          className="order-first w-full text-center text-[clamp(2rem,7vw,3rem)] leading-none tracking-[-0.02em] md:order-none md:w-auto lg:text-[3rem]"
          style={{ viewTransitionName: "page-title" }}
        >
          Jasper Mayone
        </h1>
      </nav>
      <SquigglyLine
        frequency={40}
        amplitude={1.2}
        height="14"
        className="w-full"
        color="#56ba8e"
      />
    </header>
  );
}
