import PostLink from "@/components/blog/PostLink";
import { PostContentProps } from "@/lib/types";

// The body of the post. The page and the blog feeds both render it. With
// `feed`, it renders plain HTML that feed readers and DEV can import.
export default function PhialContent({ feed = false }: PostContentProps) {
  return (
    <>
      <p>
        Every agent I use has its own idea of memory. Claude Code keeps notes in
        a folder on one laptop, claude.ai keeps its own somewhere else, and none
        of them know what the others learned. I work across a few machines and a
        few agents, so I ended up explaining the same things over and over.
      </p>
      <p>
        For a while I ran{" "}
        <PostLink
          feed={feed}
          href="https://tangled.org/dunkirk.sh/lard"
          className="lnk"
        >
          lard
        </PostLink>
        , which my friend Kieran built. It didn&apos;t quite do authentication
        the way I wanted, and around the same time I saw the{" "}
        <PostLink
          feed={feed}
          href="https://github.com/entireio/entire-brain"
          className="lnk"
        >
          brain
        </PostLink>{" "}
        concept from Entire, which stores memory as single records and not as
        files, and I really wanted to play with that. phial is what happened
        when I put those two ideas together.
      </p>

      <h2>One fact, one record</h2>
      <p>
        Each memory is one phial, which is one statement with a kind (a
        decision, a gotcha, a preference and so on), a status, and a note of
        where it came from. When a fact stops being true it gets superseded or
        retracted, it never gets quietly rewritten, so I can always see what my
        agents used to believe and when that changed.
      </p>

      <h2>Nothing gets deleted</h2>
      <p>
        phial keeps every phial forever, which sounds like a bad idea until you
        let ranking do the job that deletion does everywhere else. The score is
        relevance times freshness times trust. A gotcha loses half its freshness
        in 180 days, a preference takes two years, and my profile never ages at
        all. Old stuff sinks, but if it really matches what you asked for, it
        still comes back. There are no embeddings either, it&apos;s plain
        keyword search in SQLite.
      </p>

      <h2>Agents propose, I decide</h2>
      <p>
        When phial reads a session and finds something close to a fact it
        already has, it doesn&apos;t touch the old one. It files a proposal, and
        I apply or reject it in the browser. An agent can&apos;t approve its own
        change, and to me that&apos;s the part that makes the whole thing
        trustworthy.
      </p>

      <h2>The thing I learned</h2>
      <p>
        On December 2nd I opened the review queue and most of the 50 proposals
        were the same facts I already had, just reworded. Counting shared words
        can&apos;t tell a rewording from a new detail from a contradiction, so
        now a second model call compares the meaning and gives a verdict before
        anything reaches me.
      </p>
      <p>
        Right now it holds 8,211 phials across 282 subjects, pulled from 1,820
        sessions.
      </p>

      <h2>Try it</h2>
      <p>
        It&apos;s one Go binary with SQLite, and it speaks MCP, HTTP and a
        browser UI. It isn&apos;t a hosted product, you run it yourself. The
        code is on{" "}
        <PostLink
          feed={feed}
          href="https://github.com/jaspermayone/phial"
          className="lnk"
        >
          GitHub
        </PostLink>
        , and if you try it and something is weird, please open an issue, I
        would really like to know.
      </p>
    </>
  );
}
