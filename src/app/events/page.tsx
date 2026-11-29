import FOOTER from "@/components/FOOTER";
import MENU from "@/components/MENU";
import { conferences, hackathons } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

const description =
  "A chronological list of conferences and hackathons attended, worked, and organized by Jasper Mayone.";

export const metadata: Metadata = {
  title: "Events",
  description,
  alternates: {
    canonical: "https://jaspermayone.com/events",
  },
};

// One shape for the two lists. A conference has an organizer and a hackathon
// has a host. The page shows them in the same place.
interface EventItem {
  name: string;
  role?: string;
  note?: string;
  by?: string;
  location?: string;
  date?: string;
  endDate?: string;
  url?: string;
}

const sections: {
  id: string;
  title: string;
  intro: string;
  showBy: boolean;
  items: EventItem[];
}[] = [
  {
    id: "conferences",
    title: "Conferences",
    intro:
      "A running list of conferences I've attended or worked over the years.",
    // The conferences page did not show the organizer, so this one does not.
    showBy: false,
    items: conferences.map(({ organizer, ...rest }) => ({
      ...rest,
      by: organizer,
    })),
  },
  {
    id: "hackathons",
    title: "Hackathons",
    intro:
      "A running list of hackathons I've attended, worked, or helped organize over the years.",
    showBy: true,
    items: hackathons.map(({ host, ...rest }) => ({ ...rest, by: host })),
  },
];

const eventsPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/events#webpage",
      url: "https://jaspermayone.com/events",
      name: "Events - Jasper Mayone",
      description,
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/events#breadcrumb",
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
            name: "Events",
            item: "https://jaspermayone.com/events",
          },
        ],
      },
    },
    ...sections.map((section) => ({
      "@type": "ItemList",
      "@id": `https://jaspermayone.com/events#${section.id}-list`,
      name: `${section.title} Attended by Jasper Mayone`,
      numberOfItems: section.items.length,
      itemListElement: section.items.map((event, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Event",
          name: event.name,
          ...(event.by && {
            organizer: {
              "@type": "Organization",
              name: event.by,
            },
          }),
          ...(event.date && { startDate: event.date }),
          ...(event.endDate && { endDate: event.endDate }),
          ...(event.location && {
            location: {
              "@type": "Place",
              name: event.location,
            },
          }),
          ...(event.url && { url: event.url }),
        },
      })),
    })),
  ],
};

// Group events by year, newest first
function groupByYear(items: EventItem[]) {
  return items
    .toSorted((a, b) => {
      const dateA = a.date ? new Date(a.date).getTime() : 0;
      const dateB = b.date ? new Date(b.date).getTime() : 0;
      return dateB - dateA;
    })
    .reduce<{ year: number; items: EventItem[] }[]>((groups, event) => {
      const year = event.date ? parseInt(event.date.slice(0, 4), 10) : 0;
      const group = groups.find((g) => g.year === year);
      if (group) {
        group.items.push(event);
      } else {
        groups.push({ year, items: [event] });
      }
      return groups;
    }, []);
}

export default function Events() {
  return (
    <>
      <Script
        id="events-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(eventsPageSchema),
        }}
      />
      <div className="flex min-h-screen flex-col">
        <MENU pageFirstWord="Events" />
        <main className="flex-1">
          <div className="mx-5 mt-4 mb-4">
            <p
              className="mb-6 text-sm text-zinc-600 dark:text-white/70"
              style={{ fontFamily: "var(--font-balgin)" }}
            >
              Jump to{" "}
              {sections.map((section, index) => (
                <span key={section.id}>
                  {index > 0 && " or "}
                  <a className="lnk" href={`#${section.id}`}>
                    {section.title.toLowerCase()}
                  </a>
                </span>
              ))}
              .
            </p>

            <div className="space-y-12">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8"
                >
                  <h1
                    className="mb-4 text-xl font-semibold text-zinc-800 dark:text-white"
                    style={{ fontFamily: "var(--font-balgin)" }}
                  >
                    {section.title}
                  </h1>

                  <p className="mb-6 text-zinc-600 dark:text-white/70">
                    {section.intro}
                  </p>

                  <div className="space-y-8">
                    {groupByYear(section.items).map((yearGroup) => (
                      <div key={yearGroup.year}>
                        <h2
                          className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white"
                          style={{ fontFamily: "var(--font-balgin)" }}
                        >
                          {yearGroup.year}
                        </h2>
                        <ul className="space-y-3">
                          {yearGroup.items.map((event) => (
                            <li
                              key={`${yearGroup.year}-${event.name}-${event.date ?? ""}`}
                              className="border-l-2 border-zinc-300 pl-4 dark:border-zinc-600"
                            >
                              <div className="font-medium text-zinc-900 dark:text-white">
                                {event.name}
                              </div>
                              {(event.note || event.role) && (
                                <div
                                  className="text-sm text-zinc-600 dark:text-zinc-400"
                                  style={{ fontFamily: "var(--font-balgin)" }}
                                >
                                  {event.note ?? event.role}
                                </div>
                              )}
                              {section.showBy && event.by && (
                                <div
                                  className="text-sm text-zinc-600 dark:text-zinc-400"
                                  style={{ fontFamily: "var(--font-balgin)" }}
                                >
                                  {event.by}
                                </div>
                              )}
                              {event.location && (
                                <div className="text-xs text-zinc-500 dark:text-zinc-500">
                                  {event.location}
                                  {event.date && ` • ${event.date}`}
                                  {event.endDate && ` – ${event.endDate}`}
                                </div>
                              )}
                              {event.url && (
                                <div
                                  className="mt-1 text-xs"
                                  style={{ fontFamily: "var(--font-balgin)" }}
                                >
                                  <Link
                                    href={event.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    prefetch={false}
                                    className="text-blue-600 hover:underline dark:text-blue-400"
                                  >
                                    Website →
                                  </Link>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </main>
        <FOOTER />
      </div>
    </>
  );
}
