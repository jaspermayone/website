import { primaryEmail, siteUrl } from "@/lib/defs";

export const dynamic = "force-static";

// The contact file behind "Save my contact". A real URL, not a blob made in
// the browser: a phone opens its own "add contact" screen for it.
export function GET() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Mayone;Jasper;;;",
    "FN:Jasper Mayone",
    `EMAIL;TYPE=INTERNET:${primaryEmail}`,
    `URL:${siteUrl}`,
    "END:VCARD",
    "",
  ].join("\r\n");

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="jasper-mayone.vcf"',
    },
  });
}
