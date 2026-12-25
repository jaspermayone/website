import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import CopyButton from "./CopyButton";
import { safeJsonLd } from "@/lib/jsonld";
import { link, muted, rule, sectionTitle, soft } from "@/lib/styles";
import {
  buildDirectURL,
  buildDownloadURL,
  getKeyByTitle,
  getKeysIndex,
} from "./data";

// A section of the page: its heading on the left, its content on the right.
const section = `grid grid-cols-1 gap-x-10 gap-y-3 border-t pt-5 md:grid-cols-[12rem_minmax(0,1fr)] ${rule}`;

// Outline buttons without a fill or a shadow, for the buttons inside.
const flatButtons =
  "[&_button]:rounded-lg [&_button]:border [&_button]:border-zinc-300 [&_button]:bg-transparent [&_button]:font-normal [&_button]:text-[#177a4e] [&_button]:shadow-none [&_button:hover]:bg-transparent [&_button:hover]:text-[#0e5235] dark:[&_button]:border-zinc-700 dark:[&_button]:text-[#6fd3a4] dark:[&_button:hover]:text-[#a5e6c8]";

// The flat block around key material.
const block = `rounded-lg border px-4 py-3 ${rule}`;

export async function generateStaticParams() {
  const keys = await getKeysIndex();
  return keys.map((k) => ({ key: k.title }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ key: string }>;
}): Promise<Metadata> {
  const { key } = await params;
  const record = await getKeyByTitle(key);

  if (!record) {
    return {};
  }

  return {
    title: `${key.toUpperCase()} Key`,
    description: `Public ${key.toUpperCase()} key for Jasper Mayone`,
    alternates: {
      canonical: `https://jaspermayone.com/keys/${key}`,
    },
  };
}

export const revalidate = false;

export default async function Page({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const record = await getKeyByTitle(key);
  if (!record) notFound();

  const { title, fingerprint, key: keyData, fileExtension } = record;
  const directURL = buildDirectURL(title);
  const downloadURL = buildDownloadURL(title, fileExtension);
  const fullDirectURL = `https://jaspermayone.com${directURL}`;

  const sshImportCommand = `curl -s ${fullDirectURL} >> ~/.ssh/authorized_keys`;
  const gpgImportCommand = `curl -s ${fullDirectURL} | gpg --import`;

  const keyPageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://jaspermayone.com/keys/${title}#webpage`,
        url: `https://jaspermayone.com/keys/${title}`,
        name: `${title.toUpperCase()} Key - Jasper Mayone`,
        description: `Public ${title.toUpperCase()} key for Jasper Mayone`,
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
              name: "Keys",
              item: "https://jaspermayone.com/keys",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: title.toUpperCase(),
              item: `https://jaspermayone.com/keys/${title}`,
            },
          ],
        },
      },
    ],
  };

  return (
    <>
      <Script
        id="key-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(keyPageSchema),
        }}
      />
      <PageShell
        title={`Keys ~ ${title}`}
        intro={`Public ${title.toUpperCase()} key for secure authentication`}
      >
        <div className="flex flex-col gap-8">
          {/* Quick Actions */}
          <section className={`${section} border-t-0 pt-0`}>
            <h2 className={sectionTitle}>Quick Actions</h2>
            <div className={`flex flex-col gap-3 sm:flex-row ${flatButtons}`}>
              <CopyButton label="Copy Key" valueToCopy={keyData} />
              {/* A plain link: the target is a file, not a page. */}
              <a href={downloadURL} className="flex-1 sm:flex-initial">
                <Button variant="outline" className="w-full">
                  Download Key
                </Button>
              </a>
            </div>
          </section>

          {/* Key Details */}
          <section className={section}>
            <h2 className={sectionTitle}>Key Information</h2>
            <div className="min-w-0 space-y-5">
              <div>
                <div className={`mb-2 text-sm ${muted}`}>Fingerprint</div>
                <div className={block}>
                  <code className="font-mono text-sm break-all">
                    {fingerprint}
                  </code>
                </div>
              </div>

              <div>
                <div className={`mb-1 text-sm ${muted}`}>Direct Link</div>
                <a href={directURL} className={`break-all ${link}`}>
                  {fullDirectURL}
                </a>
              </div>
            </div>
          </section>

          {/* Import Command */}
          {(title === "ssh" || title === "gpg") && (
            <section className={section}>
              <h2 className={sectionTitle}>Import Command</h2>
              <div className="min-w-0">
                <p className={`mb-3 ${soft}`}>
                  Run this command in your terminal to import the key:
                </p>

                <div className={`space-y-3 ${flatButtons}`}>
                  <div className={`overflow-x-auto ${block}`}>
                    <code className="block font-[family-name:var(--font-balgin)] whitespace-nowrap">
                      {title === "ssh" ? sshImportCommand : gpgImportCommand}
                    </code>
                  </div>
                  <CopyButton
                    label={`Copy ${title.toUpperCase()} Import Command`}
                    valueToCopy={
                      title === "ssh" ? sshImportCommand : gpgImportCommand
                    }
                  />
                </div>
              </div>
            </section>
          )}
        </div>
      </PageShell>
    </>
  );
}
