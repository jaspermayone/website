import ExternalLink from "@/components/ExternalLink";
import { AnchorHTMLAttributes, ReactNode } from "react";

interface PostLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "target" | "rel"
> {
  href: string;
  children: ReactNode;
  feed?: boolean;
}

// An external link in a post. With `feed`, it renders a plain link, because
// the feeds are static HTML and cannot run the client component.
const PostLink = (props: PostLinkProps) => {
  const { href, children, feed, className, ...rest } = props;
  if (feed) {
    return <a href={href}>{children}</a>;
  }
  return (
    <ExternalLink href={href} className={className} {...rest}>
      {children}
    </ExternalLink>
  );
};

export default PostLink;
