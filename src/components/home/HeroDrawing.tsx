/**
 * The room behind the figure, drawn as a plan in progress. It stands for the company's
 * fields: the room (interior), the hanging sign, the screen on the wall, the print marks.
 */
export function HeroDrawing({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 640 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="var(--color-steel)"
      strokeWidth="1.5"
      className={`draw ${className}`}
    >
      {/* room */}
      <path pathLength={1} d="M150 210H500V640H150Z" />
      <path pathLength={1} d="M150 210L-60 20M500 210L1000 -265M150 640L-60 850M500 640L1000 1165" />
      {/* hanging sign */}
      <path pathLength={1} d="M58 128V236M58 236H112V372H58Z" />
      {/* screen */}
      <path pathLength={1} d="M530 300L620 268V470L530 446ZM530 322L620 292" />
      {/* print registration mark */}
      <path pathLength={1} d="M588 132a16 16 0 1 0 .01 0M588 118v60M558 148h60" />
    </svg>
  );
}
