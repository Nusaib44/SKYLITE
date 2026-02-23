import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Step = 0 | 1 | 2;

type FormState = {
  name: string;
  email: string;
  company: string;
  website: string;
  role: string;
  timeline: string;
  budget: string;
  goals: string;
  services: string[];
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  website: "",
  role: "",
  timeline: "",
  budget: "",
  goals: "",
  services: []
};

const serviceOptions = ["Launch", "Cinematic", "Performance", "CRO", "Data spine", "Full funnel"];

export function Funnel() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const canNext = useMemo(() => {
    if (step === 0) return form.name.trim().length > 1 && /\S+@\S+\.\S+/.test(form.email);
    if (step === 1) return form.company.trim().length > 1 && form.timeline.trim().length > 0;
    return form.goals.trim().length > 5;
  }, [form, step]);

  const update = (key: keyof FormState, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep = () => {
    const errs: Record<string, string> = {};
    if (step === 0) {
      if (form.name.trim().length < 2) errs.name = "Name needed";
      if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    }
    if (step === 1) {
      if (form.company.trim().length < 2) errs.company = "Company needed";
      if (!form.timeline.trim()) errs.timeline = "Timeline helps us plan";
    }
    if (step === 2) {
      if (form.goals.trim().length < 6) errs.goals = "Tell us the growth goal";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async () => {
    if (!validateStep()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "hero-funnel"
        })
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
    } catch (e) {
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(initialState);
    setStep(0);
    setErrors({});
    setStatus("idle");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-10 right-10 z-50 inline-flex items-center gap-4 rounded-full bg-white px-8 py-4 text-xs font-[900] uppercase tracking-[0.2em] text-black shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:scale-105 active:scale-95"
      >
        Start your build
        <span className="text-black/40">→</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-[94vw] max-w-4xl overflow-hidden rounded-3xl border border-white/12 bg-ink-900/85 p-6 md:p-8 shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="grain-overlay" />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.24em] text-white/60">High-conversion funnel</div>
                  <h3 className="text-2xl font-[700] text-pearl-50">Enterprise intake</h3>
                  <p className="text-sm text-white/65">Multi-step, animated, and tuned for qualified leads.</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">
                  ✕
                </button>
              </div>

              <div className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/60">
                {["Profile", "Scope", "Goals"].map((label, idx) => (
                  <div key={label} className="flex items-center gap-2">
                    <motion.div
                      className={`h-8 w-8 rounded-full border ${
                        idx <= step ? "border-gold-400 bg-gold-400/20 text-gold-100" : "border-white/20 text-white/50"
                      } flex items-center justify-center font-semibold`}
                      animate={{ scale: idx === step ? 1.05 : 1 }}
                    >
                      {idx + 1}
                    </motion.div>
                    <span className={idx === step ? "text-white" : "text-white/60"}>{label}</span>
                    {idx < 2 && <div className="h-px w-6 bg-white/15" />}
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div className="space-y-4">
                  <Persuasion />
                  <TrustBar />
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/5 p-5">
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <StepCard key="s0" title="Who are we collaborating with?">
                        <Field
                          label="Full name"
                          value={form.name}
                          onChange={(v) => update("name", v)}
                          error={errors.name}
                          placeholder="Elena Marlowe"
                        />
                        <Field
                          label="Work email"
                          value={form.email}
                          onChange={(v) => update("email", v)}
                          error={errors.email}
                          placeholder="you@company.com"
                        />
                        <Field
                          label="Role"
                          value={form.role}
                          onChange={(v) => update("role", v)}
                          placeholder="VP Growth"
                        />
                      </StepCard>
                    )}
                    {step === 1 && (
                      <StepCard key="s1" title="Scope + constraints">
                        <Field
                          label="Company"
                          value={form.company}
                          onChange={(v) => update("company", v)}
                          error={errors.company}
                          placeholder="Acme Corp"
                        />
                        <Field
                          label="Website"
                          value={form.website}
                          onChange={(v) => update("website", v)}
                          placeholder="https://"
                        />
                        <Field
                          label="Timeline"
                          value={form.timeline}
                          onChange={(v) => update("timeline", v)}
                          error={errors.timeline}
                          placeholder="Launch in Q3"
                        />
                        <Field
                          label="Budget range"
                          value={form.budget}
                          onChange={(v) => update("budget", v)}
                          placeholder="$250k - $500k"
                        />
                        <MultiSelect
                          label="Services"
                          options={serviceOptions}
                          values={form.services}
                          onToggle={(val) => {
                            const exists = form.services.includes(val);
                            update(
                              "services",
                              exists ? form.services.filter((s) => s !== val) : [...form.services, val]
                            );
                          }}
                        />
                      </StepCard>
                    )}
                    {step === 2 && (
                      <StepCard key="s2" title="Outcomes you want to see">
                        <Field
                          label="Primary goal"
                          value={form.goals}
                          onChange={(v) => update("goals", v)}
                          error={errors.goals}
                          placeholder="E.g., 3x ROAS with cinematic launch in 90 days"
                          multiline
                        />
                        <Field
                          label="Anything else?"
                          value={form.timeline}
                          onChange={(v) => update("timeline", v)}
                          placeholder="Measurement, regions, creative guardrails"
                        />
                      </StepCard>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      onClick={() => (step === 0 ? setOpen(false) : setStep((s) => (s - 1) as Step))}
                      className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 hover:bg-white/10"
                    >
                      {step === 0 ? "Cancel" : "Back"}
                    </button>
                    {status === "done" ? (
                      <div className="text-sm text-gold-400">Submitted. We’ll respond shortly.</div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-white/60">Step {step + 1}/3</div>
                        {step < 2 && (
                          <button
                            disabled={!canNext}
                            onClick={() => (validateStep() ? setStep((s) => (s + 1) as Step) : null)}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                              canNext
                                ? "bg-gold-400 text-ink-950 hover:bg-gold-500"
                                : "bg-white/10 text-white/60 cursor-not-allowed"
                            }`}
                          >
                            Next
                          </button>
                        )}
                        {step === 2 && (
                          <button
                            onClick={submit}
                            disabled={status === "loading"}
                            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-ink-950 transition hover:bg-gold-500"
                          >
                            {status === "loading" ? "Sending..." : "Send brief"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {status === "error" && (
                <div className="mt-3 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
                  Something went wrong. Please retry.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Persuasion() {
  const bullets = [
    "Enterprise-qualified pipeline, not generic leads",
    "Cinematic-first creative with measurable uplift",
    "Observability dashboards for CFO-ready reporting"
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.2em] text-white/60">Why SKYLITE</div>
      <div className="mt-2 space-y-2 text-sm text-white/75">
        {bullets.map((b) => (
          <div key={b} className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-gold-400 shadow-[0_0_14px_rgba(200,164,93,0.9)]" />
            <span>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustBar() {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-4">
      <div className="text-xs uppercase tracking-[0.2em] text-white/60">Decision layer</div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-white/75">
        <span>CMO-ready roadmaps</span>
        <span>Finance-aligned ROI checkpoints</span>
        <span>Brand + performance convergence</span>
        <span>Implementation pods within 2 weeks</span>
      </div>
    </div>
  );
}

function StepCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -12 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      className="space-y-3"
    >
      <div className="text-sm font-semibold text-pearl-50">{title}</div>
      <div className="space-y-3">{children}</div>
    </motion.div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  multiline = false
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  multiline?: boolean;
}) {
  const InputTag = multiline ? "textarea" : "input";
  return (
    <div className="space-y-1">
      <div className="text-xs uppercase tracking-[0.16em] text-white/60">{label}</div>
      <InputTag
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-ink-950/60 px-3 py-3 text-sm text-white outline-none transition placeholder:text-white/35 ${
          error ? "border-rose-400/60" : "border-white/12 focus:border-gold-400"
        }`}
        rows={multiline ? 3 : undefined}
      />
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-rose-200"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MultiSelect({
  label,
  options,
  values,
  onToggle
}: {
  label: string;
  options: string[];
  values: string[];
  onToggle: (val: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="text-xs uppercase tracking-[0.16em] text-white/60">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = values.includes(opt);
          return (
            <button
              key={opt}
              onClick={() => onToggle(opt)}
              className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                active
                  ? "border-gold-400 bg-gold-400/20 text-gold-100"
                  : "border-white/15 bg-white/5 text-white/70 hover:border-white/30"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
