import { motion } from "framer-motion";
import { UnderlineLink } from "./UnderlineLink";

export function Cinematic404() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_50%_40%,rgba(200,164,93,0.16),transparent_60%),radial-gradient(820px_520px_at_15%_40%,rgba(119,216,255,0.14),transparent_60%)]" />
      <div className="grain-overlay" />
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="text-sm uppercase tracking-[0.3em] text-white/60">Cinematic cut</div>
        <div className="mt-4 text-6xl font-[800] tracking-tight text-pearl-50">404</div>
        <p className="mt-3 text-white/70">This scene didn't make the final edit.</p>
        <div className="mt-6 flex justify-center gap-4">
          <UnderlineLink href="/">Back to main reel</UnderlineLink>
          <UnderlineLink href="#contact">Start a project</UnderlineLink>
        </div>
      </motion.div>
    </div>
  );
}

