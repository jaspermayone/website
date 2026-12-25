// components/ProfilePhotos.tsx
// The profile photo grid on /contact. It was the /pfp page before.
import circus from "@public/images/profiles/circus.webp";
import jm from "@public/images/profiles/jm.webp";
import dark from "@public/images/profiles/jmdark-min.webp";
import lite from "@public/images/profiles/jmlite-min.webp";
import waves from "@public/images/profiles/waves.webp";
import { sectionTitle, soft } from "@/lib/styles";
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
    <section
      id="pfp"
      className="grid scroll-mt-8 grid-cols-1 gap-x-10 gap-y-3 pt-5 md:grid-cols-[12rem_minmax(0,1fr)]"
    >
      <h2 className={sectionTitle}>Profile Photos</h2>
      <div className="flex flex-col gap-4">
        <p className={soft}>
          Here&apos;s all the profile photos I&apos;ve used over the years
        </p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {images.map((image) => (
            <Image
              key={image.src}
              src={image}
              alt="one of jasper's previous profile photos"
              width={200}
              height={200}
              aria-label="one of jasper's previous profile photos"
              placeholder="blur"
              className="aspect-square w-full rounded-lg object-cover object-center"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
