// How a topic moves through git.git: seen, next, master, then a release.
// Lines use currentColor, so the diagram follows the light and dark themes.
const green = "#56ba8e";

interface StepProps {
  x: number;
  y: number;
  w: number;
  name: string;
  note: string;
  fill?: string;
}

const Step = ({ x, y, w, name, note, fill }: StepProps) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={44}
      rx={12}
      fill={fill ?? "none"}
      stroke={fill ?? "currentColor"}
      strokeWidth={1.5}
    />
    <text
      x={x + w / 2}
      y={y + 27}
      textAnchor="middle"
      fontSize={14}
      fontWeight={600}
      fill={fill ? "#151922" : "currentColor"}
    >
      {name}
    </text>
    <text
      x={x + w / 2}
      y={y + 66}
      textAnchor="middle"
      fontSize={12}
      fill="currentColor"
      opacity={0.7}
    >
      {note}
    </text>
  </g>
);

export const branchFlowLabel =
  "How a topic gets into Git. Junio puts it on seen, where it is built and tested. When he takes it, it goes to next, where people use it for about a week. Then it goes to master, and it ships in the next release. This series went to next on December 6 and to master on December 24, after the Git 2.98 release.";

const arrow = (id: string) => (
  <defs>
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
    >
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
    </marker>
  </defs>
);

// The props for a standalone SVG file, which has no page CSS: a namespace,
// a fixed size, the text colour of the light theme and a font by name.
const standaloneProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 1160,
  height: 160,
  color: "#3f3f46",
  fontFamily: "Balgin Text, sans-serif",
};

const pageProps = {
  className:
    "mx-auto hidden w-full max-w-[640px] text-zinc-700 sm:block dark:text-zinc-300",
  style: { fontFamily: "var(--font-balgin), sans-serif" },
};

interface WideDiagramProps {
  standalone?: boolean; // for the PNG in the blog feeds
}

export const WideDiagram = ({ standalone = false }: WideDiagramProps) => (
  <svg
    viewBox="0 -4 580 80"
    role="img"
    aria-label={branchFlowLabel}
    {...(standalone ? standaloneProps : pageProps)}
  >
    {standalone && <rect y={-4} width="100%" height="100%" fill="#ffffff" />}
    {arrow("branch-arrow")}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      markerEnd="url(#branch-arrow)"
    >
      <path d="M125,22 H153" />
      <path d="M275,22 H303" />
      <path d="M425,22 H453" />
    </g>
    <Step x={5} y={0} w={120} name="seen" note="built and tested" />
    <Step x={155} y={0} w={120} name="next" note="Dec 6, in use" />
    <Step
      x={305}
      y={0}
      w={120}
      name="master"
      note="merged Dec 24"
      fill={green}
    />
    <Step x={455} y={0} w={120} name="release" note="Git 2.99" />
  </svg>
);

// The same diagram as a column for a narrow screen.
const TallDiagram = () => (
  <svg
    viewBox="0 -4 220 360"
    role="img"
    aria-label={branchFlowLabel}
    className="mx-auto w-full max-w-[240px] text-zinc-700 sm:hidden dark:text-zinc-300"
    style={{ fontFamily: "var(--font-balgin), sans-serif" }}
  >
    {arrow("branch-arrow-tall")}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      markerEnd="url(#branch-arrow-tall)"
    >
      <path d="M110,74 V92" />
      <path d="M110,168 V186" />
      <path d="M110,262 V280" />
    </g>
    <Step x={50} y={0} w={120} name="seen" note="built and tested" />
    <Step x={50} y={94} w={120} name="next" note="Dec 6, in use" />
    <Step
      x={50}
      y={188}
      w={120}
      name="master"
      note="merged Dec 24"
      fill={green}
    />
    <Step x={50} y={282} w={120} name="release" note="Git 2.99" />
  </svg>
);

const BranchFlow = () => (
  <>
    <WideDiagram />
    <TallDiagram />
  </>
);

export default BranchFlow;
