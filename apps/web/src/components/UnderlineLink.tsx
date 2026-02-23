import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function UnderlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <motion.a
      href={href}
      className="relative inline-flex items-center gap-2 text-sm font-semibold text-white"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <span>{children}</span>
      <motion.span
        className="absolute left-0 -bottom-1 h-px w-full bg-gradient-to-r from-white to-gold-400"
        variants={{ rest: { scaleX: 0, originX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      />
    </motion.a>
  );
}

