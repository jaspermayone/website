import PageShell from "@/components/PageShell";
import { concertsByYear } from "@/lib/defs";
import { Metadata } from "next";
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
  // Sort years in descending order and concerts within each year by date (newest first)
  const sortedConcerts = concertsByYear
    .map((yearGroup) => ({
      ...yearGroup,
      concerts: yearGroup.concerts.toSorted((a, b) => {
        // Sort by date in descending order (newest first)
        const dateA = a.date ? new Date(a.date).getTime() : 0;
        const dateB = b.date ? new Date(b.date).getTime() : 0;
        return dateB - dateA;
      }),
    }))
    .sort((a, b) => b.year - a.year); // Sort years in descending order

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
        <div className="flex flex-col gap-8">
          {sortedConcerts.map((yearGroup) => (
            <section
              key={yearGroup.year}
              aria-labelledby={`year-${yearGroup.year}`}
              className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[8rem_minmax(0,1fr)]"
            >
              <h2 id={`year-${yearGroup.year}`} className={sectionTitle}>
                {yearGroup.year}
              </h2>
              <ul>
                {yearGroup.concerts.map((concert) => (
                  <li
                    key={`${yearGroup.year}-${concert.headliner}-${concert.date ?? ""}`}
                    className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-0.5 border-b py-2 first:pt-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_4.5rem_4rem] ${rule}`}
                  >
                    <h3 className="text-lg leading-snug">
                      {concert.headliner}
                      {concert.openers && concert.openers.length > 0 && (
                        <span className={`text-sm ${muted}`}>
                          {" "}
                          with {concert.openers.join(", ")}
                        </span>
                      )}
                    </h3>
                    <p
                      className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 ${soft}`}
                    >
                      {concert.tour}
                    </p>
                    <p
                      className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 ${muted}`}
                    >
                      {concert.venue}
                    </p>
                    <p className={`text-sm lg:text-right ${muted}`}>
                      {concert.date && formatDays(concert.date)}
                    </p>
                    <p className="order-last text-sm lg:order-none lg:text-right">
                      {concert.setlist && (
                        <a
                          href={concert.setlist}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={link}
                        >
                          Setlist
                        </a>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </PageShell>
    </>
  );
}
