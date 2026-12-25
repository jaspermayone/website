// How the skill decides where to look. Lines use currentColor, so the
// diagram follows the light and dark themes.
const green = "#4c6b57";
const pink = "#ed68ab";

interface BoxProps {
  x: number;
  y: number;
  w: number;
  label: string;
  fill?: string;
  dashed?: boolean;
}

const Box = ({ x, y, w, label, fill, dashed }: BoxProps) => (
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
      strokeDasharray={dashed ? "5 4" : undefined}
    />
    <text
      x={x + w / 2}
      y={y + 27}
      textAnchor="middle"
      fontSize={14}
      fontWeight={fill ? 600 : 400}
      fill={fill ? "#151922" : "currentColor"}
    >
      {label}
    </text>
  </g>
);

export const flowDiagramLabel =
  "How the skill finds a link. It reads the caption of the reel and asks who made the thing. If someone else made it, the skill searches for the original and usually finds it. If the creator made it, the skill checks the bio and the cross-posts and often reports that it is not public.";

// The props for a standalone SVG file, which has no page CSS: a namespace,
// a fixed size, the text colour of the light theme and a font by name.
const standaloneProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 1160,
  height: 560,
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
    viewBox="0 0 580 280"
    role="img"
    aria-label={flowDiagramLabel}
    {...(standalone ? standaloneProps : pageProps)}
  >
    {standalone && <rect width="100%" height="100%" fill="#ffffff" />}
    <defs>
      <marker
        id="flow-arrow"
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

    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      markerEnd="url(#flow-arrow)"
    >
      {/* top row */}
      <path d="M120,32 H148" />
      <path d="M330,32 H358" />
      {/* trunk from the question to the two branches */}
      <path d="M465,54 V80 H110 V104" />
      <path d="M110,80 H16 V222 H32" />
      {/* branch rows */}
      <path d="M190,128 H218" />
      <path d="M420,128 H448" />
      <path d="M190,222 H218" />
      <path d="M420,222 H448" />
    </g>

    <Box x={10} y={10} w={110} label="the reel" />
    <Box x={150} y={10} w={180} label="read the caption" />
    <Box x={360} y={10} w={210} label="who made the thing?" dashed />

    <Box x={34} y={106} w={156} label="someone else" />
    <Box x={220} y={106} w={200} label="search for the original" />
    <Box x={450} y={106} w={120} label="found" fill={green} />
    <text
      x={320}
      y={170}
      textAnchor="middle"
      fontSize={12}
      fill="currentColor"
      opacity={0.7}
    >
      usually one search
    </text>

    <Box x={34} y={200} w={156} label="the creator" />
    <Box x={220} y={200} w={200} label="bio, cross-posts, reels" />
    <Box x={450} y={200} w={120} label="not public" fill={pink} />
    <text
      x={320}
      y={264}
      textAnchor="middle"
      fontSize={12}
      fill="currentColor"
      opacity={0.7}
    >
      often only in the DM, so it says so fast
    </text>
  </svg>
);

// The same diagram in a tall layout for a narrow screen.
const TallDiagram = () => (
  <svg
    viewBox="0 0 300 410"
    role="img"
    aria-label={flowDiagramLabel}
    className="mx-auto w-full max-w-[340px] text-zinc-700 sm:hidden dark:text-zinc-300"
    style={{ fontFamily: "var(--font-balgin), sans-serif" }}
  >
    <defs>
      <marker
        id="flow-arrow-tall"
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

    <g
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      markerEnd="url(#flow-arrow-tall)"
    >
      <path d="M150,54 V72" />
      <path d="M150,118 V136" />
      {/* split into the two branches */}
      <path d="M150,182 V204 H75 V224" />
      <path d="M150,204 H225 V224" />
      <path d="M75,270 V288" />
      <path d="M75,334 V352" />
      <path d="M225,270 V288" />
      <path d="M225,334 V352" />
    </g>

    <Box x={75} y={10} w={150} label="the reel" />
    <Box x={50} y={74} w={200} label="read the caption" />
    <Box x={40} y={138} w={220} label="who made the thing?" dashed />

    <Box x={5} y={226} w={140} label="someone else" />
    <Box x={5} y={290} w={140} label="find the original" />
    <Box x={5} y={354} w={140} label="found" fill={green} />

    <Box x={155} y={226} w={140} label="the creator" />
    <Box x={155} y={290} w={140} label="bio, cross-posts" />
    <Box x={155} y={354} w={140} label="not public" fill={pink} />
  </svg>
);

const FlowDiagram = () => (
  <>
    <WideDiagram />
    <TallDiagram />
  </>
);

export default FlowDiagram;
