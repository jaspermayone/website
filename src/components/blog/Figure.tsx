import { ReactNode } from "react";

interface FigureProps {
  caption: string;
  children: ReactNode;
  feed?: boolean;
}

// A graphic with a caption. Wide graphics scroll sideways on a small screen.
// With `feed`, it renders plain HTML with no styles for the blog feeds.
const Figure = (props: FigureProps) => {
  const { caption, children, feed } = props;
  if (feed) {
    return (
      <figure>
        {children}
        <figcaption>
          <em>{caption}</em>
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="my-10">
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 p-4 sm:p-6 dark:border-zinc-700">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-sm text-zinc-500 italic dark:text-zinc-400">
        {caption}
      </figcaption>
    </figure>
  );
};

export default Figure;
