import PostLink from "@/components/blog/PostLink";
import ResultBlock from "@/components/blog/ResultBlock";
import { siteUrl } from "@/lib/defs";
import { PostContentProps } from "@/lib/types";

// The body of the post. The page and the blog feeds both render it. With
// `feed`, it renders plain HTML that feed readers and DEV can import.
export default function ReapWorktreesContent({
  feed = false,
}: PostContentProps) {
  return (
    <>
      <p>
        On New Year&apos;s Day my laptop had 70 GB free on a 2 TB disk, and 404
        Git worktrees spread over 44 repos. I did not pick that number for the
        joke, that is really how many there were.
      </p>
      <p>
        I keep one worktree for every pull request, and my coding agents make
        their own on top of that. A lot of them have their own{" "}
        <code>node_modules</code> or build folder. When the PR merges I move on
        to the next thing, and the worktree just sits there.
      </p>
      <p>
        I have been annoyed about this for a while. It&apos;s the reason I{" "}
        <PostLink
          feed={feed}
          href={`${siteUrl}/blog/git-patches`}
          className="lnk"
        >
          ended up sending patches to Git
        </PostLink>
        , and none of those patches fixed it. So this time I sat down with
        Claude and we wrote a skill called reap-worktrees.
      </p>

      <h2>Is it merged?</h2>
      <p>
        When GitHub squash merges a PR, it writes one new commit on main, and
        the commits on your branch are never in main at all. If you ask Git
        whether that branch is merged, it says no. So the script asks GitHub
        too, and checks if the commit in the worktree is one that a merged PR
        contained. It ended up with 249 worktrees that were safe to remove, and
        193 of those were matched to a merged PR that way.
      </p>

      <h2>Is there anything else in there?</h2>
      <p>
        A merged branch can still have things in its folder that exist nowhere
        else. Git will stop you if you have uncommitted changes, but it says
        nothing about ignored files, so your <code>.env</code> goes away with
        the folder. The script compares the ignored files with the main checkout
        (it skips logs, build output and things like <code>node_modules</code>),
        and if the worktree has the only copy of something, it leaves the
        worktree alone and tells me. It found eval results and some photos like
        that.
      </p>
      <p>
        It also leaves a worktree alone if a process is running in it, if it is
        locked by something that is still around, or if it was used in the last
        two days. I usually have agents working in other windows, so I really
        did not want to delete a folder out from under one of them.
      </p>

      <h2>The 13 that Git would not delete</h2>
      <p>
        The scan doesn&apos;t delete anything. It writes a list, I say yes to
        that list, and then it checks every worktree again right before it
        removes it. The first run removed 236 of the 249 and Git refused the
        other 13, because they had submodules in them.
      </p>
      <p>
        You can get past that with <code>--force</code>, and it was tempting,
        because those 13 were almost half of the space. But a worktree keeps its
        own copy of each submodule&apos;s repo, so if you made a commit inside
        the submodule and never pushed it, <code>--force</code> can delete the
        only copy of that commit. We added a check for that first. All 13 passed
        it, and then they went too.
      </p>

      <ResultBlock
        feed={feed}
        label="~/dev, January 1"
        status="REAPED"
        rows={[
          ["FOUND", "404 worktrees in 44 repos"],
          ["REMOVED", "249, and every branch is still there"],
          ["KEPT", "13 others, mostly open PRs"],
          ["REVIEW", "142 that need a person to look"],
          ["DISK", "70 GB free before, 117 GB after"],
        ]}
      />

      <h2>Then I had it reviewed</h2>
      <p>
        Before I put this online I had four other models try to break the
        script. I am really glad I did, because the version I had already run on
        my own laptop had some bad holes in it. If you had moved a worktree
        somewhere else with <code>mv</code>, it decided the folder was deleted
        and broke the copy you moved. My submodule check also missed a commit if
        the parent repo already pointed at it, even when nobody had ever pushed
        it. I went back and checked my 13, and all of theirs were pushed. And it
        deleted whatever was in an ignored <code>tmp</code> folder without
        telling you.
      </p>
      <p>
        It took three rounds until they stopped finding serious ones. Those are
        all fixed and have tests now, and the new version leaves a lot more
        worktrees for you to look at yourself, which I am fine with.
      </p>

      <h2>The thing I learned</h2>
      <p>
        I expected the 249 to be the useful list, but it was the 142. More than
        20 of those, mostly left behind by agents, had commits that were not on
        any branch and not pushed anywhere, and one of them had 66. When you
        delete a worktree like that, nothing points to the commits anymore, and
        Git eventually cleans them up. If I had gotten fed up and deleted
        everything by hand, I would not have even known they were there.
      </p>

      <h2>Try it</h2>
      <p>
        It&apos;s a <code>SKILL.md</code> and one Python script, and it needs{" "}
        <code>git</code>, <code>lsof</code> and the <code>gh</code> CLI. You can
        run the scan on its own and it won&apos;t delete anything. I have only
        used it on my own Mac so far. The code is on{" "}
        <PostLink
          feed={feed}
          href="https://github.com/jaspermayone/reap-worktrees"
          className="lnk"
        >
          GitHub
        </PostLink>
        , and if it ever wants to delete something it shouldn&apos;t, please
        open an issue, I would really like to know.
      </p>
    </>
  );
}
