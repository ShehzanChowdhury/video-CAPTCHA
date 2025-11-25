import { shapePaths, tintStyles } from "../constants";

export default function WatermarkShape({ shape, tint }) {
  const geometry = shapePaths[shape];
  const tintClass = tintStyles[tint];

  return (
    <svg viewBox={geometry.viewBox} className={`h-12 w-12 ${tintClass}`}>
      {geometry.element}
    </svg>
  );
}
