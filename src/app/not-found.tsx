import PageShell from "@/components/PageShell";
import { link, soft } from "@/lib/styles";
import { Link } from "next-view-transitions";

const NotFound = () => (
  <PageShell title="404" cuteTitle>
    <p className={`text-lg ${soft}`}>
      This page seems to have run away to join the circus.{" "}
      <Link href="/" className={link}>
        Go home!
      </Link>
    </p>
  </PageShell>
);

export default NotFound;
