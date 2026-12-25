// components/FOOTER.tsx
import CurrentYear from "@/components/CurrentYear";
import { socialLinks } from "@/lib/defs";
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
    <footer className="flex w-full justify-center">
      <div
        className={
          addBackground
            ? "m-4 rounded-[28px] bg-[#e0eb60] px-8 py-3 shadow-md"
            : "px-5"
        }
        style={{ viewTransitionName: "footer" }}
      >
        {/* One line. The page index is on /slashes, which is in the top nav,
            so the footer does not repeat it. */}
        <div
          className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 text-[0.8125rem] ${textColor ? "" : "text-zinc-600 dark:text-zinc-400"}`}
          style={{ fontFamily: "var(--font-balgin)", color: textColor }}
        >
          <p>
            © <CurrentYear buildYear={new Date().getFullYear()} /> Jasper Mayone
          </p>
          <p>
            Made with{" "}
            <Image
              src={LilHeart}
              alt="love"
              width={14}
              height={14}
              className="inline-block align-[-2px]"
            />{" "}
            in <i>Boston, Massachusetts</i>
          </p>
          <ul className="flex items-center gap-x-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                {/* A plain link: /to/* is a redirect to another site, so
                    there is nothing to prefetch or transition to. */}
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center transition-colors duration-200 hover:!text-[#56ba8e]"
                  style={{ color: textColor }}
                >
                  <Icon size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
