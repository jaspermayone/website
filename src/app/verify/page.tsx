import ExternalLink from "@/components/ExternalLink";
import { AtSign } from "lucide-react";
import { Link } from "next-view-transitions";
import {
  SiBluesky,
  SiBuymeacoffee,
  SiClaude,
  SiCloudflare,
  SiDevdotto,
  SiFigma,
  SiFlickr,
  SiGithub,
  SiHackerone,
  SiInstagram,
  SiLastdotfm,
  SiMastodon,
  SiMatrix,
  SiObsidian,
  SiProducthunt,
  SiRaycast,
  SiReddit,
  SiSignal,
  SiThingiverse,
  SiThreads,
  SiX,
  SiYcombinator,
  SiYoutube,
} from "react-icons/si";

import { FaLinkedin } from "react-icons/fa6";

import PageShell from "@/components/PageShell";
import { domains, emails, links } from "@/lib/defs";
import { domainType } from "@/lib/types";
import { Metadata } from "next";
import Script from "next/script";
import { safeJsonLd } from "@/lib/jsonld";
import { link, muted, rule, sectionTitle, soft, titleLink } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Verify",
  description:
    "Verify Jasper Mayone's identity across domains, email addresses, social accounts, and cryptographic keys for secure communication.",
  keywords: [
    "verification",
    "identity",
    "gpg key",
    "jasper mayone verification",
    "domains",
    "cryptographic keys",
    "security",
  ],
  alternates: {
    canonical: "https://jaspermayone.com/verify",
  },
};

// A section of the page: its heading on the left, its content on the right.
const section = `grid grid-cols-1 gap-x-10 gap-y-3 border-t pt-5 md:grid-cols-[12rem_minmax(0,1fr)] ${rule}`;

// Written out so that scrapers do not pick up the address.
const formatEmail = (email: string) => {
  const [localPart, domainPart] = email.split("@");
  return `${localPart}[at]${domainPart.split(".").join("[dot]")}`;
};

const verifyPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://jaspermayone.com/verify#webpage",
      url: "https://jaspermayone.com/verify",
      name: "Verify - Jasper Mayone",
      description:
        "Verify Jasper Mayone's identity across domains, email addresses, social accounts, and cryptographic keys for secure communication.",
      isPartOf: {
        "@id": "https://jaspermayone.com/#website",
      },
      about: {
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
          {
            "@type": "ListItem",
            position: 2,
            name: "Verify",
            item: "https://jaspermayone.com/verify",
          },
        ],
      },
    },
  ],
};

const getIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "github":
      return <SiGithub className="size-4" />;
    case "linkedin":
      return <FaLinkedin className="size-4" />;
    case "instagram":
      return <SiInstagram className="size-4" />;
    case "youtube":
      return <SiYoutube className="size-4" />;
    case "buy me a coffee":
      return <SiBuymeacoffee className="size-4" />;
    case "cloudflare wallet":
      return <SiCloudflare className="size-4" />;
    case "matrix":
      return <SiMatrix className="size-4" />;
    case "bluesky":
      return <SiBluesky className="size-4" />;
    case "threads":
      return <SiThreads className="size-4" />;
    case "signal":
      return <SiSignal className="size-4" />;
    case "reddit":
      return <SiReddit className="size-4" />;
    case "hackerone":
      return <SiHackerone className="size-4" />;
    case "twitter/x":
      return <SiX className="size-4" />;
    case "dev.to":
      return <SiDevdotto className="size-4" />;
    case "product hunt":
      return <SiProducthunt className="size-4" />;
    case "hacker news":
      return <SiYcombinator className="size-4" />;
    case "thingiverse":
      return <SiThingiverse className="size-4" />;
    case "mastodon":
      return <SiMastodon className="size-4" />;
    case "last.fm":
      return <SiLastdotfm className="size-4" />;
    case "figma":
      return <SiFigma className="size-4" />;
    case "obsidian publish":
      return <SiObsidian className="size-4" />;
    case "flickr":
      return <SiFlickr className="size-4" />;
    case "raycast":
      return <SiRaycast className="size-4" />;
    case "claude":
      return <SiClaude className="size-4" />;
    default:
      return <AtSign className="size-4" />;
  }
};

// Domains in the order the page shows them, one column for each kind.
const domainGroups = [
  { title: "Personal", type: domainType.personal },
  { title: "Business", type: domainType.business },
  { title: "Projects", type: domainType.project },
]
  .map((group) => ({
    ...group,
    domains: domains.filter((domain) => domain.type === group.type),
  }))
  .filter((group) => group.domains.length > 0);

const proofs = [
  {
    label: "Keyoxide",
    text: "My whole identity, proved with my GPG key.",
    href: "https://keyoxide.org/00E643C21FAC965FFB28D3B714D0D45A1DADAAFA",
    linkText: "keyoxide.org",
  },
  {
    label: "Keytrace",
    text: "The same proofs, tied to my domain.",
    href: "https://keytrace.dev/@jaspermayone.com",
    linkText: "keytrace.dev",
  },
];

const VerifyPage = () => {
  // Filter links to only show social accounts on verify page
  const socialAccounts = links.filter((item) => item.social);

  return (
    <>
      <Script
        id="verify-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(verifyPageSchema),
        }}
      />
      <PageShell
        title="Verify"
        intro="A public record of the domains, addresses and accounts that are really me."
      >
        {/* The three ways to check, side by side. */}
        <ul className="grid grid-cols-1 gap-x-8 gap-y-5 pb-8 md:grid-cols-3">
          {proofs.map((proof) => (
            <li key={proof.label} className="flex flex-col gap-1">
              <span className={`text-sm ${muted}`}>{proof.label}</span>
              <ExternalLink
                href={proof.href}
                className={`text-2xl leading-tight ${titleLink}`}
              >
                {proof.linkText}
              </ExternalLink>
              <span className={`text-sm ${soft}`}>{proof.text}</span>
            </li>
          ))}
          <li id="keys" className="flex scroll-mt-8 flex-col gap-1">
            <span className={`text-sm ${muted}`}>Public keys</span>
            <span className="text-2xl leading-tight">
              <Link className={titleLink} href="/keys/gpg">
                GPG
              </Link>{" "}
              <span className={muted}>and</span>{" "}
              <Link className={titleLink} href="/keys/ssh">
                SSH
              </Link>
            </span>
            <span className={`text-sm ${soft}`}>
              I sign my emails with the GPG key whenever possible.
            </span>
          </li>
        </ul>

        <div className="flex flex-col gap-8">
          {/* Domains Section */}
          <section className={section}>
            <h2 className={sectionTitle}>Domains</h2>
            <div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-3">
                {domainGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className={`text-sm ${muted}`}>{group.title}</h3>
                    <ul>
                      {group.domains.map((domain) => (
                        <li
                          key={domain.name}
                          className="text-lg leading-relaxed break-words"
                        >
                          {domain.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className={`mt-4 max-w-[44em] text-sm ${muted}`}>
                These are the domains I own and operate. I also operate a few
                other domains for work and clients that are not listed here for
                privacy reasons.
              </p>
            </div>
          </section>

          {/* Email Section */}
          <section className={section}>
            <h2 className={sectionTitle}>Email</h2>
            <div>
              <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {emails.map((email) => (
                  <li
                    key={email.address}
                    className={`flex flex-wrap items-baseline justify-between gap-x-4 border-b py-2 ${rule}`}
                  >
                    <a
                      href={`mailto:${email.address}`}
                      rel="me"
                      className={`text-lg leading-snug break-all ${titleLink}`}
                    >
                      {formatEmail(email.address)}
                    </a>
                    <span className={`text-sm ${muted}`}>
                      {email.primary && "Primary"}
                      {email.school && "School"}
                      {email.business && "Business"}
                    </span>
                  </li>
                ))}
              </ul>
              <p className={`mt-4 max-w-[44em] text-sm ${muted}`}>
                Some addresses for organizations I am a part of are not
                published here for privacy reasons. If you have questions about
                my identity at these{" "}
                <span className="text-zinc-900 dark:text-zinc-100">
                  or any other addresses
                </span>
                , you can email me at any of the ones you see above to verify
                it&apos;s me.
              </p>
            </div>
          </section>

          {/* Accounts Section */}
          <section className={section}>
            <h2 className={sectionTitle}>Accounts</h2>
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {socialAccounts.map((account) => {
                const platformName =
                  account.displayName ||
                  account.slug.charAt(0).toUpperCase() + account.slug.slice(1);
                return (
                  <li key={account.slug} className={`border-b ${rule}`}>
                    {/* A plain link: /to/* is a redirect to another site. */}
                    <a
                      href={`/to/${account.slug}`}
                      rel="me"
                      className="block py-2"
                    >
                      <span className="flex items-baseline justify-between gap-x-3">
                        <span
                          className={`flex shrink-0 items-center gap-2 leading-snug ${titleLink}`}
                        >
                          {getIcon(platformName)}
                          {platformName}
                        </span>
                        <span className={`truncate text-sm ${muted}`}>
                          {account.username}
                        </span>
                      </span>
                      {account.socialNote && (
                        <span className={`block text-xs ${muted}`}>
                          {account.socialNote}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <p className={`mt-8 max-w-[52em] text-sm ${muted}`}>
          This list is not exhaustive. If you find an account that is not listed
          here, or an error, please let me know via email or any of the
          platforms above. The page is tracked in version control, so you can{" "}
          <ExternalLink
            href="https://github.com/jaspermayone/website/blob/main/src/app/verify/page.tsx"
            className={link}
          >
            view the source code on GitHub
          </ExternalLink>
          . Inspired by{" "}
          <ExternalLink className={link} href="https://dunkirk.sh/verify/">
            @Kieran Klukas
          </ExternalLink>
          .
        </p>
      </PageShell>
    </>
  );
};

export default VerifyPage;
