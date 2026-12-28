// components/widgets/Widget.tsx
import { muted, rule } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const widgetCard = `flex items-center gap-3 rounded-lg border p-2 ${rule}`;
const art =
  "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400";

/** One small card of the home page: a picture, a label and two lines. */
export default function Widget({
  picture,
  label,
  title,
  detail,
  noSnippet,
  wrap,
  className,
  children,
}: {
  picture: React.ReactNode;
  label: React.ReactNode;
  title: React.ReactNode;
  detail?: React.ReactNode;
  // Keep the text out of search result snippets (the live location).
  noSnippet?: boolean;
  // Show long text on more lines and do not cut it off.
  wrap?: boolean;
  className?: string;
  // More content that is not in the card itself, such as a popup.
  children?: React.ReactNode;
}) {
  const line = wrap ? "text-pretty wrap-break-word" : "truncate";
  return (
    <li className={cn(widgetCard, className)}>
      {/* Google reads data-nosnippet only on a div, a span or a section. */}
      <div className="contents" data-nosnippet={noSnippet ? "" : undefined}>
        <div className={art}>{picture}</div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className={`flex items-center gap-1.5 text-xs ${muted}`}>
            {label}
          </span>
          <span className={`text-lg leading-snug ${line}`}>{title}</span>
          {detail && (
            <span className={`text-sm ${line} ${muted}`}>{detail}</span>
          )}
        </div>
        {children}
      </div>
    </li>
  );
}
