// The shared classes of the v6 design. A page takes its look from these, so
// one change here changes the whole site.

// An action link in running text: green, with the wavy underline.
export const link =
  "text-[#4c6b57] underline decoration-wavy decoration-1 underline-offset-4 transition-colors hover:text-[#34493c] dark:text-[#8fb09b] dark:hover:text-[#b5cdbd]";
// A title that is a link: the colour says so, without the wave.
export const titleLink =
  "text-[#4c6b57] transition-colors hover:text-[#34493c] dark:text-[#8fb09b] dark:hover:text-[#b5cdbd]";
// Secondary text: dates, kinds, captions.
export const muted = "text-zinc-600 dark:text-zinc-400";
// Body text that is one step softer than the page colour.
export const soft = "text-zinc-700 dark:text-zinc-300";
// The colour of every thin dividing line. Add border-t, border-b or border-l.
export const rule = "border-zinc-300 dark:border-zinc-700";
// The heading of a section of a page.
export const sectionTitle = "text-xl leading-tight tracking-[-0.02em]";
