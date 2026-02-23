import { useMemo, useRef, useState } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import headquartersImg from "../assets/images/construction.png";

type Section = {
  title: string;
  heading: string;
  body: string;
  pill: string;
  highlight?: string;
};

const sections: Section[] = [
  {
    title: "The Problem with Modern Marketing",
    heading: "Channels have multiplied, but clarity hasn't.",
    body: "Enterprise teams drown in fragmented tools, siloed data, and campaigns that don't compound. SKYLITE rebuilds the operating system of growth.",
    pill: "01 / Diagnose",
    highlight: "fragmented tools"
  },
  {
    title: "Our Infrastructure Model",
    heading: "A composable growth spine engineered for speed.",
    body: "We architect a single source of truth: clean data, modular services, shared telemetry. Every launch rides the same reliable rails.",
    pill: "02 / Architect",
    highlight: "composable growth spine"
  },
  {
    title: "Growth + Media + Strategy Integration",
    heading: "Creative, capital, and code in one control room.",
    body: "Media buying, experimentation, and narrative design run as one loop. We orchestrate full-funnel momentum with cinematic craft.",
    pill: "03 / Integrate",
    highlight: "one control room"
  },
  {
    title: "Why Enterprises Choose Us",
    heading: "Operator-grade rigor with director-level polish.",
    body: "We ship dashboards your CFO trusts and experiences your CMO admires. Outcomes are audited, measured, and visually iconic.",
    pill: "04 / Prove",
    highlight: "director-level polish"
  }
];

const counters = [
  { label: "Markets launched", value: 18 },
  { label: "Avg. lift in ROAS", value: 42, suffix: "%" },
  { label: "Data latency reduced", value: 63, suffix: "%" }
];

export function Narrative() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 py-40 border-t border-white/5">
      <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="relative aspect-square overflow-hidden wydex-card"
        >
          <img 
            src={headquartersImg} 
            alt="SkyLite Group Headquarters"
            className="h-full w-full object-cover opacity-60 hover:opacity-100 transition-opacity duration-1000"
          />
          <div className="absolute bottom-10 left-10 z-20">
             <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">Founder</div>
             <div className="text-2xl font-[900] tracking-tighter text-white">Salih Muhammed</div>
          </div>
        </motion.div>

        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-6">The Evolution</div>
            <h2 className="text-4xl font-[800] tracking-tighter text-white md:text-6xl mb-8">
               Mastering the Art of Integration.
            </h2>
            <p className="text-lg font-medium leading-relaxed text-white/40">
               Founded by Salih Muhammed, SkyLite Group evolved from the distribution of KAV products into a multi-sector powerhouse. Through Fenix Distributors, Zodiac Designs, and SkyModu, we bridge the gap between physical infrastructure and digital influence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 border-l border-accent/30 bg-white/[0.01]"
          >
             <p className="text-xl font-[600] italic leading-relaxed text-white/60">
                "Across every industry we touch, our goal is to set the benchmark for what it means to lead a truly integrated, national brand."
             </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
             <div>
                <div className="text-3xl font-[900] tracking-tighter text-white">2026</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mt-2">National Presence Planned</div>
             </div>
             <div>
                <div className="text-3xl font-[900] tracking-tighter text-white">5+</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mt-2">Strategic Ventures</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NarrativeCard({ section, index }: { section: Section; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px", once: false });

  return (
    <motion.article
      ref={ref}
      className="relative isolate flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-8 shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
      initial={{ opacity: 0.2, y: 30 }}
      animate={{ opacity: inView ? 1 : 0.4, y: inView ? 0 : 20 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="mb-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-white/70">
        <span className="rounded-full border border-white/15 px-3 py-1">{section.pill}</span>
        <span className="h-px w-8 bg-white/20" />
        <span className="text-white/60">{section.title}</span>
      </div>
      <MaskedHeading text={section.heading} active={inView} delay={index * 0.1} />
      <p className="mt-4 text-sm leading-relaxed text-white/75">{section.body}</p>

      {index === sections.length - 1 && (
        <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-white/75 md:grid-cols-3">
          {counters.map((c, i) => (
            <Counter key={c.label} label={c.label} value={c.value} suffix={c.suffix} delay={0.15 * i} />
          ))}
        </div>
      )}

      <motion.div
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-white/8 via-transparent to-white/3 opacity-0"
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      />
    </motion.article>
  );
}

function MaskedHeading({ text, active, delay = 0 }: { text: string; active: boolean; delay?: number }) {
  const words = useMemo(() => text.split(" "), [text]);
  return (
    <div className="overflow-hidden">
      <motion.div className="text-2xl font-[650] leading-snug text-pearl-50 md:text-3xl">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block pr-2"
            initial={{ y: "120%", clipPath: "inset(0 0 100% 0)" }}
            animate={
              active
                ? { y: "0%", clipPath: "inset(0 0 0% 0)" }
                : { y: "120%", clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ delay: delay + i * 0.05, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

function Counter({
  label,
  value,
  suffix = "",
  delay = 0
}: {
  label: string;
  value: number;
  suffix?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  return (
    <div ref={ref} className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
      <div className="text-lg font-semibold text-pearl-50">
        <AnimatedNumber value={value} active={inView} delay={delay} />
        <span className="text-sm text-gold-400">{suffix}</span>
      </div>
      <div className="text-xs uppercase tracking-[0.14em] text-white/60">{label}</div>
    </div>
  );
}

function AnimatedNumber({ value, active, delay = 0 }: { value: number; active: boolean; delay?: number }) {
  const progress = useSpring(active ? 1 : 0, { stiffness: 60, damping: 12 });
  const number = useTransform(progress, [0, 1], [0, value]);
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(number, "change", (v) => {
    setDisplay(Math.round(v));
  });

  return (
    <motion.span
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: active ? 1 : 0.4, y: active ? 0 : 6 }}
      transition={{ delay, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {display}
    </motion.span>
  );
}
