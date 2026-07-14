// ChangeGridSectionNoMap.tsx
import React from "react";
import { motion } from "framer-motion";

// Assets
import img1 from "@/assets/grid-1.webp";
import img2 from "@/assets/grid-2.webp";
import img3 from "@/assets/grid-3.webp";
import img4 from "@/assets/grid-4.webp";
import img5 from "@/assets/grid-5.webp";
import img6 from "@/assets/grid-6.webp";
import img7 from "@/assets/grid-7.webp";
import img8 from "@/assets/grid-8.webp";

type ImgCardProps = {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
};

function ImgCard({ src, alt, className = "", delay = 0 }: ImgCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.08 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={[
        "relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60",
        className,
      ].join(" ")}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </motion.div>
  );
}

export default function ChangeGridSectionNoMap() {
  return (
    <section className="hidden md:block w-full py-14 md:py-20">
      {/* Section fade-up */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-5xl px-4"
      >
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold text-secondary-foreground">
            Your next chapter starts 
            <span className="text-primary"> here.</span>
          </h2>
          <p className="mt-3 text-sm md:text-base text-secondary-foreground max-w-2xl mx-auto">
            Be part of the <span className="font-bold text-primary"> FMmeds movement </span> - real people, real progress, real results.
          </p>
        </div>

        {/* Desktop: Grid Layout (Unchanged) */}
        <div className="mt-10 hidden sm:grid grid-cols-12 grid-rows-[repeat(3,140px)] gap-3">
          {/* Top row */}
          <ImgCard
            src={img1}
            alt="Patient"
            delay={0.05}
            className="col-span-2 row-span-1"
          />
          <ImgCard
            src={img2}
            alt="Patient"
            delay={0.10}
            className="col-span-2 row-span-2"
          />
          <ImgCard
            src={img3}
            alt="Patient"
            delay={0.15}
            className="col-span-3 row-span-6"
          />
          <ImgCard
            src={img4}
            alt="Patient"
            delay={0.20}
            className="col-span-2 row-span-1"
          />
          <ImgCard
            src={img5}
            alt="Patient"
            delay={0.25}
            className="col-span-3 row-span-1"
          />

          {/* Bottom area */}
          <ImgCard
            src={img6}
            alt="Patient"
            delay={0.30}
            className="col-span-2 row-span-5"
          />
          <ImgCard
            src={img7}
            alt="Patient"
            delay={0.35}
            className="col-span-5 row-span-5"
          />
          <ImgCard
            src={img8}
            alt="Patient"
            delay={0.40}
            className="col-start-3 row-start-3 col-span-2 row-span-4"
          />
        </div>
      </motion.div>
    </section>
  );
}