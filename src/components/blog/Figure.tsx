import { ReactNode } from "react";

interface FigureProps {
  caption: string;
  children: ReactNode;
}

// A graphic with a caption. Wide graphics scroll sideways on a small screen.
const Figure = (props: FigureProps) => {
  const { caption, children } = props;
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
