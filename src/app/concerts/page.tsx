import PageShell from "@/components/PageShell";
import { concertsByYear } from "@/lib/defs";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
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
              <ul className="grid grid-cols-1 content-start gap-x-10 lg:grid-cols-2">
                {yearGroup.concerts.map((concert) => (
                  <li
                    key={`${yearGroup.year}-${concert.headliner}-${concert.date ?? ""}`}
                    className={`flex flex-col gap-0.5 border-b py-3 ${rule}`}
                  >
                    <h3 className="text-xl leading-snug">
                      {concert.headliner}
                    </h3>
                    {concert.openers && concert.openers.length > 0 && (
                      <p className={`text-sm ${soft}`}>
                        with {concert.openers.join(", ")}
                      </p>
                    )}
                    {concert.tour && (
                      <p className={`text-sm ${soft}`}>{concert.tour}</p>
                    )}
                    {concert.venue && (
                      <p className={`text-sm ${muted}`}>
                        {concert.venue}
                        {concert.date && ` · ${concert.date}`}
                      </p>
                    )}
                    {concert.setlist && (
                      <p className="text-sm">
                        <a
                          href={concert.setlist}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={link}
                        >
                          View Setlist →
                        </a>
                      </p>
                    )}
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
