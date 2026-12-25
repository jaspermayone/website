// components/FOOTER.tsx
import CurrentYear from "@/components/CurrentYear";
import { socialLinks } from "@/lib/defs";
import { muted, rule } from "@/lib/styles";
import { cn } from "@/lib/utils";
import LilHeart from "@public/images/lil-heart.png";
import Image from "next/image";

interface FooterProps {
  color?: string;
  addBackground?: boolean;
}

export default function FOOTER({ color, addBackground }: FooterProps) {
  // With no colour given, the text takes the muted grey of the page.
  const textColor = addBackground ? "#1d4321" : color;

  return (
    <footer
      className={
        addBackground ? "flex w-full justify-center" : `border-t ${rule}`
      }
    >
      {/* One line, like the dateline under the masthead: who on the left,
          where else on the right. The page index is on /slashes, which is in
          the top nav, so the footer does not repeat it. */}
      <div
        className={cn(
          "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-3 text-sm",
          addBackground && "m-4 rounded-[28px] bg-[#e0eb60] px-8 shadow-md",
          !textColor && muted
        )}
        style={{ viewTransitionName: "footer", color: textColor }}
      >
        <p>
          © <CurrentYear buildYear={new Date().getFullYear()} /> Jasper Mayone
          {" · "}Made with{" "}
          <Image
            src={LilHeart}
            alt="love"
            width={14}
            height={14}
            className="inline-block size-[0.875em] align-[-0.1em]"
          />{" "}
          in Boston
        </p>
        <ul className="flex flex-wrap gap-x-4">
          {socialLinks.map(({ href, label }) => (
            <li key={label}>
              {/* A plain link: /to/* is a redirect to another site, so
                  there is nothing to prefetch or transition to. */}
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#4c6b57] dark:hover:text-[#a8d0b8]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
