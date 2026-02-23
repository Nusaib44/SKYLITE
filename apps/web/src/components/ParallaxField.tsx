import { motion, type MotionValue, useTransform } from "framer-motion";

type Layer = {
  className: string;
  offset: number;
  blur?: number;
  opacity?: number;
};

type Props = {
  progress: MotionValue<number>;
};

const layers: Layer[] = [
  {
    className: "bg-gradient-to-r from-gold-400/18 via-transparent to-indigo-500/16",
    offset: -80,
    blur: 40,
    opacity: 0.9
  },
  {
    className: "bg-gradient-to-br from-white/8 via-white/2 to-transparent",
    offset: -40,
    blur: 18,
    opacity: 0.6
  },
  {
    className: "bg-[radial-gradient(circle_at_30%_40%,rgba(119,216,255,0.25),transparent_45%)]",
    offset: -20,
    blur: 0,
    opacity: 1
  }
];

export function ParallaxField({ progress }: Props) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {layers.map((layer, i) => {
        const translateY = useTransform(progress, [0, 1], [layer.offset, layer.offset * 0.4]);
        const opacity = useTransform(progress, [0, 1], [layer.opacity ?? 1, (layer.opacity ?? 1) * 0.8]);
        return (
          <motion.div
            key={i}
            className={`absolute inset-[-10%] ${layer.className}`}
            style={{ y: translateY, opacity, filter: layer.blur ? `blur(${layer.blur}px)` : undefined }}
          />
        );
      })}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        style={{ scale: useTransform(progress, [0, 1], [1.08, 1.15]), opacity: useTransform(progress, [0, 1], [0.7, 0.4]) }}
      />
    </div>
  );
}

