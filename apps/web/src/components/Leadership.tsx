import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMemo } from "react";

type Leader = {
  name: string;
  title: string;
  bio: string;
  decade: string;
};

const leaders: Leader[] = [
  {
    name: "Elena Marlowe",
    title: "Founder & Executive Creative Director",
    bio: "Architected cinematic launches for Fortune 50 brands; blends film craft with growth rigor.",
    decade: "2015"
  },
  {
    name: "Rahul Das",
    title: "Chief Strategy Officer",
    bio: "Ex-global media lead; built integrated performance frameworks across 22 markets.",
    decade: "2017"
  },
  {
    name: "Nova Chen",
    title: "VP, Data & Automation",
    bio: "Created predictive spend models and attribution pipelines; reduces latency to insight to hours.",
    decade: "2019"
  }
];

const milestones = [
  { year: "2016", event: "First multi-market growth spine deployed" },
  { year: "2019", event: "Cinematic Division formalized; filmic + performance fusion" },
  { year: "2022", event: "AI-assisted media pacing rolled out across portfolios" },
  { year: "2025", event: "Enterprise observability suite launched to clients" }
];

const marqueeItems = ["Trusted by ambitious brands", "Operator-grade leadership", "Cinematic + performance", "Global launches"];

export function Leadership() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 pb-32">
      <div className="mb-20 text-center">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-4"
        >
          Governance
        </motion.div>
        <h2 className="text-4xl font-[800] tracking-tighter text-white md:text-7xl">Executive Board</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {leaders.map((leader, idx) => (
          <motion.div
            key={leader.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="wydex-card p-10 group"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-6">
               {leader.decade}
            </div>
            <h3 className="text-2xl font-[800] tracking-tighter text-white group-hover:text-accent transition-colors">
               {leader.name}
            </h3>
            <div className="mt-2 text-sm font-bold uppercase tracking-widest text-white/30">
               {leader.title}
            </div>
            <p className="mt-8 text-sm font-medium leading-relaxed text-white/40">
               {leader.bio}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 wydex-card p-10 bg-white/[0.01]">
         <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-8">Evolution</div>
         <div className="grid gap-8 md:grid-cols-4">
            {milestones.map((m) => (
               <div key={m.year}>
                  <div className="text-xl font-[900] tracking-tighter text-white mb-2">{m.year}</div>
                  <p className="text-xs font-medium text-white/40 leading-relaxed">{m.event}</p>
               </div>
            ))}
         </div>
      </div>
    </section>
  );
}
