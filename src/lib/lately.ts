import { blogTimeZone, blogToday } from "@/lib/blog";
import {
  appearances,
  concertsByYear,
  conferences,
  hackathons,
  projects,
  siteUrl,
} from "@/lib/defs";
import { photos, type Photo } from "@/lib/photos";
import type { ProjectItem } from "@/lib/types";

// One row of the "Also lately" list on the home page.
export interface LatelyItem {
  kind: string; // "Press", "Talk", "Event", "Concert" or "Project"
  date: string; // YYYY-MM-DD, YYYY-MM or YYYY
  title: string;
  detail?: string;
  href: string;
  external: boolean;
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "2026-11-24" is "Nov 24, 2026", "2026-11" is "Nov 2026", "2026" stays.
export function formatLooseDate(date: string): string {
  const [year, month, day] = date.split("-");
  if (!month) return year;
  const name = months[Number(month) - 1];
  return day ? `${name} ${Number(day)}, ${year}` : `${name} ${year}`;
}

// A date that is today or earlier. A partial date ("2026") compares by its
// prefix, so the current year counts as past.
function isPast(date: string, today: string): boolean {
  return date <= today.slice(0, date.length);
}

// The newest entry of a list, by its date string. A full date sorts after a
// partial date of the same year, so "2026-04-08" is newer than "2026".
function newest<T>(items: T[], date: (item: T) => string | undefined) {
  return items
    .filter((item) => date(item))
    .toSorted((a, b) => date(b)!.localeCompare(date(a)!))[0];
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// A day or a span of days without the year, for a list that has the year as
// its heading: "Aug 18", "Sep 17 – 19", "Feb 28 – Mar 2", "Aug".
export function formatDays(start: string, end?: string): string {
  const [, month, day] = start.split("-");
  if (!month) return "";
  const first = day
    ? `${months[Number(month) - 1]} ${Number(day)}`
    : months[Number(month) - 1];
  if (!end || end === start || !day) return first;
  const [, endMonth, endDay] = end.split("-");
  if (!endDay) return first;
  return endMonth === month
    ? `${first} – ${Number(endDay)}`
    : `${first} – ${months[Number(endMonth) - 1]} ${Number(endDay)}`;
}

export function projectHref(project: ProjectItem): string | undefined {
  return (
    project.link ??
    (project.github ? `https://github.com/${project.github}` : undefined)
  );
}

// The newest entry of each kind of thing in defs.ts, newest first. One entry
// per kind keeps the list mixed: without that rule the concerts fill it.
export function latelyItems(today: string = blogToday()): LatelyItem[] {
  const items: LatelyItem[] = [];

  const appearance = newest(
    appearances.filter((item) => isPast(item.date, today)),
    (item) => item.date
  );
  if (appearance) {
    items.push({
      kind:
        !appearance.type || appearance.type === "article"
          ? "Press"
          : capitalize(appearance.type),
      date: appearance.date,
      title: appearance.title,
      detail: appearance.platform,
      href: appearance.url,
      external: true,
    });
  }

  const event = newest(
    [
      ...conferences.map((item) => ({ ...item, place: item.location })),
      ...hackathons.map((item) => ({ ...item, place: item.location })),
    ].filter((item) => item.date && isPast(item.date, today)),
    (item) => item.date
  );
  if (event) {
    items.push({
      kind: "Event",
      date: event.date!,
      title: event.name,
      detail: event.place,
      href: "/events",
      external: false,
    });
  }

  const concert = newest(
    concertsByYear
      .flatMap((group) => group.concerts)
      .filter((item) => item.date && isPast(item.date, today)),
    (item) => item.date
  );
  if (concert) {
    items.push({
      kind: "Concert",
      date: concert.date!,
      title: concert.openers?.length
        ? `${concert.headliner} with ${concert.openers.join(" and ")}`
        : concert.headliner,
      detail: concert.venue,
      href: "/concerts",
      external: false,
    });
  }

  // Projects have a year only. Of the projects of the newest year, the
  // first by `order` wins.
  const project = projects
    .filter((item) => item.date && projectHref(item))
    .toSorted(
      (a, b) =>
        b.date!.localeCompare(a.date!) || (a.order ?? 99) - (b.order ?? 99)
    )[0];
  if (project) {
    items.push({
      kind: "Project",
      date: project.date!,
      title: project.title,
      detail: project.description,
      href: projectHref(project)!,
      external: true,
    });
  }

  return items.toSorted((a, b) => b.date.localeCompare(a.date));
}

// Projects for the home page: the first by `order`, without this site.
export function featuredProjects(count: number): ProjectItem[] {
  return projects
    .filter((item) => projectHref(item) && item.link !== siteUrl)
    .toSorted((a, b) => (a.order ?? 99) - (b.order ?? 99))
    .slice(0, count);
}

// Today in words, in the site's time zone: "Thursday, December 24, 2026".
export function todayInWords(now: Date = new Date()): string {
  return now.toLocaleDateString("en-US", {
    timeZone: blogTimeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Landscape photos in a random order, so the home page row has one height
// and each visit shows other photos.
export function randomPhotos(count: number): Photo[] {
  const pool = photos.filter((photo) => photo.image.width > photo.image.height);
  for (let index = pool.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[other]] = [pool[other], pool[index]];
  }
  return pool.slice(0, count);
}
