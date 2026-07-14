// FAQSection.tsx
import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import openIcon from "@/assets/faq-open-icon.svg";
import closeIcon from "@/assets/faq-close-icon.svg";

type FAQItem = {
  q: string;
  a: string;
};

type FAQSectionProps = {
  faqs: FAQItem[];
};

export default function FAQSection({ faqs }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const row: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center text-2xl md:text-3xl font-extrabold text-secondary-foreground"
        >
          Frequently Asked Questions
        </motion.h2>

        {/* List */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="mt-6 ms:mt-10"
        >
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                variants={row}
                className="border-b border-slate-300/70"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group w-full py-6 flex items-center justify-between gap-6 text-left"
                >
                  <span className="text-[15px] md:text-base font-semibold text-secondary-foreground">
                    {item.q}
                  </span>

                  <span className="relative h-8 w-8 shrink-0">
                    <motion.img
                      key={isOpen ? "open" : "closed"}
                      src={isOpen ? closeIcon : openIcon}
                      alt={isOpen ? "Close" : "Open"}
                      initial={{ opacity: 0, rotate: 0, scale: 0.9 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: [-45, 45, 0],
                      }}
                      transition={{
                        duration: 1,
                        ease: "easeInOut",
                      }}
                      className="h-5 w-5 object-contain"
                    />
                  </span>
                </button>

                {/* Answer */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-10 text-sm md:text-base text-secondary-foreground leading-relaxed">
                    {item.a}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
