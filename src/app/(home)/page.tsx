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
  latestPhotos,
  projectHref,
} from "@/lib/lately";
import { photos } from "@/lib/photos";
import JmLight from "@public/images/jmlite-min.webp";
import Image from "next/image";
import { Link } from "next-view-transitions";

// The latest post and the "Also lately" list depend on the date, so the page
// is built again each hour, like the blog (see src/app/blog/layout.tsx).
export const revalidate = 3600;

const link =
  "text-[#177a4e] underline decoration-wavy decoration-1 underline-offset-4 transition-colors hover:text-[#0e5235] dark:text-[#6fd3a4] dark:hover:text-[#a5e6c8]";
// A title that is a link: the colour says so, without the wave.
const titleLink =
  "text-[#177a4e] transition-colors hover:text-[#0e5235] dark:text-[#6fd3a4] dark:hover:text-[#a5e6c8]";
const muted = "text-zinc-600 dark:text-zinc-400";
const rule = "border-zinc-300 dark:border-zinc-700";
const sectionTitle = "text-[1.75rem] leading-tight tracking-[-0.02em]";

// The pages that the top nav does not show, for the "More corners" line.
const corners = pages
  .filter((item) => !item.showInNav && item.slug !== "blank")
  .toSorted((a, b) => a.text.localeCompare(b.text));

function photoCaption(date?: string, camera?: string): string {
  return [date, camera].filter(Boolean).join(" · ");
}

export default function Home() {
  const [post] = publishedPosts();
  const lately = latelyItems();
  const recentPhotos = latestPhotos(3);
  const projects = featuredProjects(4);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1240px] flex-col gap-12 px-5 pt-7 font-[family-name:var(--font-balgin)] text-[17px] leading-normal text-zinc-900 sm:px-8 lg:px-16 dark:text-zinc-100">
      <ConfettiGate />
      <div className="flex flex-col gap-3">
        <Masthead />
        <p className={`flex justify-between gap-6 text-[15px] ${muted}`}>
          <span>Boston, Massachusetts</span>
          <span>
            <i>he/they</i>
          </span>
        </p>
      </div>

      <main className="flex flex-1 flex-col gap-14">
        <section className="flex flex-wrap gap-x-14 gap-y-10">
          <div className="flex min-w-0 flex-[999_1_32rem] flex-col gap-5">
            {post && (
              <article className="flex flex-col gap-5">
                <p className={`text-[15px] ${muted}`}>
                  Latest post · {formatPostDate(post)}
                </p>
                <h2 className="text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.02em] text-balance">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-[#177a4e] dark:hover:text-[#6fd3a4]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="max-w-[34em] text-[clamp(1.2rem,1.7vw,1.45rem)] leading-[1.45] text-zinc-700 dark:text-zinc-300">
                  {post.description}
                </p>
                <p className="text-lg">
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
              className={`mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 ${post ? `border-t pt-7 ${rule}` : ""}`}
            >
              <Image
                src={JmLight}
                alt="Jasper Mayone"
                width={104}
                height={104}
                priority
                placeholder="blur"
                className="aspect-square shrink-0 rounded-[5px] object-cover object-top"
                style={{ viewTransitionName: "profile-image" }}
              />
              <p className="max-w-[36em] flex-[1_1_20rem] text-lg text-zinc-700 dark:text-zinc-300">
                I&apos;m Jasper. I&apos;m a computer science student at{" "}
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
            <aside className={`min-w-0 flex-[1_1_19rem] border-t ${rule}`}>
              <h2 className="pt-3.5 pb-1.5 text-xl">Also lately</h2>
              <ul>
                {lately.map((item) => (
                  <li
                    key={`${item.kind}-${item.title}`}
                    className={`flex flex-col gap-0.5 border-b py-3.5 last:border-b-0 ${rule}`}
                  >
                    <span className={`text-sm ${muted}`}>
                      {item.kind} · {formatLooseDate(item.date)}
                    </span>
                    {item.external ? (
                      <ExternalLink
                        href={item.href}
                        className={`text-lg leading-snug ${titleLink}`}
                      >
                        {item.title}
                      </ExternalLink>
                    ) : (
                      <Link
                        href={item.href}
                        className={`text-lg leading-snug ${titleLink}`}
                      >
                        {item.title}
                      </Link>
                    )}
                    {item.detail && (
                      <span className={`text-[15px] ${muted}`}>
                        {item.detail}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </section>

        <section className={`flex flex-col gap-4 border-t pt-3.5 ${rule}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className={sectionTitle}>Photos</h2>
            <Link href="/photos" className={link}>
              All {photos.length} photos
            </Link>
          </div>
          <PhotoShield>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {recentPhotos.map((photo) => (
                <li key={photo.image.src}>
                  <figure className="flex flex-col gap-2">
                    <Image
                      src={photo.image}
                      alt="A photo by Jasper Mayone"
                      placeholder="blur"
                      sizes="(min-width: 640px) 33vw, 100vw"
                      draggable={false}
                      className="aspect-[3/2] w-full rounded-lg object-cover"
                    />
                    <figcaption className={`text-sm ${muted}`}>
                      {photoCaption(photo.exif?.date, photo.exif?.camera)}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </PhotoShield>
        </section>

        <section className={`flex flex-col gap-5 border-t pt-3.5 ${rule}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className={sectionTitle}>Projects</h2>
            <Link href="/portfolio" className={link}>
              The full portfolio
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <li key={project.title} className="flex flex-col gap-1.5">
                <ExternalLink
                  href={projectHref(project)!}
                  className={`text-2xl leading-tight tracking-[-0.02em] ${titleLink}`}
                >
                  {project.title}
                </ExternalLink>
                <span className="text-zinc-700 dark:text-zinc-300">
                  {project.description}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className={`flex flex-wrap items-baseline gap-x-14 gap-y-3 border-t pt-3.5 ${rule}`}
        >
          <h2 className={sectionTitle}>More corners</h2>
          <p className="flex-[1_1_26rem] text-[19px] leading-[1.7]">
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
