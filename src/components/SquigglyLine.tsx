import { FC } from "react";

interface SquigglyLineProps {
  height?: string | number;
  color?: string;
  className?: string;
  frequency?: number;
  amplitude?: number;
  strokeWidth?: number;
}

const round = (n: number) => Number(n.toFixed(4));

/**
 * The path of `frequency` full waves. Each wave is 1 unit wide, so the
 * viewBox is `frequency` units wide and the browser stretches it to the
 * element. The path does not depend on the screen width, so the server
 * renders it and the client needs no JavaScript for it.
 *
 * Each half wave is a quadratic curve, and `t` repeats it mirrored. That is
 * within 5% of the amplitude of a true sine (less than a pixel here), and it
 * keeps the path short: the 404 page draws 40 of these lines, and Next.js
 * sends that page in the payload of every page.
 */
function wavePath(frequency: number, amplitude: number): string {
  const halfWaves = Math.max(1, Math.round(frequency * 2));
  return `M0 0q.25 ${round(amplitude * 2)} .5 0${"t.5 0".repeat(halfWaves - 1)}`;
}

const SquigglyLine: FC<SquigglyLineProps> = ({
  height = "20",
  color = "#60A5FA",
  className = "",
  frequency = 25,
  amplitude = 1.2,
  strokeWidth = 2,
}) => {
  return (
    <svg
      width="100%"
      height={height}
      className={`overflow-visible ${className}`}
      preserveAspectRatio="none"
      viewBox={`0 -${amplitude * 1.5} ${frequency} ${amplitude * 3}`}
      style={{ maxWidth: "100%" }}
      aria-hidden="true"
    >
      <path
        d={wavePath(frequency, amplitude)}
        style={{
          stroke: color,
          strokeWidth: `${strokeWidth}px`,
          vectorEffect: "non-scaling-stroke",
          fill: "none",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        }}
      />
    </svg>
  );
};

export default SquigglyLine;
