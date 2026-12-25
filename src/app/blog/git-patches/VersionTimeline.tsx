// The six versions of the series, top to bottom. Plain HTML, so it reflows on
// a narrow screen and follows the light and dark themes.
const green = "#56ba8e";
const pink = "#ed68ab";

interface Version {
  name: string;
  date: string;
  patches: number;
  idea: string;
  review: string;
  color?: string;
}

const versions: Version[] = [
  {
    name: "v1 (RFC)",
    date: "Oct 21",
    patches: 1,
    idea: "git worktree list --merged",
    review: "Junio: too narrow, a --branch filter is the better primitive",
    color: pink,
  },
  {
    name: "v2",
    date: "Oct 24",
    patches: 1,
    idea: "git worktree list --branch",
    review: "Phillip: a branch that is being rebased does not show at all",
    color: pink,
  },
  {
    name: "v3",
    date: "Oct 30",
    patches: 2,
    idea: "treat a branch being rebased or bisected as checked out",
    review: "the new option is gone, this is a bug fix now",
  },
  {
    name: "v4",
    date: "Nov 2",
    patches: 4,
    idea: "a docs patch, and one lookup in branch.c",
    review: "Phillip: a hash map, and maybe a new format atom",
  },
  {
    name: "v5",
    date: "Nov 11",
    patches: 5,
    idea: "adds %(currentworktree) and a git branch change",
    review: "Junio: stop at patch 3. Phillip agreed",
  },
  {
    name: "v6",
    date: "Dec 2",
    patches: 3,
    idea: "the first three patches, with no changes",
    review: "Junio: ready for next",
    color: green,
  },
];

interface VersionTimelineProps {
  feed?: boolean; // render a plain list for the blog feeds
}

const VersionTimeline = ({ feed }: VersionTimelineProps) =>
  feed ? (
    <ol>
      {versions.map((version) => (
        <li key={version.name}>
          <strong>{version.name}</strong>, {version.date}, {version.patches}{" "}
          {version.patches === 1 ? "patch" : "patches"}: {version.idea}.{" "}
          <em>{version.review}</em>
        </li>
      ))}
    </ol>
  ) : (
    <ol
      className="relative mx-auto max-w-[560px] border-l border-zinc-300 pl-6 text-left dark:border-zinc-600"
      aria-label="The six versions of the series, from October 21 to December 2"
    >
      {versions.map((version) => (
        <li key={version.name} className="relative mb-5 last:mb-0">
          <span
            className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-white dark:border-zinc-900"
            style={{ background: version.color ?? "currentColor" }}
            aria-hidden="true"
          />
          <div
            className="flex flex-wrap items-baseline gap-x-3 text-sm"
            style={{ fontFamily: "var(--font-balgin), sans-serif" }}
          >
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              {version.name}
            </span>
            <span className="text-zinc-500 dark:text-zinc-400">
              {version.date}, {version.patches}{" "}
              {version.patches === 1 ? "patch" : "patches"}
            </span>
          </div>
          <p className="!my-0.5 font-mono text-sm text-zinc-800 dark:text-zinc-200">
            {version.idea}
          </p>
          <p className="!my-0 text-sm text-zinc-500 italic dark:text-zinc-400">
            {version.review}
          </p>
        </li>
      ))}
    </ol>
  );

export default VersionTimeline;
