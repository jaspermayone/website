import PageShell from "@/components/PageShell";
import { concertsByYear } from "@/lib/defs";
import { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { formatDays } from "@/lib/lately";
import { link, muted, rule, sectionTitle, soft } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Concerts",
  description:
    "A chronological list of concerts and live performances attended by Jasper Mayone.",
  alternates: {
    canonical: "https://jaspermayone.com/concerts",
  },
};

// Flatten all concerts for the schema
const allConcerts = concertsByYear.flatMap((yearGroup) =>
  yearGroup.concerts.map((concert) => ({
    ...concert,
    year: yearGroup.year,
  }))
);

const concertsPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/concerts#webpage",
      url: "https://jaspermayone.com/concerts",
      name: "Concerts - Jasper Mayone",
      description:
        "A chronological list of concerts and live performances attended by Jasper Mayone.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/concerts#concert-list",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/concerts#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://jaspermayone.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Concerts",
            item: "https://jaspermayone.com/concerts",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/concerts#concert-list",
      name: "Concerts Attended by Jasper Mayone",
      description:
        "A chronological list of live music performances attended by Jasper Mayone",
      numberOfItems: allConcerts.length,
      itemListElement: allConcerts.map((concert, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "MusicEvent",
          name: `${concert.headliner}${concert.tour ? ` - ${concert.tour}` : ""}`,
          performer: {
            "@type": "MusicGroup",
            name: concert.headliner,
          },
          ...(concert.date && { startDate: concert.date }),
          ...(concert.venue && {
            location: {
              "@type": "Place",
              name: concert.venue,
            },
          }),
          ...(concert.openers &&
            concert.openers.length > 0 && {
              subEvent: concert.openers.map((opener) => ({
                "@type": "MusicEvent",
                name: opener,
                performer: {
                  "@type": "MusicGroup",
                  name: opener,
                },
              })),
            }),
          ...(concert.setlist && { url: concert.setlist }),
        },
      })),
    },
  ],
};

export default function Concerts() {
  // One list, newest first. The year is part of the date.
  const concerts = allConcerts.toSorted((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  );

  return (
    <>
      <Script
        id="concerts-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(concertsPageSchema),
        }}
      />
      <PageShell
        title="Concerts"
        intro={
          <>
            A running list of live shows and concerts I&apos;ve been to over the
            years.
          </>
        }
      >
        <ul className="grid grid-cols-1 gap-x-12 lg:grid-cols-2">
          {concerts.map((concert) => (
            <li
              key={`${concert.headliner}-${concert.date ?? ""}`}
              className={`flex items-center gap-5 border-b py-4 ${rule}`}
            >
              {/* The box stays when a concert has no photo, so the text of
                  every row starts at the same place. */}
              <div className="aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-zinc-200 sm:w-40 dark:bg-zinc-800">
                {concert.image && (
                  <Image
                    src={concert.image}
                    alt=""
                    width={640}
                    height={480}
                    sizes="160px"
                    className="size-full object-cover"
                  />
                )}
              </div>
              <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1">
                <h2 className={sectionTitle}>{concert.headliner}</h2>
                <p className={`text-sm ${muted}`}>
                  {concert.date &&
                    `${formatDays(concert.date)}, ${concert.date.slice(0, 4)}`}
                </p>
                {concert.openers && concert.openers.length > 0 && (
                  <p className={`col-span-2 ${soft}`}>
                    with {concert.openers.join(", ")}
                  </p>
                )}
                <p className={`col-span-2 text-sm ${muted}`}>
                  {[concert.tour, concert.venue].filter(Boolean).join(" · ")}
                </p>
                {concert.setlist && (
                  <p className="col-span-2 text-sm">
                    <a
                      href={concert.setlist}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={link}
                    >
                      Setlist
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </PageShell>
    </>
  );
}
