import PageShell from "@/components/PageShell";
import { conferences, hackathons } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { formatDays } from "@/lib/lately";
import { link, muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";
import { Metadata } from "next";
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
      <PageShell
        title="Events"
        intro={
          <>
            Jump to{" "}
            {sections.map((section, index) => (
              <span key={section.id}>
                {index > 0 && " or "}
                <a className={link} href={`#${section.id}`}>
                  {section.title.toLowerCase()}
                </a>
              </span>
            ))}
            .
          </>
        }
      >
        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <div
                className={`flex flex-wrap items-baseline gap-x-10 gap-y-1 border-b pb-3 ${rule}`}
              >
                <h2 className="text-3xl leading-tight tracking-[-0.02em]">
                  {section.title}
                </h2>
                <p className={`flex-[1_1_22rem] ${soft}`}>{section.intro}</p>
              </div>

              <div className="flex flex-col gap-8 pt-5">
                {groupByYear(section.items).map((yearGroup) => (
                  <div
                    key={yearGroup.year}
                    className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-[8rem_minmax(0,1fr)]"
                  >
                    <h3 className={sectionTitle}>{yearGroup.year}</h3>
                    <ul>
                      {yearGroup.items.map((event) => (
                        <li
                          key={`${yearGroup.year}-${event.name}-${event.date ?? ""}`}
                          className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-0.5 border-b py-2 first:pt-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)_7rem] ${rule}`}
                        >
                          <h4 className="text-lg leading-snug">
                            {event.url ? (
                              <a
                                href={event.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={titleLink}
                              >
                                {event.name}
                              </a>
                            ) : (
                              event.name
                            )}
                          </h4>
                          <p
                            className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 ${soft}`}
                          >
                            {[
                              event.note ?? event.role,
                              section.showBy ? event.by : undefined,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          <p
                            className={`order-last col-span-2 text-sm lg:order-none lg:col-span-1 ${muted}`}
                          >
                            {event.location}
                          </p>
                          <p className={`text-sm lg:text-right ${muted}`}>
                            {event.date &&
                              formatDays(event.date, event.endDate)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </PageShell>
    </>
  );
}
