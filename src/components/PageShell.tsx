// components/PageShell.tsx
import FOOTER from "@/components/FOOTER";
import Masthead from "@/components/Masthead";
import { cn } from "@/lib/utils";

interface PageShellProps {
  // The page title, shown as the h1 below the masthead.
  title: string;
  // One or two sentences next to the title.
  intro?: React.ReactNode;
  // Set the title in Cute Notes (the 404 page).
  cuteTitle?: boolean;
  // false for a page that is in the nav: it needs no "Back".
  back?: boolean;
  // Classes for <main>, for example "h-feed".
  className?: string;
  children: React.ReactNode;
}

/**
 * The frame of every v6 page but the home page: the page column, the
 * masthead with the page title, the content and the footer.
 */
export default function PageShell({
  title,
  intro,
  cuteTitle,
  back = true,
  className,
  children,
}: PageShellProps) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 pt-5 text-zinc-900 sm:px-8 dark:text-zinc-100">
      <Masthead title={title} intro={intro} back={back} cuteTitle={cuteTitle} />
      <main className={cn("flex-1 py-8", className)}>{children}</main>
      <FOOTER />
    </div>
  );
}
