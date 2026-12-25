import ExternalLink from "@/components/ExternalLink";
import PageShell from "@/components/PageShell";
import { friends, siteUrl } from "@/lib/defs";
import { safeJsonLd } from "@/lib/jsonld";
import { muted, rule, titleLink } from "@/lib/styles";
import { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Friends",
  description:
    "Some of the super cool people I have the privilege to call friends.",
  alternates: {
    canonical: "https://jaspermayone.com/friends",
  },
};

const friendsPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/friends#webpage",
      url: "https://jaspermayone.com/friends",
      name: "Friends - Jasper Mayone",
      description:
        "Some of the super cool people I have the privilege to call friends.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
        "@id": "https://jaspermayone.com/#person",
      },
      mainEntity: {
        "@id": "https://jaspermayone.com/friends#friend-list",
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        "@id": "https://jaspermayone.com/friends#breadcrumb",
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
            name: "Friends",
            item: "https://jaspermayone.com/friends",
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://jaspermayone.com/friends#friend-list",
      name: "Friends",
      description: "Friends of Jasper Mayone",
      numberOfItems: friends.length,
      itemListElement: friends.map((friend, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Person",
          name: friend.name,
          ...(friend.image ? { image: `${siteUrl}${friend.image}` } : {}),
          ...(friend.link ? { url: friend.link } : {}),
        },
      })),
    },
  ],
};

function initials(name: string): string {
  const words = name.split(" ");
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1][0] ?? "") : "";
  return `${first}${last}`.toUpperCase();
}

export default function Friends() {
  return (
    <>
      <Script
        id="friends-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(friendsPageSchema),
        }}
      />
      <PageShell
        title="Friends"
        intro={
          <>
            I have some super cool friends, check them all out! 🌟 (btw, shoot
            me a message if you want to be added here, I definitely missed some
            people lol.)
          </>
        }
      >
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {friends.map((friend) => {
            const entry = (
              <>
                {friend.image ? (
                  <Image
                    src={friend.image}
                    alt={friend.name}
                    width={400}
                    height={400}
                    className="aspect-square w-full rounded-lg object-cover"
                  />
                ) : (
                  <span
                    aria-hidden
                    className={`flex aspect-square w-full items-center justify-center rounded-lg border text-4xl ${rule} ${muted}`}
                  >
                    {initials(friend.name)}
                  </span>
                )}
                <span className="mt-2 block text-lg leading-snug">
                  {friend.name}
                </span>
              </>
            );

            return (
              <li key={friend.name}>
                {friend.link ? (
                  <ExternalLink
                    href={friend.link}
                    className={`block ${titleLink}`}
                  >
                    {entry}
                  </ExternalLink>
                ) : (
                  entry
                )}
              </li>
            );
          })}
        </ul>
      </PageShell>
    </>
  );
}
