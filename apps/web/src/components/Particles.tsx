import { useMemo } from "react";

export function Particles({ density = 30 }: { density?: number }) {
  const points = useMemo(
    () =>
      Array.from({ length: density }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.2
      })),
    [density]
  );

  return (
    <div className="pointer-events-none absolute inset-0">
      {points.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            filter: "drop-shadow(0 0 8px rgba(255,77,90,0.6))"
          }}
        />
      ))}
    </div>
  );
}

