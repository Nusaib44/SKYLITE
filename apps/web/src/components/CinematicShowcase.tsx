import { motion } from "framer-motion";

const cards = [
  {
    id: "KAV Kitchen",
    title: "Culinary Spaces",
    desc: "Bespoke kitchen and wardrobe engineering for premium residences.",
    tone: "crimson"
  },
  {
    id: "Zodiac Design",
    title: "Living Structures",
    desc: "Crafting personalized homes that reflect modern lifestyles.",
    tone: "blue"
  },
  {
    id: "SkyLite Brands",
    title: "Visual Identity",
    desc: "Strategic brand building and unique identity development.",
    tone: "navy"
  }
];

export function CinematicShowcase() {
  return (
    <section className="relative z-10 py-32 bg-black border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-4"
          >
             Portfolio
          </motion.div>
          <h2 className="text-4xl font-[800] tracking-tighter text-white md:text-8xl">Selected Works</h2>
          <p className="mt-8 mx-auto max-w-2xl text-lg font-medium text-white/40">
            A showcase of precision execution across physical and digital environments.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="wydex-card group relative aspect-[4/5] overflow-hidden"
            >
              <div className="absolute inset-x-0 bottom-0 z-20 p-10 pt-24 bg-gradient-to-t from-black via-black/90 to-transparent">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">
                    {card.id}
                 </div>
                 <h3 className="text-2xl font-[800] tracking-tighter text-white group-hover:text-accent transition-colors">
                    {card.title}
                 </h3>
                 <p className="mt-4 text-xs font-medium text-white/40 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    {card.desc}
                 </p>
              </div>
              
              <div
                className={`absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 ${
                   card.tone === "crimson" ? "bg-accent/20" : "bg-white/5"
                }`}
              />
              
              <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="h-8 w-8 rounded-full border border-white/20 flex items-center justify-center text-white text-xs">
                    →
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
