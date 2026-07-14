import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

type StepsItems = {
  title: string;
  description: string;
  imageAlt: string;
  imgSrc: string;
};

type WeightLossJourneyProps = {
  steps: StepsItems[];
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const WeightLossJourney = ({ steps }) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  // Smooth animated progress (0..1)
  const [smoothProgress, setSmoothProgress] = useState(0);

  // Styling-only active step
  const [activeStep, setActiveStep] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Internal refs to avoid rerender jitter
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const handleGetStarted = () => navigate("/questionnaire" + search);

  // Smooth animation loop that eases towards targetProgressRef.current
  useEffect(() => {
    let mounted = true;

    const tick = () => {
      if (!mounted) return;

      const current = smoothProgressRef.current;
      const target = targetProgressRef.current;

      // ✅ lower = smoother but slower catch-up, higher = snappier
      const next = lerp(current, target, 0.1);

      smoothProgressRef.current = next;
      setSmoothProgress(next);

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Update target progress on scroll/resize
  useEffect(() => {
    let raf = 0;

    const compute = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Start/end bands control when progress begins/ends (wider = smoother feel)
      const startY = vh * 0.25;
      const endY = vh * 0.75;

      const total = Math.max(1, rect.height - (endY - startY));
      const traveled = startY - rect.top;

      const p = clamp01(traveled / total);
      targetProgressRef.current = p;

      // ✅ Active step with hysteresis so it doesn't flicker while scrolling
      const viewportCenter = vh * 0.5;

      // Find nearest step to center
      let nearestIndex = 0;
      let nearestDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - viewportCenter);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestIndex = i;
        }
      });

      // hysteresis: only change if clearly closer (prevents "jumping")
      setActiveStep((prev) => {
        if (nearestIndex === prev) return prev;

        const prevEl = stepRefs.current[prev];
        const nextEl = stepRefs.current[nearestIndex];
        if (!prevEl || !nextEl) return nearestIndex;

        const prevCenter =
          prevEl.getBoundingClientRect().top +
          prevEl.getBoundingClientRect().height / 2;
        const nextCenter =
          nextEl.getBoundingClientRect().top +
          nextEl.getBoundingClientRect().height / 2;

        const prevDist = Math.abs(prevCenter - viewportCenter);
        const nextDist = Math.abs(nextCenter - viewportCenter);

        // require a meaningful advantage before switching
        return nextDist < prevDist * 0.85 ? nearestIndex : prev;
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const progressHeightPct = smoothProgress * 100;

  return (
    <section id="how-it-works" className="scroll-mt-[80px]">
      <div className="min-h-screen mt-12 md:mt-0 py-4 md:py-16 px-4 sm:px-6 lg:px-8 text-secondary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-[90px]">
                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-secondary-foreground mb-6">
                  <span className="text-primary">Begin</span> your weight loss
                  journey with FMmeds.
                </h2>

                <p className="text-sm md:text-base text-secondary-foreground leading-relaxed mb-8">
                  Start your transformation today with{" "}
                  <span className="text-primary font-semibold">FMmeds</span>.
                  Our easy, personalized process makes accessing medications
                  simple and stress-free. Designed with your convenience in
                  mind, we{" "}
                  <span className="text-primary font-semibold">
                    support you every step of the way
                  </span>
                  , from approval to prescription delivery.
                </p>

                <Button variant="hero" type="button" onClick={handleGetStarted}>
                  Get Started
                </Button>
              </div>
            </div>

            {/* Right Column (Scrollable Steps) */}
            <div className="lg:col-span-7 relative" ref={containerRef}>
              {/* Timeline Lines */}
              <div className="absolute left-5 md:left-6 top-4 bottom-[15%] w-0.5 bg-gray-200 -translate-x-1/2" />

              {/* ✅ Super smooth Progress Line */}
              <div
                className="absolute left-5 md:left-6 top-4 w-0.5 bg-primary -translate-x-1/2"
                style={{
                  height: `${Math.min(progressHeightPct, 100)}%`,
                  maxHeight: "85%",
                  willChange: "height",
                  // remove CSS transitions; we're smoothing via RAF for best feel
                  transition: "none",
                }}
              />

              <div className="space-y-12">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    className="flex gap-4 md:gap-12"
                  >
                    {/* Marker Column */}
                    <div className="flex-shrink-0 w-10 md:w-12 flex justify-center pt-1 z-10">
                      <div
                        className={`relative w-5 h-5 rounded-full border-2 transition-all duration-300
                          ${
                            index <= activeStep
                              ? "bg-primary border-primary scale-110 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                              : "bg-white border-gray-300"
                          }`}
                      >
                        {index === activeStep && (
                          <div className="w-full h-full rounded-full animate-ping bg-primary absolute top-0 left-0" />
                        )}
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={`flex-grow pb-8 transition-opacity duration-300 ${
                        index === activeStep ? "opacity-100" : "opacity-95"
                      }`}
                    >
                      <h3
                        className={`text-xl md:text-2xl font-bold mb-3 transition-colors duration-300 ${
                          index <= activeStep
                            ? "text-secondary-foreground"
                            : "text-slate-700"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p className="text-secondary-foreground text-sm md:text-base leading-relaxed mb-4">
                        {step.description}
                      </p>

                      <div className="rounded-2xl overflow-hidden">
                        <img
                          src={step.imgSrc}
                          alt={step.imageAlt}
                          className="w-full h-48 md:h-96 object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* end right */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeightLossJourney;
