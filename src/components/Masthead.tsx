// components/Masthead.tsx
import BackLink from "@/components/BackLink";
import MastheadLink from "@/components/MastheadLink";
import SquigglyLine from "@/components/SquigglyLine";
import { pageHref, pages } from "@/lib/defs";
import { rule, soft } from "@/lib/styles";
import { Link } from "next-view-transitions";

const navPages = pages
  .filter((item) => item.showInNav && item.slug !== "home")
  .toSorted((a, b) => a.order - b.order);

// The name sits between the two halves of the nav.
const half = Math.ceil(navPages.length / 2);
const groups = [navPages.slice(0, half), navPages.slice(half)];

// The name is in Cute Notes, the boxed letters of the earlier versions of the
// site. The size follows the width, so the name stays on one line.
const nameClass =
  "font-cute-notes! order-first w-full text-center text-[clamp(1.5rem,6.5vw,3.5rem)] leading-none whitespace-nowrap md:order-none md:w-auto md:text-[clamp(1.6rem,3.6vw,3.5rem)]";

interface MastheadProps {
  // The title of the page. The home page has none: there the name is the
  // heading. On every other page the name is a link to the home page.
  title?: string;
  // false hides the title row. The name stays a link (a blog post: the
  // post title is the heading of the page).
  showTitle?: boolean;
  // "p" when the page has its own h1.
  titleAs?: "h1" | "p";
  // One or two sentences next to the title.
  intro?: React.ReactNode;
  // Set the title in Cute Notes, the boxed letters of the name (the 404 page).
  cuteTitle?: boolean;
  // Show "Back" above the title, for a page that is not in the nav.
  back?: boolean;
  // Text colour for a page with its own background (see /panera).
  color?: string;
  squiggle?: boolean;
}

/**
 * The v6 page header: the name in the middle, half of the nav on each side
 * and one squiggle below, then the title of the page. On a narrow screen the
 * name goes on top and the links share one row.
 */
export default function Masthead({
  title,
  titleAs: Title = "h1",
  showTitle = true,
  intro,
  cuteTitle,
  back,
  color,
  squiggle = true,
}: MastheadProps) {
  return (
    <header className="flex flex-col gap-2" style={color ? { color } : {}}>
      {/* The nav, the name and the squiggle are one shared element: they stay
          in place while the content below changes between pages. */}
      <div
        className="flex flex-col gap-2"
        style={{ viewTransitionName: "masthead" }}
      >
        <nav
          aria-label="main menu"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 md:grid md:grid-cols-[1fr_auto_1fr]"
        >
          {groups.map((group, index) => (
            <ul
              key={group[0]?.slug ?? index}
              className={`flex gap-6 ${index === 0 ? "md:justify-self-start" : "md:order-last md:justify-self-end"}`}
            >
              {group.map((item) => (
                <li key={item.slug}>
                  <MastheadLink href={pageHref(item.slug)} inherit={!!color}>
                    {item.text}
                  </MastheadLink>
                </li>
              ))}
            </ul>
          ))}
          {title ? (
            <Link
              href="/"
              className={`${nameClass} transition-colors hover:text-[#4c6b57] dark:hover:text-[#a8d0b8]`}
            >
              Jasper Mayone
            </Link>
          ) : (
            <h1 className={nameClass}>Jasper Mayone</h1>
          )}
        </nav>
        {squiggle && (
          <SquigglyLine
            frequency={40}
            amplitude={1.2}
            height="14"
            className="w-full text-[#4c6b57] dark:text-[#a8d0b8]"
            color="currentColor"
          />
        )}
      </div>
      {title && showTitle && back && (
        <p className="-mb-5 pt-4">
          <BackLink />
        </p>
      )}
      {title && showTitle && (
        <div
          className={`flex flex-wrap items-baseline gap-x-10 gap-y-2 pt-7 pb-5 ${color ? "" : `border-b ${rule}`}`}
        >
          <Title
            className={
              cuteTitle
                ? "font-cute-notes text-[clamp(2.75rem,8vw,4rem)] leading-none"
                : "text-[clamp(2rem,6vw,2.75rem)] leading-none tracking-[-0.02em]"
            }
          >
            {title}
          </Title>
          {intro && (
            <p className={`max-w-[44em] flex-[1_1_22rem] text-lg ${soft}`}>
              {intro}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
