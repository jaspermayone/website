import PageShell from "@/components/PageShell";
import { links } from "@/lib/defs";
import { link, muted, rule } from "@/lib/styles";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links - Jasper Mayone",
  description: "All my redirect links and social media profiles",
  alternates: {
    canonical: "https://jaspermayone.com/to",
  },
};

export default function ToIndex() {
  const toRoutes = links.filter((route) => route.slashToLink);

  return (
    <PageShell title="All /to Routes">
      <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
        {toRoutes.map((route) => (
          <li
            key={route.slug}
            className={`flex items-baseline justify-between gap-4 border-b py-3 ${rule}`}
          >
            <div className="min-w-0">
              <h2 className="text-xl leading-snug">{route.slug}</h2>
              <p className={`text-sm break-all ${muted}`}>
                {route.destination}
              </p>
            </div>
            {/* A plain anchor: the route redirects to another site. */}
            <a
              href={`/to/${route.slug}`}
              className={`shrink-0 text-sm ${link}`}
            >
              Visit
            </a>
          </li>
        ))}
      </ul>

      <p className={`mt-6 ${muted}`}>Total routes: {toRoutes.length}</p>
    </PageShell>
  );
}
