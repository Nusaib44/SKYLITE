import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";

type Metric = { label: string; value: number; suffix?: string };

const metrics: Metric[] = [
  { label: "Years operating", value: 20, suffix: "+" },
  { label: "Clients served", value: 500, suffix: "+" },
  { label: "Accountancy clients", value: 200, suffix: "+" },
  { label: "Crypto/FCA approvals", value: 15, suffix: "+" }
];

const signals = [
  {
    title: "Accounting & Compliance",
    lines: ["Statutory filings on time", "GST/TDS tuned for accuracy", "Audit-ready finance desk"]
  },
  {
    title: "Crypto & Regulatory",
    lines: ["Exchange licensing guidance", "FCA-style risk controls", "Treasury + tax across chains"]
  }
];

export function Authority() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const bgShift = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={containerRef} className="relative z-10 mx-auto max-w-7xl overflow-hidden px-6 py-20">
      <div className="relative wydex-card p-10 md:p-16">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-4"
          >
             Enterprise Authority
          </motion.div>
          <h2 className="text-4xl font-[800] tracking-tighter text-white md:text-6xl">Industrial Precision.</h2>
          <p className="mt-6 max-w-2xl text-lg font-medium text-white/40">
            A diversified firm providing critical infrastructure and strategic solutions for the modern market.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {signals.map((s) => (
            <div key={s.title} className="wydex-card p-8 bg-white/[0.02]">
              <div className="text-xs font-bold uppercase tracking-widest text-white/60 mb-6">{s.title}</div>
              <div className="space-y-4">
                {s.lines.map((l) => (
                  <div key={l} className="flex items-center gap-4 text-sm font-medium text-white/40">
                    <div className="h-px w-4 bg-accent/30" />
                    {l}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="wydex-card p-8 bg-white/[0.01]">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-3">{m.label}</div>
              <div className="text-3xl font-[900] tracking-tighter text-white">
                {m.value}{m.suffix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
