import ConfettiGate from "@/components/ConfettiGate";
import ExternalLink from "@/components/ExternalLink";
import FOOTER from "@/components/FOOTER";
import Masthead from "@/components/Masthead";
import PhotoShield from "@/components/PhotoShield";
import { formatPostDate, publishedPosts } from "@/lib/blog";
import { pageHref, pages } from "@/lib/defs";
import {
  featuredProjects,
  formatLooseDate,
  latelyItems,
  projectHref,
  randomPhotos,
  todayInWords,
} from "@/lib/lately";
import { photos } from "@/lib/photos";
import JmLight from "@public/images/jmlite-min.webp";
import Image from "next/image";
import { Link } from "next-view-transitions";

// Each request renders the page: the dateline shows today, the photos are a
// new random set, and a scheduled post becomes the lead on its date.
export const dynamic = "force-dynamic";

const link =
  "text-[#177a4e] underline decoration-wavy decoration-1 underline-offset-4 transition-colors hover:text-[#0e5235] dark:text-[#6fd3a4] dark:hover:text-[#a5e6c8]";
// A title that is a link: the colour says so, without the wave.
const titleLink =
  "text-[#177a4e] transition-colors hover:text-[#0e5235] dark:text-[#6fd3a4] dark:hover:text-[#a5e6c8]";
const muted = "text-zinc-600 dark:text-zinc-400";
const rule = "border-zinc-300 dark:border-zinc-700";
const sectionTitle = "text-xl leading-tight tracking-[-0.02em]";
// A row of the page: the main column and the side column, which stack on a
// narrow screen.
const row =
  "grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-[minmax(0,1fr)_19rem]";
const side = `min-w-0 border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 ${rule}`;

// The pages that the top nav does not show, for the "More corners" line.
const corners = pages
  .filter((item) => !item.showInNav && !["blank", "photos"].includes(item.slug))
  .toSorted((a, b) => a.text.localeCompare(b.text));

function photoCaption(date?: string, camera?: string): string {
  return [date, camera].filter(Boolean).join(" · ");
}

export default function Home() {
  const [post] = publishedPosts();
  const lately = latelyItems();
  const homePhotos = randomPhotos(3);
  const projects = featuredProjects(3);

  return (
    <div className="home-fit mx-auto flex min-h-dvh w-full max-w-[74rem] flex-col gap-6 px-5 pt-5 font-[family-name:var(--font-balgin)] text-base leading-normal text-zinc-900 sm:px-8 dark:text-zinc-100">
      <ConfettiGate />
      <div className="flex flex-col gap-2">
        <Masthead />
        <p
          className={`flex flex-wrap justify-between gap-x-6 text-sm ${muted}`}
        >
          <span>Boston, Massachusetts</span>
          <span>{todayInWords()}</span>
        </p>
      </div>

      <main className="flex flex-1 flex-col">
        <section className={`${row} pb-7`}>
          <div className="flex min-w-0 flex-col gap-6">
            {post && (
              <article className="flex flex-col gap-3">
                <p className={`text-sm ${muted}`}>
                  Latest post · {formatPostDate(post)}
                </p>
                <h2 className="text-[clamp(2rem,7vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-balance lg:text-[3.25rem]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-[#177a4e] dark:hover:text-[#6fd3a4]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="max-w-[34em] text-lg leading-[1.45] text-zinc-700 dark:text-zinc-300">
                  {post.description}
                </p>
                <p>
                  <Link href={`/blog/${post.slug}`} className={link}>
                    Read the post
                  </Link>
                  {post.tags && (
                    <span className={muted}> · {post.tags.join(", ")}</span>
                  )}
                </p>
              </article>
            )}
            <div
              className={`flex flex-wrap items-center gap-x-5 gap-y-4 ${post ? `border-t pt-6 ${rule}` : ""}`}
            >
              <Image
                src={JmLight}
                alt="Jasper Mayone"
                width={88}
                height={88}
                priority
                placeholder="blur"
                className="aspect-square size-[5.5rem] shrink-0 rounded-[0.3rem] object-cover object-top"
                style={{ viewTransitionName: "profile-image" }}
              />
              <p className="flex-[1_1_20rem] text-zinc-700 dark:text-zinc-300">
                I&apos;m Jasper (he/they). I&apos;m a computer science student
                at{" "}
                <ExternalLink className={link} href="https://wit.edu">
                  Wentworth
                </ExternalLink>{" "}
                in Boston, and I grew up in rural Vermont. Outside of school I
                run{" "}
                <ExternalLink className={link} href="https://patchworklabs.org">
                  Patchwork Labs
                </ExternalLink>
                , a nonprofit I started to support the next generation of
                makers, and I&apos;m the lead maintainer of{" "}
                <ExternalLink className={link} href="https://phish.directory">
                  phish.directory
                </ExternalLink>
                . I also really like taking photos, and running away to join the
                circus.
              </p>
            </div>
          </div>

          {lately.length > 0 && (
            <aside className={side}>
              <h2 className="text-lg">Also lately</h2>
              <ul>
                {lately.map((item) => (
                  <li
                    key={`${item.kind}-${item.title}`}
                    className={`flex flex-col gap-0.5 border-b py-2.5 last:border-b-0 last:pb-0 ${rule}`}
                  >
                    <span className={`text-sm ${muted}`}>
                      {item.kind} · {formatLooseDate(item.date)}
                    </span>
                    {item.external ? (
                      <ExternalLink
                        href={item.href}
                        className={`leading-snug ${titleLink}`}
                      >
                        {item.title}
                      </ExternalLink>
                    ) : (
                      <Link
                        href={item.href}
                        className={`leading-snug ${titleLink}`}
                      >
                        {item.title}
                      </Link>
                    )}
                    {item.detail && (
                      <span className={`truncate text-sm ${muted}`}>
                        {item.detail}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </section>

        <section
          className={`${row} flex-1 border-t py-5 lg:grid-rows-[minmax(0,1fr)] ${rule}`}
        >
          <div className="flex min-h-0 min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className={sectionTitle}>Photos</h2>
              <Link href="/photos" className={`text-sm ${link}`}>
                All {photos.length} photos
              </Link>
            </div>
            <PhotoShield className="flex min-h-0 flex-1 flex-col">
              <ul className="grid min-h-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                {homePhotos.map((photo) => (
                  <li key={photo.image.src} className="min-h-0">
                    <figure className="flex h-full flex-col gap-1.5">
                      <div className="relative aspect-[3/2] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-28 lg:flex-1">
                        <Image
                          src={photo.image}
                          alt="A photo by Jasper Mayone"
                          fill
                          placeholder="blur"
                          sizes="(min-width: 640px) 25vw, 100vw"
                          draggable={false}
                          className="object-cover"
                        />
                      </div>
                      <figcaption className={`truncate text-xs ${muted}`}>
                        {photoCaption(photo.exif?.date, photo.exif?.camera)}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </PhotoShield>
          </div>

          <aside className={side}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className={sectionTitle}>Projects</h2>
              <Link href="/portfolio" className={`text-sm ${link}`}>
                The full portfolio
              </Link>
            </div>
            <ul className="flex flex-col gap-2.5 pt-3">
              {projects.map((project) => (
                <li key={project.title} className="flex min-w-0 flex-col">
                  <ExternalLink
                    href={projectHref(project)!}
                    className={`leading-snug ${titleLink}`}
                  >
                    {project.title}
                  </ExternalLink>
                  <span className={`truncate text-sm ${muted}`}>
                    {project.description}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section
          className={`flex flex-wrap items-baseline gap-x-10 gap-y-2 border-t pt-4 ${rule}`}
        >
          <h2 className={sectionTitle}>More corners</h2>
          <p className="flex-[1_1_26rem] text-[0.95rem] leading-[1.7]">
            {corners.map((item, index) => (
              <span key={item.slug}>
                <Link href={pageHref(item.slug)} className={link}>
                  {item.text}
                </Link>
                {index < corners.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </section>
      </main>
      <FOOTER />
    </div>
  );
}
