// components/ProfilePhotos.tsx
// The profile photo grid on /contact. It was the /pfp page before.
import circus from "@public/images/profiles/circus.webp";
import jm from "@public/images/profiles/jm.webp";
import dark from "@public/images/profiles/jmdark-min.webp";
import lite from "@public/images/profiles/jmlite-min.webp";
import waves from "@public/images/profiles/waves.webp";
import Image from "next/image";

export const profilePhotos = [
  { src: "/images/profiles/jm.webp", name: "Current Profile Photo" },
  { src: "/images/profiles/jmdark-min.webp", name: "Dark Theme Profile" },
  { src: "/images/profiles/jmlite-min.webp", name: "Light Theme Profile" },
  { src: "/images/profiles/circus.webp", name: "Circus Profile" },
  { src: "/images/profiles/waves.webp", name: "Waves Profile" },
];

const images = [jm, dark, lite, circus, waves];

export default function ProfilePhotos() {
  return (
    <section id="pfp" className="mt-10 scroll-mt-8">
      <h2
        className="mb-4 text-xl font-semibold text-zinc-800 dark:text-white"
        style={{ fontFamily: "var(--font-balgin)" }}
      >
        Profile Photos
      </h2>

      <p className="mb-5 text-zinc-600 dark:text-white/70">
        Here&apos;s all the profile photos I&apos;ve used over the years
      </p>

      <div className="grid grid-cols-4 gap-4 md:grid-cols-5 lg:grid-cols-6">
        {images.map((image) => (
          <div
            key={image.src}
            className="aspect-square size-50 overflow-hidden rounded-[10%] bg-white/50 p-1 dark:bg-zinc-800/20"
          >
            <Image
              src={image}
              alt="one of jasper's previous profile photos"
              width={200}
              height={200}
              aria-label="one of jasper's previous profile photos"
              placeholder="blur"
              className="h-full w-full rounded-[8%] object-cover object-center"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
