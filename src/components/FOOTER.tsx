// components/FOOTER.tsx
"use client";
import { socialLinks } from "@/lib/defs";
import LilHeart from "@public/images/lil-heart.png";
import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  color?: string;
  addBackground?: boolean;
}

export default function FOOTER({ color, addBackground }: FooterProps) {
  const textColor = addBackground ? "#1d4321" : color || "#4a5565";
  const currentYear = new Date().getFullYear().toString();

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
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3 text-xs"
          style={{ fontFamily: "var(--font-balgin)", color: textColor }}
        >
          <p>© {currentYear} Jasper Mayone</p>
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
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  prefetch={false}
                  className="inline-flex items-center justify-center transition-colors duration-200 hover:!text-[#56ba8e]"
                  style={{ color: textColor }}
                >
                  <Icon size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
