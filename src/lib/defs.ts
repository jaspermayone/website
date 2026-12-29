import { FaLinkedin } from "react-icons/fa6";
import {
  SiBluesky,
  SiGithub,
  SiInstagram,
  SiThreads,
  SiX,
} from "react-icons/si";
import {
  Appearance,
  BlogPost,
  Conference,
  Domain,
  Friend,
  Hackathon,
  HardwareItem,
  HomeArea,
  HostedService,
  MaintainedProject,
  OpenSourceContribution,
  PageItem,
  Podcast,
  ProjectItem,
  RedirectItem,
  SlashPage,
  TarotCard,
  Tool,
  YearGroup,
  domainType,
} from "./types";

// Site-wide constants - single source of truth
export const siteUrl = "https://jaspermayone.com";
export const primaryEmail = "me@jaspermayone.com";

// The live location shows these places only as "home", never the town.
// The first match wins. Coordinates are the middle of each area.
export const homeAreas: HomeArea[] = [
  { name: "Boston", region: "MA", lat: 42.36, lng: -71.06, radiusKm: 40 },
  {
    name: "Vermont",
    region: "VT",
    lat: 44.0,
    lng: -72.7,
    // West, south, east, north. The box also covers parts of the neighbors,
    // so those need their own state name to count as travel.
    bounds: [-73.44, 42.72, -71.46, 45.02],
    neighbors: [
      "NH",
      "NEW HAMPSHIRE",
      "NY",
      "NEW YORK",
      "MA",
      "MASSACHUSETTS",
      "QC",
      "QUEBEC",
      "QUÉBEC",
    ],
  },
];

// The GitHub profile location while at home. Travel replaces it with the city.
export const homeGitHubLocation = "Boston, USA / Vermont, USA";

const birthDate = new Date("2006-08-05T00:00:00Z");

export function getAge(): number {
  const now = new Date();
  const hasBirthdayPassed =
    now.getUTCMonth() > birthDate.getUTCMonth() ||
    (now.getUTCMonth() === birthDate.getUTCMonth() &&
      now.getUTCDate() >= birthDate.getUTCDate());
  return (
    now.getUTCFullYear() -
    birthDate.getUTCFullYear() -
    (hasBirthdayPassed ? 0 : 1)
  );
}

// Canonical hrefs for page slugs that don't map 1:1 to a route
const pageRouteAliases: Record<string, string> = {
  home: "/",
  cv: "/to/cv",
};

export function pageHref(slug: string): string {
  return pageRouteAliases[slug] ?? `/${slug}`;
}

/*
  "home",
  "cv",
  "portfolio",
  "verify",
  "contact",
  "gpg",
  "ssh",
  "pfp",
  "panera",
  "podroll",
  "green",
*/
export const pages: PageItem[] = [
  // The top nav shows the pages with showInNav, in "order". The /slashes page
  // lists all pages, so the nav stays short.
  { text: "Home", slug: "home", showInNav: true, order: 1 },
  { text: "Blog", slug: "blog", showInNav: true, order: 2, group: "pages" },
  {
    text: "Portfolio",
    slug: "portfolio",
    showInNav: true,
    order: 3,
    group: "work",
  },
  {
    text: "Contact",
    slug: "contact",
    showInNav: true,
    order: 5,
    group: "identity",
  },
  {
    // The page is /slashes. The nav says what it is: the list of all pages.
    text: "All pages",
    slug: "slashes",
    showInNav: true,
    order: 6,
    group: "pages",
  },
  { text: "CV", slug: "cv", showInNav: false, order: 99, group: "work" },
  {
    text: "Concerts",
    slug: "concerts",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  {
    text: "Events",
    slug: "events",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  {
    text: "Card",
    slug: "card",
    showInNav: false,
    order: 99,
    group: "identity",
  },
  {
    text: "Verify",
    slug: "verify",
    showInNav: false,
    order: 99,
    group: "identity",
  },
  {
    text: "Panera",
    slug: "panera",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  {
    text: "Podroll",
    slug: "podroll",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  { text: "Green", slug: "green", showInNav: false, order: 99, group: "pages" },
  {
    text: "Photos",
    slug: "photos",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  {
    text: "Elsewhere",
    slug: "elsewhere",
    showInNav: false,
    order: 99,
    group: "identity",
  },
  {
    text: "Friends",
    slug: "friends",
    showInNav: false,
    order: 99,
    group: "pages",
  },
  {
    text: "Open Source",
    slug: "open-source",
    showInNav: false,
    order: 99,
    group: "work",
  },
  { text: "Blank", slug: "blank", showInNav: false, order: 99, group: "pages" },
  { text: "Links", slug: "to", showInNav: false, order: 99, group: "pages" },
  {
    text: "Support Me",
    slug: "support-me",
    showInNav: false,
    order: 99,
    group: "work",
  },
];

export const links: RedirectItem[] = [
  {
    slug: "github",
    destination: "https://github.com/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "jaspermayone",
  },
  {
    slug: "linkedin",
    destination: "https://www.linkedin.com/in/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "jaspermayone",
  },
  {
    slug: "bluesky",
    destination: "https://bsky.app/profile/jaspermayone.com",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "@jaspermayone.com",
    atproto: true,
  },
  {
    slug: "threads",
    destination: "https://www.threads.net/@jasper.mayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "@jasper.mayone",
  },
  {
    slug: "x",
    destination: "https://x.com/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Twitter/X",
    username: "jaspermayone",
  },
  {
    slug: "twitter",
    destination: "https://x.com/jaspermayone",
    linkrelme: false, // Alias for "x" - avoid duplicate rel="me"
    slashToLink: true,
    social: false, // Don't show duplicate
  },
  {
    slug: "youtube",
    destination: "https://www.youtube.com/@jasper.does.circus",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "@jasper.does.circus",
  },
  {
    slug: "buy-me-a-coffee",
    destination: "https://buymeacoffee.com/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Buy Me a Coffee",
    username: "jaspermayone",
  },
  {
    slug: "cloudflare-pay",
    destination: "https://cloudflare.pay/?handle=jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Cloudflare Wallet",
    username: "jaspermayone",
  },
  {
    slug: "reddit",
    destination: "https://www.reddit.com/user/j-dogcoder",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "j-dogcoder",
  },
  {
    slug: "matrix",
    destination: "https://matrix.to/#/@jasper.mayone:matrix.org",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "@jasper.mayone:matrix.org",
    socialNote:
      "i'm not at all active here, contact me elsewhere if you want a response (like ever)",
  },
  {
    slug: "devto",
    destination: "https://dev.to/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Dev.to",
    username: "jaspermayone",
  },
  {
    slug: "hackerone",
    destination: "https://hackerone.com/jmayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "HackerOne",
    username: "jmayone",
  },
  {
    slug: "producthunt",
    destination: "https://www.producthunt.com/@jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Product Hunt",
    username: "jaspermayone",
  },
  {
    slug: "hackernews",
    destination: "https://news.ycombinator.com/user?id=jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    displayName: "Hacker News",
    username: "jaspermayone",
  },
  {
    slug: "thingiverse",
    destination: "https://www.thingiverse.com/preamble6098/",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "preamble6098",
  },
  {
    slug: "keyoxide",
    destination:
      "https://keyoxide.org/00E643C21FAC965FFB28D3B714D0D45A1DADAAFA",
    linkrelme: true,
    slashToLink: true,
    social: false,
  },
  {
    slug: "signal",
    destination: "https://signal.me/#eu/jaspermayone.10",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "jaspermayone.10",
  },
  {
    slug: "instagram",
    destination: "https://www.instagram.com/jasper.mayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "jasper.mayone",
  },
  {
    slug: "mastodon",
    destination: "https://mastodon.social/@jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "@jaspermayone",
  },
  {
    slug: "claude",
    destination: "https://claude.ai/u/jsp",
    linkrelme: true,
    slashToLink: true,
    social: true,
    username: "jsp",
  },
  {
    slug: "patchwork",
    destination: "https://www.patchworklabs.org/",
    linkrelme: false,
    slashToLink: true,
    social: false,
  },
  {
    slug: "singlefeather",
    destination: "https://www.singlefeather.com/",
    linkrelme: false,
    slashToLink: true,
    social: false,
  },
  {
    slug: "theaterengine",
    destination: "https://theaterengine.com/artists/7449",
    slashToLink: false,
    linkrelme: true,
    social: false,
  },
  {
    slug: "cv",
    destination: "https://jasper.cv",
    linkrelme: true,
    slashToLink: true,
    social: false,
  },
  {
    slug: "obsidian-publish",
    destination:
      "https://publish.obsidian.md/hub/01+-+Community/People/jaspermayone",
    linkrelme: true,
    slashToLink: false,
    social: false,
    displayName: "Obsidian Publish",
    username: "jaspermayone",
    socialNote:
      "My Obsidian Publish profile showcasing my published notes and resources.",
  },
  {
    slug: "flickr",
    destination: "https://www.flickr.com/people/201477119@N04/",
    linkrelme: true,
    slashToLink: false,
    social: true,
    username: "201477119@N04",
  },
  {
    slug: "statsfm",
    destination: "https://stats.fm/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: false,
    username: "jaspermayone",
  },
  {
    slug: "lastfm",
    destination: "https://www.last.fm/user/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: false,
    displayName: "Last.fm",
    username: "jaspermayone",
  },
  {
    slug: "figma",
    destination: "https://figma.com/@jasper_mayone",
    linkrelme: true,
    slashToLink: true,
    social: false,
    username: "jasper_mayone",
  },
  {
    slug: "raycast",
    destination: "https://www.raycast.com/jaspermayone",
    linkrelme: true,
    slashToLink: true,
    social: false,
    username: "jaspermayone",
  },
  {
    slug: "theantijobboard",
    destination: "https://theantijobboard.com/p/jasper-mayone",
    linkrelme: true,
    slashToLink: false,
    social: false,
  },
];

export const emails = [
  { address: "me@jaspermayone.com", primary: true },
  { address: "jaspermayone@gmail.com" },
  { address: "jasper.mayone@icloud.com" },
  { address: "jasper.mayone@singlefeather.com", business: true },
  { address: "mayonej@wit.edu", school: true },
  { address: "jasper.mayone@phish.directory" },
  { address: "jasper@patchworklabs.org" },
  { address: "jasper@hackathon.help" },
];

export const socialLinks = [
  {
    href: "/to/github",
    label: "GitHub",
    Icon: SiGithub,
  },
  {
    href: "/to/linkedin",
    label: "Linkedin",
    Icon: FaLinkedin,
  },
  {
    href: "/to/instagram",
    label: "Instagram",
    Icon: SiInstagram,
  },
  {
    href: "/to/threads",
    label: "Threads",
    Icon: SiThreads,
  },
  {
    href: "/to/bluesky",
    label: "Bluesky",
    Icon: SiBluesky,
  },
  {
    href: "/to/x",
    label: "X",
    Icon: SiX,
  },
];

export const domains: Domain[] = [
  {
    name: "jaspermayone.com",
    type: domainType.personal,
  },
  {
    name: "jsp.lat",
    type: domainType.personal,
  },
  {
    name: "hogwarts.dev",
    type: domainType.personal,
  },
  {
    name: "hogwarts.channel",
    type: domainType.personal,
  },
  {
    name: "singlefeather.com",
    type: domainType.business,
  },
  {
    name: "singlefeather.dev",
    type: domainType.business,
  },
  {
    name: "phish.directory",
    type: domainType.project,
  },
  {
    name: "patchworklabs.org",
    type: domainType.project,
  },
];

/**
 * Project Item
 * title: string;
 * description: string;
 * link?: string;
 * github?: string;
 * tags?: string[];
 * date?: string;
 * image?: string;
 */
export const projects: ProjectItem[] = [
  {
    title: "Phial",
    description:
      "A memory server for coding agents. One record per memory, served over MCP.",
    github: "jaspermayone/phial",
    tags: ["Go", "MCP"],
    date: "2026",
    order: 1,
  },
  {
    title: "phish.directory",
    description:
      "A community-driven anti-phishing tool that helps catch, prevent and catalog phishing links. I'm the lead maintainer.",
    link: "https://phish.directory",
    github: "phishdirectory/core",
    tags: ["Ruby", "Ruby on Rails"],
    date: "2026",
    order: 2,
  },
  {
    title: "Weave",
    description: "The central identity provider for Patchwork Labs.",
    link: "https://weave.patchworklabs.org",
    github: "patchworklabsorg/weave",
    tags: ["Ruby", "Ruby on Rails"],
    date: "2026",
    order: 3,
  },
  {
    title: "Find the Link",
    description:
      'An agent skill that finds the link behind a "comment LINK and I\'ll DM you" post, without the comment.',
    github: "jaspermayone/find-the-link",
    tags: ["Agent skill"],
    date: "2026",
    order: 4,
  },
  {
    title: "Construction Tape",
    description:
      "Browser extension that marks each environment and account with hazard-tape page borders, a banner and a tab favicon.",
    github: "jaspermayone/construction-tape",
    tags: ["Browser extension"],
    date: "2026",
    order: 5,
  },
  {
    title: "Asset Scanner",
    description:
      "Use your phone as a barcode scanner for your laptop. Two-field asset inventory, no dependencies, no app.",
    github: "jaspermayone/asset-scanner",
    tags: ["HTML"],
    date: "2026",
    order: 6,
  },
  {
    title: "LeopardPlan",
    description:
      "Course schedule planner for Wentworth, built on the public WIT Coding Club catalog API.",
    link: "https://pathfinders-eight.vercel.app",
    github: "jaspermayone/pathfinders-leopardplan",
    tags: ["TypeScript"],
    date: "2026",
    order: 7,
  },
  {
    title: "Personal Website",
    description: "My personal website showcasing my projects and skills.",
    link: "https://jaspermayone.com",
    github: "jaspermayone/website",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    date: "2025",
    image: "/images/projects/website.webp",
    order: 8,
  },
  {
    title: "Strings",
    description:
      "Simple strings server for the Wentworth Coding Club and personal use.",
    github: "jaspermayone/strings",
    tags: ["TypeScript"],
    date: "2026",
    order: 9,
  },
  {
    title: "ZipMerge",
    description:
      "Simple app to help make it through COMP1050 with a professor who won't use version control.",
    github: "jaspermayone/ZipMerge",
    tags: ["Swift"],
    date: "2026",
    order: 10,
  },
  {
    title: "Boxcar",
    description: "My opinionated Ruby on Rails template.",
    github: "jaspermayone/boxcar",
    tags: ["Ruby", "Ruby on Rails"],
    date: "2025",
    order: 11,
  },
  {
    title: "Slack Profile CLI",
    description:
      "Command-line tool for updating Slack user profiles programmatically. Published to npm and RubyGems with Homebrew support.",
    link: "https://www.npmjs.com/package/@jaspermayone/slack-profile-cli",
    github: "jaspermayone/slack-profile-cli",
    tags: ["Node.js", "Ruby", "CLI", "Slack API"],
    date: "2025",
    order: 12,
  },
  {
    title: "LaTex Generated CV/Resume",
    description: "My personal cv/resume built with LaTex.",
    link: "https://jasper.cv",
    github: "jaspermayone/cv",
    tags: ["LaTex", "Github Actions"],
    date: "2025",
    image: "https://jasper.cv/jaspermayone-cv.jpeg",
    order: 13,
  },
  {
    title: "Calendar Backend",
    description:
      "Backend service that fetches Wentworth University courses and helps students add them to Google Calendar.",
    github: "WITCodingClub/calendar-backend",
    tags: ["Ruby", "Ruby on Rails"],
    date: "2025",
    order: 14,
  },
  {
    title: "Obsidian AI Tagger",
    description:
      "An Obsidian plugin that uses AI to automatically tag your notes based on their content.",
    github: "jaspermayone/obsidian-ai-tagger",
    tags: ["TypeScript", "Obsidian", "AI"],
    date: "2025",
    order: 15,
  },
  {
    title: "Receipt Printer Business Card",
    description:
      "A creative business card that prints on thermal receipt paper.",
    github: "jaspermayone/receipt-printer-biz-card",
    tags: ["HTML"],
    date: "2025",
    order: 16,
  },
  {
    title: "MLH Discord Integration",
    description:
      "Discord bot that integrates with MyMLH identity platform for tighter linking of roles and user experience enhancement.",
    tags: ["Discord", "Ruby", "Ruby on Rails"],
    date: "2025",
    image: "/images/projects/mlh-discord.webp",
    order: 17,
  },
  {
    title: "WIP - Metro",
    description:
      "Work in progress... An interactive map of Boston's transit system.",
    github: "jaspermayone/metro",
    link: "https://metro.jaspermayone.com",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    date: "2024",
    image: "/images/projects/metro.webp",
    order: 18,
  },
  {
    title: "Hack Club - Arcadius",
    description:
      "A freindly dino (slack bot) that managed the onboarding flow for Hack Club's 2024 summer event Arcade. (https://arcade.hackclub.com)",
    github: "hackclub/arcadius",
    order: 19,
  },
];

export const concertsByYear: YearGroup[] = [
  {
    year: 2026,
    concerts: [
      {
        headliner: "Lake Street Dive",
        openers: ["Couch"],
        venue: "Shelburne Museum, Shelburne, VT",
        date: "2026-08-11",
        image: "/images/concerts/lake-street-dive-2026.webp",
      },
      {
        headliner: "The Neighbourhood",
        setlist:
          "https://www.setlist.fm/setlist/the-neighbourhood/2026/td-garden-boston-ma-234f944b.html",
        tour: "The World Tour",
        venue: "TD Garden, Boston, MA",
        date: "2026-04-08",
        image: "/images/concerts/the-neighbourhood-2026.webp",
      },
    ],
  },
  {
    /* Lake Street Dive
     */
    year: 2025,
    concerts: [
      {
        headliner: "Lake Street Dive",
        setlist:
          "https://www.setlist.fm/setlist/lake-street-dive/2025/thompsons-point-portland-me-7b5aaaa0.html",
        openers: ["Sammy Rae & the Friends"],
        venue: "Thompson Point, Portland, ME",
        date: "2025-08-17",
        image: "/images/concerts/lake-street-dive-2025.webp",
        favorite: true,
      },
      {
        headliner: "AJR",
        setlist:
          "https://www.setlist.fm/setlist/ajr/2025/xfinity-center-mansfield-ma-1358f995.html",
        tour: "Somewhere in the Sky Tour",
        openers: ["Madilyn Mei", "Cavetown", "Valley"],
        venue: "Xfinity Center, Mansfield, MA",
        date: "2025-08-09",
        image: "/images/concerts/ajr-2025.webp",
      },
    ],
  },
  {
    year: 2024,
    concerts: [
      {
        headliner: "Sammy Rae & the Friends",
        setlist:
          "https://www.setlist.fm/setlist/sammy-rae-and-the-friends/2024/flynn-center-for-the-performing-arts-burlington-vt-73534a95.html",
        tour: "Something for Everybody Tour",
        venue: "Flynn Theater for the Performing Arts, Burlington, VT",
        date: "2024-11-01",
        image: "/images/concerts/sammy-rae-2024.webp",
        favorite: false,
      },
      {
        headliner: "Lake Street Dive",
        tour: "Good Together Tour",
        venue: "Shelburne Museum, Shelburne, VT",
        setlist:
          "https://www.setlist.fm/setlist/lake-street-dive/2024/the-green-at-shelburne-museum-shelburne-vt-6353c6cb.html",
        date: "2024-09-19",
        image: "/images/concerts/lake-street-dive-2024.webp",
      },
      {
        headliner: "AJR",
        tour: "The Maybe Man Tour",
        setlist:
          "https://www.setlist.fm/setlist/ajr/2024/td-garden-boston-ma-23ab80cf.html",
        openers: ["mxmtoon", "almost monday"],
        venue: "TD Garden, Boston, MA",
        date: "2024-08-03",
        image: "/images/concerts/ajr-2024.webp",
        favorite: true,
      },
    ],
  },
  {
    year: 2023,
    concerts: [
      {
        headliner: "Sammy Rae & the Friends",
        setlist:
          "https://www.setlist.fm/setlist/sammy-rae-and-the-friends/2023/higher-ground-music-hall-south-burlington-vt-53a3bfcd.html",
        tour: "Camp Tour",
        venue: "Higher Ground, Burlington, VT",
        date: "2023-09-18",
        image: "/images/concerts/sammy-rae-2023.webp",
        favorite: false,
      },
    ],
  },
];

export const conferences: Conference[] = [
  {
    name: "Actuate 26",
    organizer: "Foxglove",
    location: "Fort Mason Center, San Francisco, CA",
    date: "2026-08-18",
    image: "/images/events/actuate-26.webp",
    endDate: "2026-08-19",
    role: "attended",
    url: "https://foxglove.dev/actuate",
  },
  {
    name: "See Change Sessions",
    organizer: "See Change Sessions",
    location: "Burlington, VT",
    date: "2024-09-17",
    image: "/images/events/see-change-sessions-2024.webp",
    endDate: "2024-09-19",
    role: "worked",
    note: "Crew",
    url: "https://www.seechangesessions.com",
  },
  {
    name: "See Change Sessions",
    organizer: "See Change Sessions",
    location: "Burlington, VT",
    date: "2023-09-12",
    image: "/images/events/see-change-sessions-2023.webp",
    endDate: "2023-09-14",
    role: "worked",
    note: "Event Registration Coordinator & Bookshop Manager",
    url: "https://www.seechangesessions.com",
  },
];

export const hackathons: Hackathon[] = [
  // TODO: HackWIT — confirm final event date & add once it happens
  // {
  //   name: "HackWIT",
  //   host: "Wentworth Institute of Technology",
  //   location: "Boston, MA",
  //   date: "2026-03",
  //   role: "organized",
  //   note: "Founder & Event Director",
  // },
  {
    name: "SteelHacks XII",
    host: "University of Pittsburgh",
    location: "Pittsburgh, PA",
    date: "2025-09-20",
    image: "/images/events/steelhacks-xii.webp",
    endDate: "2025-09-21",
    role: "worked",
    note: "MLH Coach",
    url: "https://steelhacks.org",
  },
  {
    name: "Apocalypse",
    host: "Hack Club",
    location: "Shopify, Toronto, ON",
    date: "2024-05-17",
    image: "/images/events/apocalypse.webp",
    endDate: "2024-05-19",
    role: "attended",
    note: "Attendee & Hack Club staff",
    url: "https://apocalypse.hackclub.com",
  },
  {
    name: "The Summit",
    host: "Hack Club",
    location: "San Francisco, CA",
    date: "2024-02-09",
    image: "/images/events/the-summit.webp",
    endDate: "2024-02-11",
    role: "organized",
    note: "Logistics Lead",
    url: "https://summit.hackclub.com",
  },
  {
    name: "Harvest",
    host: "Hack Club",
    location: "Karma Bird House, Burlington, VT",
    date: "2023-10-28",
    image: "/images/events/harvest.webp",
    role: "attended",
    note: "My first hackathon!",
    url: "https://harvest.hackclub.com",
    favorite: true,
  },
];

export const appearances: Appearance[] = [
  {
    title: "Wentworth Launches eSports Program, Names Josh Guptill First Coach",
    date: "2026-11-24",
    platform: "Wentworth Institute of Technology",
    url: "https://wit.edu/news/wentworth-launches-esports-program-names-josh-guptill-first-coach",
    type: "article",
    description:
      "Credited with helping set up the new eSports facility for Wentworth's first competitive eSports program.",
  },
  {
    title: "Building Communities around Tech",
    date: "2025-07-07",
    platform: "MLH Global Hack Week: Season Launch",
    url: "https://events.mlh.com/events/12721",
    type: "talk",
    role: "speaker",
    description:
      "A session on building thriving tech communities, drawing on experience leading global programs at Hack Club and Major League Hacking.",
  },
  {
    title: "Staff Writer",
    date: "2022-01-01",
    platform: "Harwood Union High School Newspaper",
    url: "https://huhsnewspaper.com/staff_name/jasper-mayone/",
    type: "profile",
    role: "staff writer",
  },
  {
    title: "Staff Member",
    date: "2021-01-01",
    platform: "Mad River Mentoring",
    url: "https://www.madrivermentoring.com/staff",
    type: "organization",
    role: "staff",
  },
  {
    title: "Oliver! The Musical",
    date: "2019-03-01",
    platform: "Valley Players",
    url: "https://www.valleyplayers.com/oliver-2019",
    type: "theater",
    role: "performer",
  },
  {
    title: "The Art of A-Frame Building",
    date: "2019-03-01",
    platform: "Seven Days",
    url: "https://www.sevendaysvt.com/guides/the-art-of-a-frame-building-35270341",
    type: "article",
  },
  {
    title: "The Mousetrap",
    date: "2019-01-01",
    platform: "Our Herald",
    url: "https://www.ourherald.com/articles/the-valley-players-will-present-the-mousetrap-in-waitsfield/",
    type: "article",
    description: "Valley Players production announcement",
  },
  {
    title: "Willy Wonka: A World of Pure Imagination",
    date: "2018-01-01",
    platform: "The Valley Reporter",
    url: "https://www.valleyreporter.com/index.php/news/artsent/18053-willy-wonka-a-world-of-pure-imagination",
    type: "theater",
    role: "performer",
  },
  {
    title: "New York Times Archive",
    date: "2009-03-01",
    platform: "New York Times",
    url: "https://archive.nytimes.com/query.nytimes.com/gst/fullpage-9F06E4DE153AF936A35750C0A96F9C8B63.html",
    type: "article",
  },
];

export const friends: Friend[] = [
  {
    name: "Kieran Klukas",
    image: "/images/friends/kieran_klukas.png",
    link: "https://dunkirk.sh/",
  },
  {
    name: "Ryan Di Lorenzo",
    image: "/images/friends/ryan_di_lorenzo.png",
    link: "https://github.com/LimesKey",
  },
  {
    name: "Samantha Miel",
    image: "/images/friends/samantha_miel.png",
    link: "https://www.instagram.com/cirque_du_samantha/",
  },
  {
    name: "Théo Reid",
    image: "/images/friends/theo_reid.png",
    link: "https://www.instagram.com/theointheair/",
  },
  {
    name: "Maclean Dunkin",
    image: "/images/friends/maclean_dunkin.png",
    link: "https://www.morizuru.co/",
  },
  {
    name: "Dominic Petrarca",
    image: "/images/friends/dominic_petrarca.png",
    link: "https://dominicpetrarca.com/",
  },
  {
    name: "Logan Lambert",
    image: "/images/friends/logan_lambert.png",
    link: "https://cattn.dev/",
  },
  {
    name: "Karl Wünsche",
  },
  {
    name: "Clarissa Lambert",
  },
  {
    name: "Tristan Gottshall",
  },
  {
    name: "Jenn Johnsey",
    image: "/images/friends/jenn_johnsey.png",
    link: "https://www.linkedin.com/in/jennjohnsey/",
  },
  {
    name: "Zoya Hussain",
    link: "https://zoya.sh/",
  },
  {
    name: "Heidi Liou",
    link: "https://www.linkedin.com/in/heidiliou/",
  },
  {
    name: "CJ Kanne",
  },
];

export const podcasts: Podcast[] = [
  {
    name: "Mac Power Users",
    image: "/images/podcasts/mac-power-users.webp",
    description:
      "Learn about getting the most from your Apple technology with focused topics and workflow guests.",
    url: "https://www.relay.fm/mpu",
  },
  {
    name: "Hard Fork",
    image: "/images/podcasts/hard-fork.webp",
    description:
      "Each week, journalists Kevin Roose and Casey Newton explore the rapidly changing world of tech.",
    url: "https://www.nytimes.com/column/hard-fork",
  },
  {
    name: "Startups For the Rest of Us",
    image: "/images/podcasts/startups-for-the-rest-of-us.webp",
    description:
      "Following founders as they start, acquire, and grow SaaS companies through success and failure.",
    url: "https://www.startupsfortherestofus.com/",
  },
  {
    name: "Accidental Tech Podcast",
    image: "/images/podcasts/accidental-tech-podcast.webp",
    description:
      "Three nerds discussing tech, Apple, programming, and loosely related matters.",
    url: "https://atp.fm/",
  },
  {
    name: "Automators",
    image: "/images/podcasts/automators.webp",
    url: "https://www.relay.fm/automators",
    description:
      "Automation makes your life easier and everyone can do it. Hosted by David Sparks and Rosemary Orchard.",
  },
];

export const tools: Tool[] = [
  { emoji: "📨", name: "Mail Client", result: "Apple Mail" },
  { emoji: "📮", name: "Mail Server", result: "Google Workspace, iCloud" },
  { emoji: "📝", name: "Notes", result: "Notes.app, Obsidian" },
  { emoji: "✅", name: "To-Do", result: "OmniFocus" },
  { emoji: "📅", name: "Calendar", result: "Google Calendar" },
  { emoji: "📁", name: "Storage", result: "Google Drive" },
  { emoji: "🙍🏻", name: "Contacts", result: "Contacts.app" },
  { emoji: "🌐", name: "Browser", result: "Dia, Chrome" },
  { emoji: "💬", name: "Chat", result: "Discord, Slack" },
  { emoji: "📑", name: "Read Later", result: "Linkace" },
  { emoji: "📷", name: "Photos", result: "iOS Camera, Immich" },
  { emoji: "🎵", name: "Music", result: "Apple Music" },
  { emoji: "🎤", name: "Podcasts", result: "Apple Podcasts" },
  { emoji: "🔐", name: "Passwords", result: "Vaultwarden" },
  { emoji: "📊", name: "Presentations", result: "Figma Slides" },
  { emoji: "🍴", name: "Food Planning", result: "Mealie" },
];

export const hardware: HardwareItem[] = [
  // Computers
  {
    name: "Remus",
    device: "14-inch MacBook Pro",
    details: "Space Black",
    category: "computer",
  },
  {
    name: "Albus",
    device: "MacBook Pro 13-inch",
    category: "computer",
  },
  {
    name: "Dippet",
    device: "Mac mini",
    category: "computer",
  },
  // Mobile
  {
    name: "Minerva",
    device: "iPhone 15 Pro",
    category: "mobile",
  },
  {
    name: "Jasper's iPad",
    device: "11-inch iPad Air",
    details: "Wi-Fi 128GB - Blue",
    category: "mobile",
  },
  // Wearables
  {
    name: "Moody",
    device: "Apple Watch Series 6",
    category: "wearable",
  },
  {
    name: "",
    device: "AirPods Pro 3",
    category: "wearable",
  },
  // Accessories
  {
    name: "",
    device: "Apple Pencil Pro",
    category: "accessory",
  },
  // Smart Home
  {
    name: "Bedroom",
    device: "HomePod mini",
    category: "smart-home",
  },
  {
    name: "Jasper's Bedroom",
    device: "HomePod mini",
    category: "smart-home",
  },
  {
    name: "",
    device: "Philips Hue Bridge",
    details: "Dorm smart home setup",
    category: "smart-home",
  },
  {
    name: "",
    device: "Philips Hue Smart Plugs",
    details: "Dorm smart home setup",
    category: "smart-home",
  },
  {
    name: "",
    device: "Aqara Home Hub M2",
    details: "Home smart home setup",
    category: "smart-home",
  },
  {
    name: "",
    device: "Aqara Smart Switches",
    details: "Home smart home setup",
    category: "smart-home",
  },
  // 3D Printer
  {
    name: "",
    device: "Bambu Lab P1S",
    details: "with AMS v1",
    category: "3d-printer",
  },
  // Networking
  {
    name: "",
    device: "Ubiquiti UniFi UX7",
    details: "Home router",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi UCG Ultra",
    details: "Dorm router",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi USW Lite 8 PoE",
    details: "Dorm",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi U7 Pro Max",
    details: "Access point - Dorm",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi US-48-500W",
    details: "48-port PoE switch - Home",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi USW Flex Mini",
    details: "Home",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi AC Lite",
    details: "Access point - Home",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi AC Mesh",
    details: "Access point - Home",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi AC Pro",
    details: "Access points (x2) - Home",
    category: "networking",
  },
  {
    name: "",
    device: "Ubiquiti UniFi UDB",
    details: "Home",
    category: "networking",
  },
];

// Open Source page data
export const maintainedProjects: MaintainedProject[] = [
  {
    name: "Personal Website",
    description:
      "This website - built with Next.js, TypeScript, and Tailwind CSS",
    repo: "jaspermayone/website",
    featured: true,
  },
  {
    name: "CV/Resume",
    description: "LaTeX-generated CV with GitHub Actions automation",
    repo: "jaspermayone/cv",
  },
  {
    name: "Slack Profile CLI",
    description:
      "CLI tool for updating Slack user profiles programmatically. Published to npm and RubyGems.",
    repo: "jaspermayone/slack-profile-cli",
  },
  {
    name: "Receipt Printer Business Card",
    description: "Creative business card that prints on thermal receipt paper",
    repo: "jaspermayone/receipt-printer-biz-card",
  },
  {
    name: "Metro Boston",
    description: "Interactive map of Boston's transit system",
    repo: "jaspermayone/metro",
  },
  {
    name: "Obsidian AI Tagger",
    description:
      "Obsidian plugin that uses AI to automatically tag notes based on content",
    repo: "jaspermayone/obsidian-ai-tagger",
  },
];

export const contributions: OpenSourceContribution[] = [
  {
    project: "Hack Club Arcadius",
    repo: "hackclub/arcadius",
    description:
      "Slack bot that managed onboarding for Hack Club's 2024 Arcade summer event",
    contributionType: "code",
  },
];

export const hostedServices: HostedService[] = [
  {
    name: "Metro Boston",
    description: "Interactive map of Boston's transit system",
    url: "https://metro.jaspermayone.com",
    repo: "jaspermayone/metro",
    status: "alpha",
  },
];

// Slash pages - top-level URL pages that may be of interest
// Inspired by https://slashpages.net/
// Blog posts. Each post also needs its body at src/app/blog/<slug>/content.tsx,
// a page at src/app/blog/<slug>/page.tsx and an entry in src/lib/blog-content.ts.
export const posts: BlogPost[] = [
  {
    slug: "git-patches",
    title: "My first patches in Git",
    description:
      "Six versions, three patches, and none of them do what I set out to do. What sending patches to the Git mailing list is like.",
    date: "2026-12-25",
    tags: ["git", "open source"],
  },
  {
    slug: "find-the-link",
    title: "I got tired of commenting LINK",
    description:
      'A small agent skill that finds the thing behind a "comment LINK and I\'ll DM you" post, without the comment.',
    date: "2026-11-29",
    tags: ["skills", "claude", "tools"],
  },
  {
    slug: "phial",
    title: "My agents kept forgetting things, so I built phial",
    description:
      "A memory server for my coding and chat agents, with one record for each fact, nothing deleted, and a review queue that I decide.",
    date: "2026-12-12",
    tags: ["phial", "memory", "mcp", "agents"],
  },
];

export const slashPages: SlashPage[] = [
  {
    slug: "portfolio",
    name: "Portfolio",
    description: "Projects and work",
  },
  {
    slug: "cv",
    name: "CV",
    description: "My resume",
  },
  {
    slug: "photos",
    name: "Photos",
    description: "A gallery of photos I've taken",
  },
  {
    slug: "blog",
    name: "Blog",
    description: "Short posts about things I build",
  },
  {
    slug: "elsewhere",
    name: "Elsewhere",
    description: "Find me on other platforms",
  },
  {
    slug: "friends",
    name: "Friends",
    description:
      "Some of the super cool people I have the privilege to call friends",
  },
  {
    slug: "podroll",
    name: "Podroll",
    description: "Podcasts I listen to and recommend",
  },
  {
    slug: "concerts",
    name: "Concerts",
    description: "Live shows I've attended",
  },
  {
    slug: "events",
    name: "Events",
    description:
      "Conferences and hackathons I've attended, worked, and organized",
  },
  {
    slug: "open-source",
    name: "Open Source",
    description: "My open source projects and contributions",
  },
  {
    slug: "green",
    name: "Green",
    description: "How I try to live sustainably",
  },
  {
    slug: "contact",
    name: "Contact",
    description: "Ways to reach me",
  },
  {
    slug: "card",
    name: "Card",
    description: "My contact card, as a deck of ten tarot cards",
  },
  {
    slug: "verify",
    name: "Verify",
    description: "Verify my identity, with my GPG and SSH public keys",
  },
  {
    slug: "panera",
    name: "Panera",
    description: "My go-to Panera Bread order",
  },
  {
    slug: "to",
    name: "Links",
    description: "Short redirect links to various profiles",
  },
  {
    slug: "slashes",
    name: "Slashes",
    description: "This page - a directory of all slash pages",
  },
  {
    slug: "support-me",
    name: "Support Me",
    description: "Ways to support my work",
  },
];

// The contact card deck on /card. The art has no text: the page sets the
// numeral, the name and "Jasper Mayone" over it.
export const tarotCards: TarotCard[] = [
  {
    numeral: "I",
    name: "The Night Sky",
    image: "the-night-sky",
    alt: "A camera on a tripod under a great star",
  },
  {
    numeral: "II",
    name: "The Aerialist",
    image: "the-aerialist",
    alt: "An aerialist upside down in silks, with a halo",
  },
  {
    numeral: "III",
    name: "The Couch",
    image: "the-couch",
    alt: "A couch on wheels under a starry canopy, with two cats",
  },
  {
    numeral: "IV",
    name: "The Homelab",
    image: "the-homelab",
    alt: "Lightning strikes a server rack",
  },
  {
    numeral: "V",
    name: "The Phish",
    image: "the-phish",
    alt: "A hook hangs from the moon with a suspicious letter",
  },
  {
    numeral: "VI",
    name: "The Patch",
    image: "the-patch",
    alt: "An angel sounds a trumpet and patches rise",
  },
  {
    numeral: "VII",
    name: "The Stagehand",
    image: "the-stagehand",
    alt: "A stage magician in a headset behind a table",
  },
  {
    numeral: "VIII",
    name: "The Hackathon",
    image: "the-hackathon",
    alt: "The sun rises over a city and an open laptop",
  },
  {
    numeral: "IX",
    name: "The Green Line",
    image: "the-green-line",
    alt: "A trolley rides the top of a great wheel",
  },
  {
    numeral: "X",
    name: "The Quilt",
    image: "the-quilt",
    alt: "A quilt block inside a wreath",
  },
];
