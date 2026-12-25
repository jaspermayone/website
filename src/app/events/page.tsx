import PageShell from "@/components/PageShell";
import { conferences, hackathons } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { formatDays } from "@/lib/lately";
import { muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";
import { Metadata } from "next";
import Image from "next/image";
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
  image?: string;
}

const sections: {
  id: string;
  title: string;
  showBy: boolean;
  items: EventItem[];
}[] = [
  {
    id: "conferences",
    title: "Conferences",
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

// Newest first. The list is short, so the year is part of the date and the
// events are not grouped by year.
function newestFirst(items: EventItem[]) {
  return items.toSorted((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

// "Crew · Hack Club". A plain role ("attended") starts with a capital letter.
function details(event: EventItem, showBy: boolean) {
  const what = event.note ?? event.role;
  return [
    what && what.charAt(0).toUpperCase() + what.slice(1),
    showBy ? event.by : undefined,
  ]
    .filter(Boolean)
    .join(" · ");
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
        intro="Conferences and hackathons I've attended, worked, or helped organize."
      >
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className={
                index > 0
                  ? `scroll-mt-8 lg:border-l lg:pl-12 ${rule}`
                  : "scroll-mt-8"
              }
            >
              <h2 className="text-3xl leading-tight tracking-[-0.02em]">
                {section.title}
              </h2>
              <ul className="pt-3">
                {newestFirst(section.items).map((event) => (
                  <li
                    key={`${event.name}-${event.date ?? ""}`}
                    className={`flex items-center gap-5 border-t py-4 ${rule}`}
                  >
                    {/* The box stays when an event has no photo, so the
                        text of every row starts at the same place. */}
                    <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-200 sm:w-32 dark:bg-zinc-800">
                      {event.image && (
                        <Image
                          src={event.image}
                          alt=""
                          width={640}
                          height={480}
                          sizes="128px"
                          className="size-full object-cover"
                        />
                      )}
                    </div>
                    <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1">
                      <h3 className={sectionTitle}>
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
                      </h3>
                      <p className={`text-sm ${muted}`}>
                        {event.date &&
                          `${formatDays(event.date, event.endDate)}, ${event.date.slice(0, 4)}`}
                      </p>
                      <p className={`col-span-2 ${soft}`}>
                        {details(event, section.showBy)}
                      </p>
                      <p className={`col-span-2 text-sm ${muted}`}>
                        {event.location}
                      </p>
                    </div>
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
