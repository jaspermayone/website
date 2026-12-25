import Figure from "@/components/blog/Figure";
import PostLink from "@/components/blog/PostLink";
import ResultBlock from "@/components/blog/ResultBlock";
import { siteUrl } from "@/lib/defs";
import { PostContentProps } from "@/lib/types";
import BranchFlow, { branchFlowLabel } from "./BranchFlow";
import VersionTimeline from "./VersionTimeline";

// The real threads, on the public archive of the Git mailing list.
const lore = {
  rfc: "https://lore.kernel.org/git/20261021173350.67854-1-me@jaspermayone.com/",
  junioRfc: "https://lore.kernel.org/git/xmqqqzhg5kyd.fsf@gitster.g/",
  v2: "https://lore.kernel.org/git/20261024165311.57387-1-me@jaspermayone.com/",
  phillipV2:
    "https://lore.kernel.org/git/e08fd267-7017-493f-8f1b-d8dfb568b5fd@gmail.com/",
  v6: "https://lore.kernel.org/git/20261202072850.1555-1-me@jaspermayone.com/",
  junioV6: "https://lore.kernel.org/git/xmqq1p7uf1rw.fsf@gitster.g/",
  harald:
    "https://lore.kernel.org/git/pull.2425.v11.git.git.1795611175.gitgitgadget@gmail.com/",
  gitlink:
    "https://lore.kernel.org/git/20261119151436.86191-1-me@jaspermayone.com/",
};

// The commit that merged the series into git.git master.
const masterMerge =
  "https://github.com/git/git/commit/f3b298489addb96aa720ae96a93c5c4af8fa3e42";

// The body of the post. The page and the blog feeds both render it. With
// `feed`, it renders plain HTML that feed readers and DEV can import.
export default function GitPatchesContent({ feed = false }: PostContentProps) {
  return (
    <>
      <p>
        I keep one Git worktree for every pull request I have open. It works
        really well until the PRs get merged, and then I have a folder full of
        worktrees and branches that are done, and no good way to ask Git which
        ones they are.
      </p>
      <p>
        So in October I tried to fix that in Git itself. Nine weeks and six
        versions later, three of my patches are in Git, and none of them do the
        thing I set out to do. I think that is the best part of the story.
      </p>

      <h2>How Git takes patches</h2>
      <p>
        Git does not take pull requests. You send your commits as plain text
        emails to a mailing list with <code>git send-email</code>, people reply
        to the emails with review comments, and you send a new version of the
        whole series when you have changes. Junio Hamano, who has maintained Git
        for about twenty years, reads all of it and decides what goes in.
      </p>
      <p>
        It felt super old fashioned for about a day. After that I kind of loved
        it. Every review is a conversation in public, and the archive keeps all
        of it, so you can read why every line of Git looks the way it does.
      </p>

      <h2>Version one was the wrong idea</h2>
      <p>
        My first email was an{" "}
        <PostLink feed={feed} href={lore.rfc} className="lnk">
          RFC
        </PostLink>{" "}
        (a request for comments) that added <code>--merged</code> to{" "}
        <code>git worktree list</code>, so you could ask for the worktrees whose
        work had already landed. Junio{" "}
        <PostLink feed={feed} href={lore.junioRfc} className="lnk">
          said it was too narrow
        </PostLink>
        , and that a <code>--branch</code> option would let you build the same
        thing out of commands Git already has. Eric Sunshine agreed, so{" "}
        <PostLink feed={feed} href={lore.v2} className="lnk">
          version two
        </PostLink>{" "}
        was <code>--branch</code>.
      </p>
      <p>
        Then Phillip Wood{" "}
        <PostLink feed={feed} href={lore.phillipV2} className="lnk">
          reviewed version two
        </PostLink>{" "}
        and pointed out something I had not noticed. When a worktree is in the
        middle of a rebase or a bisect, its HEAD is detached, so{" "}
        <code>git worktree list</code> does not show the branch at all. Git
        itself still knows the branch is in use there, but the commands that
        show you where a branch is checked out did not.
      </p>
      <p>
        That was a real bug, and it was a much better patch than the feature I
        wanted. So version three threw out the new option completely and fixed
        that instead.
      </p>

      <h2>What actually landed</h2>
      <p>
        The worst case was <code>git worktree remove</code>. If you were in the
        middle of a rebase in a worktree with no changed files, it deleted the
        worktree, and the rebase you were in the middle of went with it.
      </p>

      <ResultBlock
        feed={feed}
        label="jm/worktree-rebase-bisect-checked-out"
        status="MERGED"
        rows={[
          [
            "PATCH 1",
            "git worktree remove refuses a worktree in the middle of a rebase, am, bisect, cherry-pick or revert, unless you add --force",
          ],
          ["PATCH 2", "docs on how to read %(worktreepath) safely in scripts"],
          [
            "PATCH 3",
            "%(worktreepath) and git branch name the worktree that is rebasing or bisecting a branch",
          ],
          ["VERSIONS", "6, from October 21 to December 2"],
        ]}
      />

      <p>
        Versions four and five grew to four and then five patches, with a new{" "}
        <code>%(currentworktree)</code> format atom that Phillip suggested and a
        change to how <code>git branch</code> marks branches. Junio thought the
        last two were not worth it, Phillip agreed, and when I thought about it
        I did too. So{" "}
        <PostLink feed={feed} href={lore.v6} className="lnk">
          version six
        </PostLink>{" "}
        was just the first three, with no changes.
      </p>

      <Figure feed={feed} caption="Six versions, and what each review changed.">
        <VersionTimeline feed={feed} />
      </Figure>

      <p>
        Junio{" "}
        <PostLink feed={feed} href={lore.junioV6} className="lnk">
          replied to that one
        </PostLink>{" "}
        with &quot;Thanks for a clearly written description of what this
        iteration is about. When having to juggle too many topics, it greatly
        helps.&quot; and marked it ready for <code>next</code>. I&apos;m not
        going to lie, that made my whole week.
      </p>

      <h2>Seen, next, master</h2>
      <p>
        A patch moves through three branches on its way in. Junio puts almost
        everything on <code>seen</code> so it gets built and tested. When he
        decides to take a topic, it goes to <code>next</code>, where people who
        run Git from source use it for a week or so. If nobody finds a problem,
        it goes to <code>master</code>, and then it ships in the next release.
      </p>

      <Figure
        feed={feed}
        caption="The three branches a patch goes through, and then a release."
      >
        {feed ? (
          // DEV and most feed readers remove inline SVG, so the feed uses a
          // PNG of the same diagram, made at build time by branch-flow/route.ts.
          <img
            src={`${siteUrl}/blog/git-patches/branch-flow`}
            alt={branchFlowLabel}
            width={1160}
            height={160}
            // Without lazy, React adds a <link rel="preload"> to the markup.
            loading="lazy"
          />
        ) : (
          <BranchFlow />
        )}
      </Figure>
      <p>
        Mine went to <code>next</code> on December 6, waited there while Git
        2.98 was being released, and{" "}
        <PostLink feed={feed} href={masterMerge} className="lnk">
          got merged to <code>master</code>
        </PostLink>{" "}
        on December 24. It&apos;ll ship in Git 2.99.
      </p>

      <h2>Reviewing somebody else&apos;s series</h2>
      <p>
        The whole thing started in{" "}
        <PostLink feed={feed} href={lore.harald} className="lnk">
          a different thread
        </PostLink>
        . Harald Nordgren was adding <code>--delete-merged</code> to{" "}
        <code>git branch</code>, and a follow-up that also finds branches that
        GitHub squash merged, which is exactly my problem. I tested his series
        on my own repos and sent the results.
      </p>
      <p>
        On one version Junio pointed out that a submodule at the point where a
        branch started might break the new check. I{" "}
        <PostLink feed={feed} href={lore.gitlink} className="lnk">
          tried it
        </PostLink>
        , and Git died with &quot;unable to read blob object&quot;. The fix was
        a few lines that only compare the contents of regular files, and Harald
        took it into his next version.
      </p>

      <h2>One thing I did not expect</h2>
      <p>
        Junio applies every patch from its email, so the commits in Git are new
        commits. I am still the author, but he is the committer, and my GPG
        signature is gone. I have GitHub&apos;s vigilant mode on, so my own
        commits in git/git show up as &quot;Unverified&quot;, which looks scary
        but only means nobody signed them.
      </p>
      <p>
        The way people deal with this is to sign the emails instead of the
        commits. I set up{" "}
        <PostLink
          feed={feed}
          href="https://github.com/mricon/patatt"
          className="lnk"
        >
          patatt
        </PostLink>
        , which adds a signature to every patch email I send, and anyone can
        check it later against the archive. My next series will have it.
      </p>

      <h2>If you want to try it</h2>
      <p>
        Read the review on other people&apos;s patches for a while before you
        send your own, because you learn what the list cares about really fast.
        Send the smallest useful thing. And when a reviewer says your idea is
        the wrong shape, listen, because for me the second idea was a lot better
        than the first.
      </p>
      <p>
        The whole thread is on{" "}
        <PostLink
          feed={feed}
          href="https://lore.kernel.org/git/20261202072850.1555-1-me@jaspermayone.com/"
          className="lnk"
        >
          lore.kernel.org
        </PostLink>{" "}
        if you want to see all six versions, and the reviews that changed them.
      </p>
    </>
  );
}
