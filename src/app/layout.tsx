import HCard from "@/components/HCard";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeUpdater } from "@/components/theme-updater";
import { getAge, links } from "@/lib/defs";
import "@/styles/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { ViewTransitions } from "next-view-transitions";
import localFont from "next/font/local";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";

const cuteNotes = localFont({
  src: [
    {
      path: "../../public/fonts/CuteNotes/CuteNotes.ttf",
      style: "normal",
    },
  ],
  variable: "--font-cuteNotes",
});

const balgin = localFont({
  src: [
    {
      path: "../../public/fonts/Balgin/BalginText-Light.otf",
      style: "normal",
    },
  ],
  variable: "--font-balgin",
});

// The card titles on /card. No preload: the other pages do not use it.
const imFell = localFont({
  src: [
    {
      path: "../../public/fonts/IMFell/IMFellDoublePicaSC.woff2",
      style: "normal",
    },
  ],
  variable: "--font-imFell",
  preload: false,
});

export function generateMetadata(): Metadata {
  const age = getAge();
  return {
    title: {
      template: "%s | Jasper Mayone",
      default: "Jasper Mayone",
    },
    alternates: {
      canonical: "https://jaspermayone.com",
    },
    description: `A ${age}-year-old college student from rural Vermont, currently residing in Boston, while attending Wentworth Institute of Technology as a computer science major. When not in school or at work, Jasper's hobbies include reading, being in the great outdoors, photography, computer programming, cooking, and running away to join the circus.`,
    applicationName: "Jasper Mayone",
    keywords: ["Jasper", "Mayone", "Jasper Mayone"],
    authors: [
      {
        name: "Jasper Mayone",
        url: "https://jaspermayone.com",
      },
    ],
    creator: "Jasper Mayone",
    publisher: "Jasper Mayone",
    metadataBase: new URL("https://jaspermayone.com"),

    // Enhanced Open Graph
    openGraph: {
      title: "Jasper Mayone",
      description: `A ${age}-year-old college student from rural Vermont, currently residing in Boston, while attending Wentworth Institute of Technology as a computer science major. When not in school or at work, Jasper's hobbies include reading, being in the great outdoors, photography, computer programming, cooking, and running away to join the circus.`,
      url: "https://jaspermayone.com",
      siteName: "Jasper Mayone",
      type: "website",
      locale: "en_US",
      // Images come from the per-route opengraph-image.tsx file convention.
    },

    // Enhanced Twitter/X metadata
    twitter: {
      card: "summary_large_image",
      site: "@jaspermayone", // Add if you have a Twitter account
      creator: "@jaspermayone", // Add if John has a Twitter
      title: "Jasper Mayone",
      description: `A ${age}-year-old college student from rural Vermont, currently residing in Boston, while attending Wentworth Institute of Technology as a computer science major. When not in school or at work, Jasper's hobbies include reading, being in the great outdoors, photography, computer programming, cooking, and running away to join the circus.`,
      // Images come from the per-route opengraph-image.tsx file convention.
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Added category for better classification
    category: "Personal",
  };
}

// Articles and pages that mention Jasper, as their own nodes in the graph.
//
// The link points article -> person with `mentions`, not person -> article
// with `subjectOf`. `mentions` means "refers to, but is not necessarily
// about", which is true of all of these. `subjectOf` is the inverse of
// `about` and would claim each article is *about* Jasper, which is false for
// most of them: the Wentworth piece is about the eSports program, and the
// Seven Days piece is about A-frame building.
const pressMentions = [
  {
    "@type": "NewsArticle",
    "@id":
      "https://wit.edu/news/wentworth-launches-esports-program-names-josh-guptill-first-coach",
    url: "https://wit.edu/news/wentworth-launches-esports-program-names-josh-guptill-first-coach",
    headline:
      "Wentworth Launches eSports Program, Names Josh Guptill First Coach",
    author: { "@type": "Person", name: "Greg Abazorius" },
    publisher: {
      "@type": "Organization",
      name: "Wentworth Institute of Technology",
    },
    datePublished: "2026-11-24",
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id": "https://www.valleyplayers.com/oliver-2019",
    url: "https://www.valleyplayers.com/oliver-2019",
    image:
      "https://static.wixstatic.com/media/70c1f7_16617a7e14a342168a8dc67e26375db1~mv2.jpg/v1/fill/w_582,h_442,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/P1100936%20(2)_JPG.jpg",
    headline: "Oliver - The Musical",
    author: { "@type": "Organization", name: "Valley Players" },
    publisher: { "@type": "Organization", name: "Valley Players" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id": "https://www.valleyplayers.com/past-shows-1/oliver---revival",
    url: "https://www.valleyplayers.com/past-shows-1/oliver---revival",
    image:
      "https://static.wixstatic.com/media/70c1f7_16617a7e14a342168a8dc67e26375db1~mv2.jpg/v1/fill/w_582,h_442,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/P1100936%20(2)_JPG.jpg",
    author: { "@type": "Organization", name: "Valley Players" },
    publisher: { "@type": "Organization", name: "Valley Players" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.ourherald.com/articles/the-valley-players-will-present-the-mousetrap-in-waitsfield/",
    url: "https://www.ourherald.com/articles/the-valley-players-will-present-the-mousetrap-in-waitsfield/",
    publisher: { "@type": "Organization", name: "Our Herald" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.waterburyroundabout.org/community-archive/whwso8o3u19jbcj9gi50mzcdi6tm8d",
    url: "https://www.waterburyroundabout.org/community-archive/whwso8o3u19jbcj9gi50mzcdi6tm8d",
    publisher: { "@type": "Organization", name: "Waterbury Roundabout" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id": "https://theaterengine.com/productions/2702",
    url: "https://theaterengine.com/productions/2702",
    publisher: { "@type": "Organization", name: "Theater Engine" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id": "https://huhsnewspaper.com/staff_name/jasper-mayone/",
    url: "https://huhsnewspaper.com/staff_name/jasper-mayone/",
    publisher: {
      "@type": "Organization",
      name: "Harwood Union High School Newspaper",
    },
    // This one really is about Jasper: it is his staff profile.
    about: { "@id": "https://jaspermayone.com/#person" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "WebPage",
    "@id": "https://www.madrivermentoring.com/staff",
    url: "https://www.madrivermentoring.com/staff",
    name: "Mad River Mentoring Staff",
    publisher: { "@type": "Organization", name: "Mad River Mentoring" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.waterburyroundabout.org/education/yc7o3f5vz3lvmvi8ea3lgxzett17y7",
    url: "https://www.waterburyroundabout.org/education/yc7o3f5vz3lvmvi8ea3lgxzett17y7",
    publisher: { "@type": "Organization", name: "Waterbury Roundabout" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.sevendaysvt.com/guides/the-art-of-a-frame-building-35270341",
    url: "https://www.sevendaysvt.com/guides/the-art-of-a-frame-building-35270341",
    publisher: { "@type": "Organization", name: "Seven Days" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://archive.nytimes.com/query.nytimes.com/gst/fullpage-9F06E4DE153AF936A35750C0A96F9C8B63.html",
    url: "https://archive.nytimes.com/query.nytimes.com/gst/fullpage-9F06E4DE153AF936A35750C0A96F9C8B63.html",
    publisher: { "@type": "Organization", name: "New York Times" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.valleyreporter.com/index.php/news/artsent/18053-willy-wonka-a-world-of-pure-imagination",
    url: "https://www.valleyreporter.com/index.php/news/artsent/18053-willy-wonka-a-world-of-pure-imagination",
    publisher: { "@type": "Organization", name: "The Valley Reporter" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
  {
    "@type": "Article",
    "@id":
      "https://www.valleyreporter.com/index.php/news/artsent/18031-willy-wonka-coming-to-the-valley-players",
    url: "https://www.valleyreporter.com/index.php/news/artsent/18031-willy-wonka-coming-to-the-valley-players",
    publisher: { "@type": "Organization", name: "The Valley Reporter" },
    mentions: { "@id": "https://jaspermayone.com/#person" },
  },
];

function getJsonLdData() {
  const age = getAge();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://jaspermayone.com/#person",
        name: "Jasper Mayone",
        givenName: "Jasper",
        familyName: "Mayone",
        gender: "male",
        pronouns: "he/they",
        description: `A ${age}-year-old post college student from rural Vermont. Circus performer, coder, and photographer pursuing a major in Computer Science at Wentworth Institute of Technology in Boston.`,
        url: "https://jaspermayone.com",
        birthPlace: {
          "@type": "Place",
          name: "Vermont",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Vermont",
            addressCountry: "US",
          },
        },
        homeLocation: {
          "@type": "Place",
          name: "Rural Vermont",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Vermont",
            addressCountry: "US",
          },
        },
        knowsAbout: [
          "Circus Arts",
          "Computer Programming",
          "Photography",
          "Documentary Film Production",
          "Event Organization",
          "Leadership",
          "Business Development",
        ],
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Harwood Union High School",
            address: {
              "@type": "PostalAddress",
              addressRegion: "Vermont",
              addressCountry: "US",
            },
          },
        ],
        affiliation: {
          "@type": "EducationalOrganization",
          "@id": "https://wit.edu",
          name: "Wentworth Institute of Technology",
          url: "https://wit.edu",
          address: {
            "@type": "PostalAddress",
            streetAddress: "550 Huntington Avenue",
            addressLocality: "Boston",
            addressRegion: "Massachusetts",
            postalCode: "02115",
            addressCountry: "US",
          },
          description:
            "Private technological university in Boston, Massachusetts",
        },
        worksFor: [
          {
            "@type": "Organization",
            name: "Patchwork Labs",
            url: "https://patchworklabs.org",
            description:
              "Nonprofit providing fiscal sponsorship for hackathons and STEM projects",
          },
        ],
        // Dynamically generated from links in defs.ts
        sameAs: [
          "https://jaspermayone.com",
          ...links.flatMap((link) =>
            link.linkrelme ? [link.destination] : []
          ),
        ],
      },
      ...pressMentions,
      {
        "@type": "WebSite",
        "@id": "https://jaspermayone.com/#website",
        url: "https://jaspermayone.com",
        name: "Jasper Mayone - Personal Website",
        alternateName: "Jasper Mayone Portfolio",
        description: `Personal website of Jasper Mayone - a ${age}-year-old circus performer, coder, and photographer from rural Vermont`,
        about: {
          "@id": "https://jaspermayone.com/#person",
        },
        author: {
          "@id": "https://jaspermayone.com/#person",
        },
        creator: {
          "@id": "https://jaspermayone.com/#person",
        },
        publisher: {
          "@id": "https://jaspermayone.com/#person",
        },
        inLanguage: "en-US",
        copyrightHolder: {
          "@id": "https://jaspermayone.com/#person",
        },
      },
      {
        "@type": "WebPage",
        "@id": "https://jaspermayone.com/#webpage",
        url: "https://jaspermayone.com",
        name: "Jasper Mayone - Circus Artist, Coder & Photographer",
        description: `Meet Jasper Mayone, a ${age}-year-old circus performer, software developer, and photographer from rural Vermont. Currently pursuing a major in Computer Science at Wentworth Institute of Technology in Boston.`,
        isPartOf: {
          "@id": "https://jaspermayone.com/#website",
        },
        about: {
          "@id": "https://jaspermayone.com/#person",
        },
        mainEntity: {
          "@id": "https://jaspermayone.com/#person",
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://jaspermayone.com",
            },
          ],
        },
      },
    ],
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cuteNotes.variable} ${balgin.variable} ${imFell.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://umami.hogwarts.dev" />
        <link rel="alternate" type="application/rss+xml" href="/press.xml" />
        <link
          rel="alternate"
          type="application/atom+xml"
          title="slash pages"
          href="/feed.xml"
        />

        <Script
          strategy="afterInteractive"
          src="https://umami.hogwarts.dev/script.js"
          data-website-id="00bdf44f-0b0b-4c26-bc25-730672583d82"
          // Count the live site only, not localhost or preview deploys.
          data-domains="jaspermayone.com"
        />

        {/* Enhanced favicon setup */}
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png?v=3"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=3" />
        <link rel="shortcut icon" href="/favicon.ico?v=3" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png?v=3"
        />

        {/* IndieAuth - using Indiko for passkey-based authentication */}
        <link
          rel="authorization_endpoint"
          href="https://indiko.dunkirk.sh/auth/authorize"
        />
        <link
          rel="token_endpoint"
          href="https://indiko.dunkirk.sh/auth/token"
        />

        {/* Webmention - receive mentions from other sites */}
        <link
          rel="webmention"
          href="https://webmention.io/indiko.dunkirk.sh_u_jaspermayone/webmention"
        />
        <link
          rel="pingback"
          href="https://webmention.io/indiko.dunkirk.sh_u_jaspermayone/xmlrpc"
        />

        <link rel="me" href="https://jsp.lat" />
        <link rel="me" href="https://jaspermayone.cv" />
        <link rel="me" href="https://hogwarts.dev" />
        <link rel="me" href="https://singlefeather.com" />
        <link rel="me" href="https://singlefeather.dev" />

        {/* Fediverse creator derived from threads link in defs.ts */}
        <meta
          name="fediverse:creator"
          content={`${links.find((l) => l.slug === "threads")?.username}@threads.net`}
        />

        {links.flatMap((link) =>
          link.linkrelme
            ? [
                <link
                  rel={link.atproto ? "me atproto" : "me"}
                  href={link.destination}
                  key={link.slug}
                />,
              ]
            : []
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(getJsonLdData()),
          }}
        />

        <meta name="apple-mobile-web-app-title" content="Jasper Mayone" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#4c6b57" />
        <meta name="msapplication-TileColor" content="#4c6b57" />
        <meta name="msapplication-TileImage" content="/mstile-150x150.png" />

        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${cuteNotes.variable} ${balgin.variable} ${imFell.variable} font-[family-name:var(--font-balgin),sans-serif]`}
      >
        <HCard />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeUpdater />
          <ViewTransitions>{children}</ViewTransitions>
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
