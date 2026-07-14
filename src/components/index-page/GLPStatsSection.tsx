import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function useCountUp({
  end,
  durationMs,
  decimals = 0,
  start,
}: {
  end: number;
  durationMs: number;
  decimals?: number;
  start: boolean;
}) {
  const [val, setVal] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;

    startedRef.current = true;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(t);
      const next = end * eased;

      const factor = Math.pow(10, decimals);
      setVal(Math.round(next * factor) / factor);

      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [start, end, durationMs, decimals]);

  const formatted = useMemo(() => {
    return val.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }, [val, decimals]);

  return formatted;
}

function StatCard({
  children,
  delay = 0,
  inView,
}: {
  children: React.ReactNode;
  delay?: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={[
        "rounded-2xl px-7 py-8",
        "bg-gradient-to-b from-[#2F73F4] to-[#1FA0F6]",
        "shadow-[0_14px_28px_rgba(31,160,246,0.18)]",
        "min-h-[140px] flex flex-raw md:flex-col justify-start md:justify-center items-center text-center",
      ].join(" ")}
    >
      {children}
    </motion.div>
  );
}

export default function GLPStatsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { amount: 0.35, once: true });

  const v18 = useCountUp({ end: 18, durationMs: 1400, decimals: 0, start: inView });
  const v10 = useCountUp({ end: 10, durationMs: 1400, decimals: 0, start: inView });
  const v9 = useCountUp({ end: 9, durationMs: 1400, decimals: 0, start: inView });
  const v65 = useCountUp({ end: 6.5, durationMs: 1500, decimals: 1, start: inView });
  const v93 = useCountUp({ end: 93, durationMs: 1400, decimals: 0, start: inView });

  return (
    <section ref={ref} className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-left md:text-center text-2xl md:text-3xl font-extrabold text-secondary-foreground"
        >
          Why are so many people signing up for GLP-1?{" "}
          <span className="text-primary">It works.</span>
        </motion.h2>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <StatCard inView={inView} delay={0.05}>
            <div className="flex flex-row md:flex-col items-center gap-5 md:gap-0">
            <div className="flex items-end gap-1">
              <span className="text-white font-bold text-5xl md:text-6xl leading-none">{v18}</span>
              <span className="text-[#8FE5FF] font-light text-5xl md:text-6xl leading-none">%</span>
            </div>
            <div className="mt-0 md:mt-3 text-white/95 text-sm md:text-[1rem] text-left md:text-center font-semibold">
              Average weight loss
            </div>
            </div>
          </StatCard>

          <StatCard inView={inView} delay={0.12}>
            <div className="flex flex-row md:flex-col items-center gap-5 md:gap-0">
            <div className="flex items-end gap-1">
              <span className="text-white font-bold text-5xl md:text-6xl leading-none">{v10}</span>
              <span className="text-[#8FE5FF] font-light text-5xl md:text-6xl leading-none">/</span>
              <span className="text-white font-bold text-5xl md:text-6xl leading-none">{v9}</span>
            </div>
            <div className="mt-0 md:mt-3 text-white/95 text-sm text-left md:text-center font-semibold leading-snug max-w-[210px]">
              Patients call it the most effective treatment to date.
            </div>
            </div>
          </StatCard>

          <StatCard inView={inView} delay={0.19}>
            <div className="flex flex-row md:flex-col items-center gap-5 md:gap-0">
            <div className="flex items-end gap-1">
              <span className="text-white font-bold text-5xl md:text-6xl leading-none">{v65}</span>
              <span className="text-[#8FE5FF] font-light text-5xl md:text-6xl leading-none">″</span>
            </div>
            <div className="mt-0 md:mt-3 text-white/95 text-sm md:text-[1rem] text-left md:text-center font-semibold">
              Potential waist reduction
            </div>
            </div>
          </StatCard>

          <StatCard inView={inView} delay={0.26}>
            <div className="flex flex-row md:flex-col items-center gap-5 md:gap-0">
            <div className="flex items-end gap-1">
              <span className="text-white font-bold text-5xl md:text-6xl leading-none">{v93}</span>
              <span className="text-[#8FE5FF] font-light text-5xl md:text-6xl leading-none">%</span>
            </div>
            <div className="mt-0 md:mt-3 text-white/95 text-sm md:text-[1rem] text-left md:text-center font-semibold">
              Kept the weight off
            </div>
            </div>
          </StatCard>
        </div>
      </div>
    </section>
  );
}
