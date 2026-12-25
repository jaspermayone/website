"use client";
import PageShell from "@/components/PageShell";
import { link, soft } from "@/lib/styles";
import { Link } from "next-view-transitions";

const Error = () => (
  <PageShell title="Error">
    <p className={`text-lg ${soft}`}>
      Uh oh! This page seems to have lost artistic direction. Please try to{" "}
      <Link href="/" className={link}>
        return home!
      </Link>
    </p>
  </PageShell>
);

export default Error;
