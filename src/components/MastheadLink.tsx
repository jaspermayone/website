// components/MastheadLink.tsx
"use client";

import { cn } from "@/lib/utils";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";

interface MastheadLinkProps {
  href: string;
  // Take the text colour of the header, for a page with its own background.
  inherit?: boolean;
  children: React.ReactNode;
}

/**
 * A nav link of the masthead. It marks the page that is open, and the pages
 * below it (/blog/find-the-link marks Blog).
 */
export default function MastheadLink({
  href,
  inherit,
  children,
}: MastheadLinkProps) {
  const pathname = (usePathname() ?? "").replace(/\/+$/, "") || "/";
  const current = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "nav-press py-2 transition-colors hover:text-[#4c6b57] dark:hover:text-[#a8d0b8]",
        !inherit && "text-zinc-900 dark:text-zinc-100",
        current &&
          "underline decoration-[#4c6b57] decoration-wavy decoration-1 underline-offset-8 dark:decoration-[#a8d0b8]"
      )}
    >
      {children}
    </Link>
  );
}
