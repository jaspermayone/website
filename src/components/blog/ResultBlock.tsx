interface ResultBlockProps {
  label: string;
  status: "FOUND" | "NOT_PUBLIC" | "UNREADABLE" | "MERGED" | "REAPED";
  rows: [string, string][];
  feed?: boolean;
}

// The block as plain text, the same as the skill prints it.
function resultText(label: string, status: string, rows: [string, string][]) {
  const width = Math.max(...rows.map(([key]) => key.length));
  const lines = rows.map(([key, value]) => `${key.padEnd(width)}  ${value}`);
  return [`${label}: ${status}`, "", ...lines].join("\n");
}

// A result card: the block that the find-the-link skill prints, and other
// short results such as a merged patch series.
// With `feed`, it renders a plain text block for the blog feeds.
const ResultBlock = (props: ResultBlockProps) => {
  const { label, status, rows, feed } = props;
  if (feed) {
    return (
      <pre>
        <code>{resultText(label, status, rows)}</code>
      </pre>
    );
  }
  const statusColor =
    status === "NOT_PUBLIC" || status === "UNREADABLE" ? "#ed68ab" : "#56ba8e";
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700">
      <div
        className="flex items-center justify-between border-b border-dashed border-zinc-200 px-5 py-3 text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
        style={{ fontFamily: "var(--font-balgin)" }}
      >
        <span>{label}</span>
        <span
          className="rounded-full px-3 py-0.5 font-mono text-xs font-semibold text-zinc-900"
          style={{ background: statusColor }}
        >
          {status}
        </span>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 px-5 py-4 font-mono text-sm">
        {rows.map(([key, value]) => (
          <div key={key} className="contents">
            <dt className="text-zinc-400 dark:text-zinc-500">{key}</dt>
            <dd className="break-words text-zinc-800 dark:text-zinc-200">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default ResultBlock;
