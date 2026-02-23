import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative flex items-center gap-3">
            <span className="text-lg font-[750] tracking-[0.2em] text-pearl-50">SKYLITE</span>
            <motion.div
              className="h-2 w-24 overflow-hidden rounded-full bg-white/10"
              initial={{ scaleX: 0.4 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <motion.div
                className="h-full w-full bg-gradient-to-r from-gold-500 to-white"
                animate={{ x: ["-80%", "80%"] }}
                transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

