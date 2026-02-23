import { motion, useMotionValue, useSpring } from "framer-motion";
import { type MouseEvent, type ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
};

export function MagneticButton({ href, children }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.25);
    y.set(dy * 0.25);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <a
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-ink-950 shadow-[0_10px_50px_rgba(255,77,90,0.35)]"
      style={{ backgroundImage: "var(--cta-grad)" }}
    >
      <motion.span
        style={{ x: springX, y: springY }}
        className="relative flex items-center gap-2"
        transition={{ type: "spring" }}
      >
        {children}
        <motion.span
          className="h-6 w-6 rounded-full bg-ink-950/15 text-ink-950"
          initial={{ scale: 0.8, opacity: 0.7 }}
          whileHover={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        />
      </motion.span>
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/40 via-transparent to-white/20 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />
    </a>
  );
}
