import { motion } from "framer-motion";
import { Hero } from "../components/Hero";
import { Navbar } from "../components/Navbar";
import { Narrative } from "../components/Narrative";
import { Services } from "../components/Services";
import { CinematicShowcase } from "../components/CinematicShowcase";
import { Authority } from "../components/Authority";
import { Leadership } from "../components/Leadership";
import { Funnel } from "../components/Funnel";
import { Footer } from "../components/Footer";
import { BrandMarquee } from "../components/BrandMarquee";

export function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Hero />
        <BrandMarquee />
        <Narrative />
        <Services />
        <CinematicShowcase />
        <Authority />
        <Leadership />
        <section className="relative z-10 mx-auto max-w-7xl px-6 pb-40">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Designing Spaces",
                body: "Engineered kitchen interiors and bespoke wardrobe solutions tailored for modern India.",
              },
              {
                title: "Building Structures",
                body: "Architectural precision and quality construction services that transform lifestyle visions into reality.",
              },
              {
                title: "Growing Brands",
                body: "Strategic marketing and unique brand identity development driving statewide market execution.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="wydex-card p-10"
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4">{c.title}</div>
                <p className="text-sm font-medium leading-relaxed text-white/40">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </motion.main>
      <Funnel />
      <Footer />
    </div>
  );
}
