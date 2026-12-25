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
        intro={
          <>
            Inspired by{" "}
            <ExternalLink className={link} href="https://dunkirk.sh/verify/">
              @Kieran Klukas
            </ExternalLink>
            , this page serves as verification of my various accounts.
          </>
        }
      >
        <div className={`mb-8 max-w-[44em] space-y-3 ${soft}`}>
          <p>
            <span className="text-zinc-900 dark:text-zinc-100">Note:</span> This
            page is intended to be a public record of my online presence and
            should not be considered exhaustive. If you find an account that is
            not listed here, please let me know via email or any of the
            platforms listed below.
          </p>

          <p>
            My entire identity can also be verified at{" "}
            <ExternalLink
              href="https://keyoxide.org/00E643C21FAC965FFB28D3B714D0D45A1DADAAFA"
              className={`${link} break-all`}
            >
              keyoxide.org/00E643C21FAC965FFB28D3B714D0D45A1DADAAFA
            </ExternalLink>{" "}
            and{" "}
            <ExternalLink
              href="https://keytrace.dev/@jaspermayone.com"
              className={`${link} break-all`}
            >
              keytrace.dev/@jaspermayone.com
            </ExternalLink>
            .
          </p>

          <p id="keys" className="scroll-mt-8">
            To view my public cryptographic keys, visit my{" "}
            <Link className={link} href="/keys/gpg">
              GPG key page
            </Link>{" "}
            or{" "}
            <Link className={link} href="/keys/ssh">
              SSH key page
            </Link>
            .
          </p>

          <p className={`text-sm ${muted}`}>
            This page is tracked in version control. You can{" "}
            <ExternalLink
              href="https://github.com/jaspermayone/website/blob/main/src/app/verify/page.tsx"
              className={link}
            >
              view the source code on GitHub
            </ExternalLink>
            . If you find any errors or have any questions, please let me know
            via email or any of the platforms listed below.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {/* Domains Section */}
          <section className={section}>
            <h2 className={sectionTitle}>domains</h2>
            <div>
              <p className={`mb-3 max-w-[44em] ${soft}`}>
                These are the domains I own and operate. I also operate a few
                other domains for work and clients that are not listed here for
                privacy reasons.
              </p>
              <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {domains.map((domain) => (
                  <li key={domain.name} className={`border-b py-3 ${rule}`}>
                    <h3 className="text-lg leading-snug break-words">
                      {domain.name}
                    </h3>
                    <p className={`text-sm capitalize ${muted}`}>
                      {domainType[domain.type]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Email Section */}
          <section className={section}>
            <h2 className={sectionTitle}>email</h2>
            <div>
              <p className={`mb-3 max-w-[44em] ${soft}`}>
                I maintain email addresses across various domains. Some
                addresses for organizations I am a part of are not published
                here for privacy reasons.
              </p>
              <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
                {emails.map((email) => (
                  <li key={email.address} className={`border-b py-3 ${rule}`}>
                    <p className="text-lg leading-snug break-all">
                      {formatEmail(email.address)}
                    </p>
                    <p className={`flex flex-wrap gap-x-3 text-sm ${muted}`}>
                      <a
                        href={`mailto:${email.address}`}
                        rel="me"
                        className={link}
                      >
                        Send Email
                      </a>
                      {email.primary && <span>Primary</span>}
                      {email.school && <span>School</span>}
                      {email.business && <span>Business</span>}
                    </p>
                  </li>
                ))}
              </ul>
              <p className={`mt-4 max-w-[44em] text-sm ${muted}`}>
                If you have questions about my identity at these{" "}
                <span className="text-zinc-900 dark:text-zinc-100">
                  or any other addresses
                </span>
                , you can email me at any of the ones you see above to verify
                it&apos;s me. I also sign my emails with my GPG key (listed
                below) whenever possible.
              </p>
            </div>
          </section>

          {/* Accounts Section */}
          <section className={section}>
            <h2 className={sectionTitle}>accounts</h2>
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {socialAccounts.map((account) => {
                const platformName =
                  account.displayName ||
                  account.slug.charAt(0).toUpperCase() + account.slug.slice(1);
                return (
                  <li key={account.slug} className={`border-b ${rule}`}>
                    <Link
                      href={`/to/${account.slug}`}
                      rel="me"
                      prefetch={false}
                      className="group flex h-full flex-col py-3"
                    >
                      <span className={`flex items-center gap-2 ${titleLink}`}>
                        {getIcon(platformName)}
                        <span className="text-lg leading-snug">
                          {platformName}
                        </span>
                      </span>
                      <span className={`text-sm break-all ${muted}`}>
                        {account.username || "\u00A0"}
                      </span>
                      {account.socialNote && (
                        <span className={`text-xs ${muted}`}>
                          {account.socialNote}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </PageShell>
    </>
  );
};

export default VerifyPage;
