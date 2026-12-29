import FOOTER from "@/components/FOOTER";
import TarotDeck from "@/components/TarotDeck";
import { siteUrl, socialLinks } from "@/lib/defs";
import { link, muted, rule, soft, titleLink } from "@/lib/styles";
import { Metadata } from "next";
import { Link } from "next-view-transitions";

export const metadata: Metadata = {
  title: "Card",
  description: "Jasper Mayone's contact card, as a deck of ten tarot cards.",
  alternates: {
    canonical: `${siteUrl}/card`,
  },
};

export default function Card() {
  return (
    // No PageShell: this is the page behind a card you hand to someone, so it
    // has no masthead and no visible title.
    <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 pt-5 text-zinc-900 sm:px-8 dark:text-zinc-100">
      <main className="flex flex-1 flex-col justify-center pb-8">
        <h1 className="sr-only">Jasper Mayone</h1>
        <div className="grid grid-cols-1 items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <TarotDeck>
            {/* A plain link: the .vcf file is not a page. */}
            <a
              href="/card/jasper-mayone.vcf"
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#4c6b57] px-5 text-lg text-white transition-colors hover:bg-[#34493c] dark:bg-[#a8d0b8] dark:text-zinc-900 dark:hover:bg-[#c9e4d5]"
            >
              Save my contact
            </a>
          </TarotDeck>

          <section className="mx-auto flex w-full max-w-[22rem] flex-col gap-5 lg:mx-0 lg:max-w-[28rem]">
            <p className={`text-lg ${soft}`}>
              Hi, I&apos;m Jasper. It was nice to meet you! There are ten of
              these cards, one for each thing I can&apos;t stop talking about.
            </p>
            <div className={`flex flex-col gap-1 border-t pt-4 ${rule}`}>
              <h2 className={`text-sm ${muted}`}>Elsewhere</h2>
              <p className="flex flex-wrap gap-x-4 gap-y-1">
                {socialLinks.map(({ href, label }) => (
                  // A plain link: /to/* is a redirect to another site.
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={titleLink}
                  >
                    {label}
                  </a>
                ))}
              </p>
            </div>
            <p className={soft}>
              Want to send me yours? My{" "}
              <Link className={link} href="/contact">
                contact page
              </Link>{" "}
              has all the ways to reach me.
            </p>
          </section>
        </div>
      </main>
      <FOOTER />
    </div>
  );
}
