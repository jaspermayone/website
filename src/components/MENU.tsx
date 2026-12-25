// components/MENU.tsx
import Masthead from "@/components/Masthead";

interface MENUProps {
  pageFirstWord: string;
  pageSecondWord?: string;
  pageThirdWord?: string;
  color?: string;
  disableSquig?: boolean;
  // false hides the title row (a blog post has its own heading).
  showTitle?: boolean;
  // "p" when the page has its own h1.
  titleAs?: "h1" | "p";
  /** @deprecated The v6 header has no pill background. */
  addBackground?: boolean;
}

/**
 * The header of every page but the home page: the masthead in the page
 * column, with the page title below it.
 */
const MENU = (props: MENUProps) => {
  const {
    pageFirstWord,
    pageSecondWord,
    pageThirdWord,
    color,
    disableSquig,
    titleAs,
    showTitle,
  } = props;
  const title = [pageFirstWord, pageSecondWord, pageThirdWord]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-5 sm:px-8">
      <Masthead
        title={title}
        titleAs={titleAs}
        showTitle={showTitle}
        color={color}
        squiggle={!disableSquig}
      />
    </div>
  );
};

export default MENU;
