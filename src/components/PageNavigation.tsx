// src/components/PageNavigation.tsx
"use client";

import { pageHref, pages } from "@/lib/defs";
import { PageItem } from "@/lib/types";
import styles from "@/styles/Home.module.css";
import { Link as TransitionLink } from "next-view-transitions";
import { usePathname } from "next/navigation";

interface PageNavigationProps {
  color?: string;
  addTextShadow?: boolean;
}

const navFont = { fontFamily: "var(--font-balgin)" };

const navPages = pages
  .filter((item: PageItem) => item.showInNav)
  .sort((a: PageItem, b: PageItem) => a.order - b.order);

export default function PageNavigation(props: PageNavigationProps) {
  const { color, addTextShadow } = props;
  const pathname = usePathname();

  const textColor = addTextShadow ? "#1d4321" : color || "inherit";

  /**
   * Find the nav item for the current path. A page that is not in the nav
   * (for example /uses) selects no item. Nested routes such as
   * /blog/find-the-link select their parent.
   */
  const getSelectedSlug = () => {
    if (!pathname) return undefined;
    const normalized = pathname.replace(/\/+$/, "") || "/";
    return navPages.find((item: PageItem) => {
      const href = pageHref(item.slug);
      if (href === "/") return normalized === "/";
      return normalized === href || normalized.startsWith(`${href}/`);
    })?.slug;
  };

  const selectedSlug = getSelectedSlug();

  return (
    <div
      className={styles.menuContainer}
      style={
        addTextShadow
          ? {
              background: "#e0eb60",
              padding: "0.75rem 2rem",
              borderRadius: "50px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              viewTransitionName: "main-navigation",
            }
          : {
              viewTransitionName: "main-navigation",
            }
      }
    >
      <nav
        className={`${styles.menu} flex items-center`}
        aria-label="main menu"
      >
        {navPages.map((item: PageItem) => {
          const isCurrent = item.slug === selectedSlug;
          return (
            <div
              key={item.slug}
              className={`${styles.menuItemContainer} flex items-center`}
            >
              <TransitionLink
                href={pageHref(item.slug)}
                aria-current={isCurrent ? "page" : undefined}
                className={`${styles.menuItem} ${isCurrent ? "lnk" : ""} nav-press flex items-center hover:!text-[#56ba8e]`}
                style={isCurrent ? navFont : { ...navFont, color: textColor }}
              >
                /{item.slug}
              </TransitionLink>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
