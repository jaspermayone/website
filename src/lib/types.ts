export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  date: string;
  link: string;
}

export interface PageItem {
  text: string;
  slug: string;
  showInNav: boolean;
  order: number;
  group?: "pages" | "work" | "identity";
}

export interface RedirectItem {
  slug: string;
  destination: string;
  linkrelme: boolean;
  slashToLink: boolean;
  social: boolean;
  socialNote?: string;
  username?: string;
  displayName?: string; // Override for platform name display (e.g., "Twitter/X" instead of "x")
  atproto?: boolean; // For ATProto/Bluesky IndieAuth support
}

export enum domainType {
  personal,
  project,
  work,
  business,
  other,
}

export type Domain = {
  name: string;
  type: domainType;
  icon?: React.ReactNode;
};

export interface ProjectItem {
  title: string;
  description: string;
  link?: string;
  github?: string;
  tags?: string[];
  date?: string;
  image?: string;
  order?: number;
}

export interface Concert {
  image?: string; // 4:3 photo in /public/images
  headliner: string;
  openers?: string[];
  setlist?: string;
  tour?: string;
  venue?: string;
  date?: string;
  favorite?: boolean;
}

export interface YearGroup {
  year: number;
  concerts: Concert[];
}

export interface Conference {
  image?: string; // 4:3 photo in /public/images
  name: string;
  role?: "attended" | "worked" | "organized";
  note?: string; // e.g., "Crew", "Expo Pass"
  organizer?: string;
  location?: string;
  date?: string; // start date, YYYY-MM-DD (or YYYY-MM if unknown)
  endDate?: string;
  url?: string;
  favorite?: boolean;
}

export interface Hackathon {
  image?: string; // 4:3 photo in /public/images
  name: string;
  role?: "attended" | "worked" | "organized";
  note?: string; // e.g., "MLH Coach", "Founder & Event Director"
  host?: string; // university or organization
  location?: string;
  date?: string; // start date, YYYY-MM-DD (or YYYY-MM if unknown)
  endDate?: string;
  url?: string;
  favorite?: boolean;
}

export interface Appearance {
  title: string;
  date: string;
  platform: string;
  url: string;
  type?: string;
  role?: string;
  description?: string;
}

export interface Podcast {
  name: string;
  image?: string; // square cover art in /public/images/podcasts
  description: string;
  url: string;
}

export interface Friend {
  name: string;
  image?: string;
  link?: string;
}

export interface Tool {
  emoji: string;
  name: string;
  result: string;
}

// Open Source page types
export interface MaintainedProject {
  name: string;
  description: string;
  repo: string; // e.g., "jaspermayone/website"
  language?: string; // Fallback if API fails
  tags?: string[];
  featured?: boolean;
  archived?: boolean;
}

export interface OpenSourceContribution {
  project: string; // Display name (e.g., "Next.js")
  repo: string; // e.g., "vercel/next.js"
  description?: string;
  contributionType: "code" | "docs" | "issue" | "review" | "other";
  prNumbers?: number[];
  date?: string;
}

export interface HostedService {
  name: string;
  description: string;
  url: string;
  repo?: string;
  status?: "active" | "beta" | "deprecated" | "alpha";
}

export interface RepoStats {
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  lastUpdated: string;
  archived: boolean;
  license: string | null;
  error?: boolean;
}

export interface BlogPost {
  slug: string; // route is /blog/<slug>
  title: string;
  description: string;
  date: string; // YYYY-MM-DD; a later date schedules the post (see blog.ts)
  tags?: string[];
  draft?: boolean; // a draft has a page but is not in the index or the feed
  social?: string; // the text for Bluesky, X and Threads; default: title + description
}

// Props of a post body component (src/app/blog/<slug>/content.tsx).
export interface PostContentProps {
  feed?: boolean; // render plain HTML for the blog feeds
}

export interface SlashPage {
  slug: string;
  name: string;
  description: string;
}

export interface TarotCard {
  numeral: string;
  name: string;
  // The file name of the art in /public/images/card, without ".svg".
  image: string;
  alt: string;
}

export interface PhotoExif {
  camera?: string;
  focalLength?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
  date?: string;
}

export interface HardwareItem {
  name: string;
  device: string;
  details?: string;
  category:
    | "computer"
    | "mobile"
    | "wearable"
    | "accessory"
    | "smart-home"
    | "3d-printer"
    | "networking";
}

export interface HomeArea {
  name: string;
  /** Two-letter US state code. */
  region: string;
  lat: number;
  lng: number;
  /** The area is a circle, or a box (west, south, east, north). */
  radiusKm?: number;
  bounds?: [number, number, number, number];
  /** Upper-case states inside the box that are not home. */
  neighbors?: string[];
}

/** The stored location. It never holds exact coordinates. */
export interface LiveLocation {
  /** "Pittsburgh, PA", "Paris, France", or the name of a home area. */
  place: string;
  /** Two-letter US state code. Empty outside the US. */
  region: string;
  home: boolean;
  lat: number;
  lng: number;
  updatedAt: number;
  /** Phone battery in percent, and when the phone sent it. */
  battery?: { level: number; at: number };
  /** The last value sent to the GitHub profile. */
  githubLocation?: string;
}

export interface NowPlaying {
  track: string;
  artist: string;
  url: string;
  playing: boolean;
  /** When the last song ended. Not set for a song that plays or is paused. */
  playedAt?: number;
  /** The album cover. */
  image?: string;
}

export interface NowPlayingResponse {
  current: NowPlaying | null;
  /** The most played artist of about the last four weeks. */
  topArtist: { name: string; url: string } | null;
}
