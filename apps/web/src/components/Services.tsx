import { motion } from "framer-motion";
import { UnderlineLink } from "./UnderlineLink";
import kitchenImg from "../assets/images/kitchen.png";
import constructionImg from "../assets/images/construction.png";
import logisticsImg from "../assets/images/logistics.png";
import brandingImg from "../assets/images/branding.png";

type Tier = {
  id: string;
  name: string;
  level: string;
  summary: string;
  points: string[];
  tone?: "light" | "cinematic"; // Made optional as it's not present in all new tiers
  image: string; // Added new property
};

const tiers: Tier[] = [
  {
    id: "kav",
    name: "KAV Kitchen India",
    level: "Interiors",
    summary:
      "Precision Meets Elegance : Kitchen & Wardrobe Solutions - Tailored for Modern India.",
    points: ["Modern Lifestyles", "Intelligent Design", "Bespoke Wardrobes"],
    tone: "cinematic",
    image: kitchenImg
  },
  {
    id: "fenix",
    name: "Fenix Distributors",
    level: "Logistics",
    summary:
      "Efficient Distribution Network, ensuring that the full spectrum of KAV products reaches every corner of Kerala.",
    points: ["Statewide Coverage", "Network Efficiency", "Supply Chain Mastery"],
    image: logisticsImg
  },
  {
    id: "zodiac",
    name: "Zodiac Design",
    level: "Construction",
    summary:
      "We don't just built homes - we craft personalized spaces that reflect your lifestyle.",
    points: ["Architectural Excellence", "Personalized Spaces", "Smarter Developments"],
    image: constructionImg
  },
  {
    id: "skymodu",
    name: "SkyModu Marketing",
    level: "Strategic",
    summary:
      "Strategically marketing & distributing a wide range of products for living.",
    points: ["Multi-Brand Supply", "Market Penetration", "Dynamic Execution"],
    image: logisticsImg
  },
  {
    id: "brands",
    name: "SkyLite Brands",
    level: "Branding",
    summary:
      "Unique brand identity development, positioning, and long-term brand building.",
    points: ["Creative Strategy", "Market Positioning", "Identity Systems"],
    image: brandingImg
  }
];

export function Services() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 pb-32 pt-16">
      <div className="mb-20 text-center">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-4"
        >
          Core Ecosystem
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-[800] tracking-tighter text-white md:text-7xl"
        >
          Strategic Ventures
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 mx-auto max-w-2xl text-lg font-medium text-white/40"
        >
          A diversified portfolio of industry-leading firms, operating with a shared vision of precision, quality, and market scale.
        </motion.p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tiers.map((tier, idx) => {
          const isCinematic = tier.tone === "cinematic";
          return (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className={`wydex-card group relative flex flex-col p-10 ${
                isCinematic ? "border-accent/30 shadow-[0_0_50px_rgba(230,57,70,0.03)]" : ""
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">
                    {tier.level}
                  </span>
                   {isCinematic && (
                    <span className="h-1 w-1 rounded-full bg-accent animate-pulse" />
                  )}
                </div>
                
                <h3 className="text-2xl font-[800] tracking-tighter text-white group-hover:text-accent transition-colors">
                  {tier.name}
                </h3>
                
                <p className="mt-6 text-sm font-medium leading-relaxed text-white/40 group-hover:text-white/60 transition-colors">
                  {tier.summary}
                </p>

                <div className="mt-10 space-y-4">
                  {tier.points.map((point) => (
                    <div key={point} className="flex items-center gap-4 text-[11px] font-medium text-white/30">
                      <div className="h-px w-4 bg-white/10" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/5">
                 <UnderlineLink href="https://skylitegroup.in/contact-us/">
                    Inquire →
                 </UnderlineLink>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
