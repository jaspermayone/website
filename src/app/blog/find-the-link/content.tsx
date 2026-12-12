import Figure from "@/components/blog/Figure";
import PostLink from "@/components/blog/PostLink";
import ResultBlock from "@/components/blog/ResultBlock";
import { siteUrl } from "@/lib/defs";
import { PostContentProps } from "@/lib/types";
import FlowDiagram, { flowDiagramLabel } from "./FlowDiagram";

// The body of the post. The page and the blog feeds both render it. With
// `feed`, it renders plain HTML that feed readers and DEV can import.
export default function FindTheLinkContent({ feed = false }: PostContentProps) {
  return (
    <>
      <p>
        You know the reels. Someone shows a really cool tool, or a prompt, or a
        template, and then the caption says &quot;comment LINK and I&apos;ll DM
        it to you&quot;. So you comment, and you wait, and in my experience
        about half the time the DM just never shows up.
      </p>
      <p>
        It drives me bonkers, mostly because the thing they are showing is
        usually already public somewhere on the internet. The comment isn&apos;t
        there to get you the link, it&apos;s there to make the post do better.
      </p>
      <p>
        So on a Sunday afternoon I sat down with Claude and we made a skill for
        it. You give it the post, and it tries to find the actual link without
        commenting on anything.
      </p>

      <h2>How it works</h2>
      <p>
        It reads the caption first, which turns out to be most of the job. A
        public Instagram post shows its whole caption in a normal browser tab
        with no login. Then it asks one question, which is who actually made the
        thing, and that decides where it looks.
      </p>

      <Figure feed={feed} caption="The whole skill, more or less.">
        {feed ? (
          // DEV and most feed readers remove inline SVG, so the feed uses a
          // PNG of the same diagram, made at build time by flow-diagram/route.ts.
          <img
            src={`${siteUrl}/blog/find-the-link/flow-diagram`}
            alt={flowDiagramLabel}
            width={1160}
            height={560}
            // Without lazy, React adds a <link rel="preload"> to the markup.
            loading="lazy"
          />
        ) : (
          <FlowDiagram />
        )}
      </Figure>

      <h2>Two reels</h2>
      <p>
        The first one I tried it on properly was a reel about a prompt that has
        your AI model look at your Wi-Fi and fix it. The caption thanked Bruno
        Volpato on X for the prompt, so the skill went looking for Bruno and not
        for the person who posted the reel. One search later it had his original
        thread.
      </p>

      <ResultBlock
        feed={feed}
        label="reel 1, the Wi-Fi prompt"
        status="FOUND"
        rows={[
          ["RESOURCE", "Bruno Volpato's Wi-Fi diagnosis prompt"],
          ["MATCH", "Exact"],
          ["GATE", "none"],
          ["KEYWORD", "link"],
          ["EVIDENCE", "the caption credits him, and his thread matches"],
        ]}
      />

      <p>
        The second one was an architecture account with a set of Claude Code
        commands that draw sections and sun diagrams from a floor plan, which is
        super cool. The skill checked the bio, looked for the same post on other
        platforms, read the other reels on the profile, and came back with this.
      </p>

      <ResultBlock
        feed={feed}
        label="reel 2, the drawing commands"
        status="NOT_PUBLIC"
        rows={[
          ["RESOURCE", "14 Claude Code commands and a sample plan"],
          ["GATE", "DM only"],
          ["KEYWORD", "DRAWINGS"],
          ["EVIDENCE", "no bio link, no website, no cross-post"],
        ]}
      />

      <p>
        Those files were the creator&apos;s own, and they only exist in the DM.
        I had already commented on that one, for the record.
      </p>

      <h2>The thing I learned</h2>
      <p>
        The caption tells you which kind of post you have. If it credits
        somebody else, the link is public and you can find it in about a minute.
        If the creator made the thing themselves, it might really only live in
        their DMs, and the best a tool can do is tell you that fast so you stop
        looking.
      </p>
      <p>
        To me that honest &quot;no&quot; is the useful part. I would rather have
        a tool say it could not find something than hand me a link that is close
        enough.
      </p>

      <h2>Try it</h2>
      <p>
        It is one file, and it installs with{" "}
        <code>npx skills add jaspermayone/find-the-link</code>. I have only run
        it in Claude so far, but it is a plain <code>SKILL.md</code>, so it
        should work in any agent that reads skills.
      </p>
      <p>
        It never comments, follows, or logs in to anything, and it does not use
        scrapers. If the thing is paid, it gives you the real page and the
        price. The code is on{" "}
        <PostLink
          feed={feed}
          href="https://github.com/jaspermayone/find-the-link"
          className="lnk"
        >
          GitHub
        </PostLink>
        , and if it gets one wrong please open an issue, I would really like to
        know.
      </p>
    </>
  );
}
