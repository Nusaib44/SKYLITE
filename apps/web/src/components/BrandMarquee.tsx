import { useMemo } from "react";
import { motion } from "framer-motion";

const brands = [
  "KAV KITCHEN INDIA",
  "FENIX DISTRIBUTORS",
  "ZODIAC DESIGN & DEVELOPERS",
  "SKYMODU MARKETING",
  "SKYLITE BRAND SOLUTIONS",
  "KAV KITCHEN INDIA",
  "FENIX DISTRIBUTORS",
  "ZODIAC DESIGN & DEVELOPERS",
  "SKYMODU MARKETING",
  "SKYLITE BRAND SOLUTIONS",
];

export function BrandMarquee() {
  const items = useMemo(() => brands.concat(brands), []);
  return (
    <section className="relative z-10 border-y border-white/5 bg-black py-12">
      <div className="marquee-mask overflow-hidden">
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {items.map((brand, idx) => (
            <div
              key={brand + idx}
              className="mx-16 text-3xl font-[900] tracking-tighter text-white/10"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

