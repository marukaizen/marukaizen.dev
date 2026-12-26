import "./Cube.scss";
import { useId } from "react";

function Cube({
  size = 48,
  floating = false,
  startColor = "#a065aa",
  endColor = "#00b29a",
  duration = 3,
  delay = 0,
  distance = 12,
  style,
}) {
  const gradientId = useId();

  return (
    <svg
      className={`cube${floating ? " cube--floating" : ""}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill="none"
      stroke={`url(#${gradientId})`}
      strokeWidth="1.5"
      strokeLinejoin="round"
      width={size}
      height={size}
      style={{
        "--cube-duration": `${duration}s`,
        "--cube-distance": `${distance}px`,
        "--cube-delay": `${delay}s`,
        ...style,
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={startColor} />
          <stop offset="100%" stopColor={endColor} />
        </linearGradient>
      </defs>
      <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" />
      <path d="M15 30 L50 50 L85 30 M50 50 V90" />
    </svg>
  );
}

export default Cube;
