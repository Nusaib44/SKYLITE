import { Suspense, useMemo, useRef, useState, type PointerEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { HeroVisual } from "./HeroVisual";
import { MagneticButton } from "./MagneticButton";
import { ParallaxField } from "./ParallaxField";
import { UnderlineLink } from "./UnderlineLink";
import { Particles } from "./Particles";
import kitchenImg from "../assets/images/kitchen.png";
import constructionImg from "../assets/images/construction.png";
import brandingImg from "../assets/images/branding.png";

export function Hero() {
  const [lightDir, setLightDir] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const headline = useMemo(() => "Strong Foundations for Spaces and Brands.".split(""), []);
  const subtext = "Complete solutions in kitchen interiors, construction, auditing, distribution, and branding—all under one roof.";

  const badgeOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.25]);

  const handlePointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setLightDir({ x: (x - 0.5) * 2, y: (y - 0.5) * 2 });
  };

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointer}
      className="relative isolate mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-24 text-center"
    >
      <ParallaxField progress={scrollYProgress} />
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <motion.div
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40"
          style={{ opacity: badgeOpacity }}
        >
          <span className="flex h-1 w-1 rounded-full bg-accent animate-pulse" />
          Multi-Industry Infrastructure
        </motion.div>

        <h1 className="text-6xl font-[900] leading-[0.9] tracking-tighter text-white md:text-[10rem]">
          STRONG<br />FOUNDATIONS.
        </h1>
        <div className="mt-8 flex flex-col items-center justify-center gap-6 md:flex-row">
          <p className="max-w-[280px] text-xs font-bold uppercase tracking-[0.2em] text-white/40 md:text-left">
             For Spaces and Brands. Since 1998.
          </p>
        </div>

        <motion.p
          className="mx-auto mt-10 max-w-2xl text-lg font-medium leading-relaxed text-white/50 md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          {subtext}
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1.2, duration: 0.8 }}
           className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <MagneticButton href="https://skylitegroup.in/contact-us/">
            <span className="inline-block px-10 py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] rounded-full hover:scale-105 active:scale-95 transition-transform cursor-pointer">
               Get In Touch
            </span>
          </MagneticButton>
          <div className="flex items-center">
            <UnderlineLink href="https://skylitegroup.in/">
               Our Vision
            </UnderlineLink>
          </div>
        </motion.div>
      </motion.div>

      {/* Structured Visual Grid - Wydex Style */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-24 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3"
      >
        <div className="wydex-card aspect-[4/5] overflow-hidden">
          <img
            src={kitchenImg}
            alt="KAV Kitchens"
            className="h-full w-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
          />
        </div>
        <div className="wydex-card aspect-[4/5] overflow-hidden md:translate-y-12">
          <img
            src={constructionImg}
            alt="Zodiac Construction"
            className="h-full w-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
          />
        </div>
        <div className="wydex-card aspect-[4/5] overflow-hidden">
          <img
            src={brandingImg}
            alt="SkyLite Brands"
            className="h-full w-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
          />
        </div>
      </motion.div>
    </section>
  );
}
