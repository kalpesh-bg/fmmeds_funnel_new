//ReviewsSection

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "../ui/button";

// --- ASSETS ---
import trustPilot from "@/assets/trust-pilot-icon.svg";
// Desktop Images
import bottleImageDesktop from "@/assets/products-image-trustpilot.webp";
import reviewsBgDesktop from "@/assets/reviews-trustpilot.webp";

// Mobile Images
import bottleImageMobile from "@/assets/products-image-trustpilot-mobile.webp";
import reviewsBgMobile from "@/assets/bg-text-trustpilot-mobile.webp";

// --- HOOKS ---
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    window.addEventListener("resize", listener);
    return () => window.removeEventListener("resize", listener);
  }, [matches, query]);

  return matches;
};

const ReviewsSection = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const isMobile = useMediaQuery("(max-width: 768px)");

  // Select the correct bottle image
  const activeBottle = isMobile ? bottleImageMobile : bottleImageDesktop;

  // --- PARALLAX SETUP ---
  const sectionRef = useRef(null);

  // Track scroll progress of the specific section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"], // animation starts when section enters, ends when it leaves
  });

  // Map scroll progress to vertical movement (Parallax)
  const yParallax = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative max-w-7xl m-auto pb-0 md:pb-12 overflow-hidden min-h-[450px] md:min-h-[600px] flex flex-col items-center justify-center"
    >
      {/* --- DESKTOP BACKGROUND --- */}
      <div
        className="hidden md:block pointer-events-none absolute inset-0 z-0 bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${reviewsBgDesktop})` }}
      />

      <div className="pointer-events-none absolute inset-0 z-0" />

      {/* --- CONTENT (Text & Button) --- */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 md:py-7 w-full">
        <div className="flex flex-col gap-6 md:gap-10 md:flex-row md:items-center md:justify-between">
          <h3 className="text-2xl md:text-3xl font-black leading-tight text-secondary-foreground md:max-w-[360px]">
            The <span className="text-primary">results</span> speak
            <br className="hidden md:block" /> for themselves.
          </h3>

          <p className="text-sm md:text-base font-normal text-secondary-foreground md:max-w-[600px] leading-relaxed">
            Join <span className="font-bold text-primary">FMmeds</span> patients
            who have{" "}
            <span className="font-bold text-primary">
              switched for the prices but stayed for the service
            </span>
            . Responsive support and reliable refills & shipping.
          </p>

          {/* <div className="md:pl-4">
            <Button
              variant="hero"
              size="sm"
              onClick={() => navigate(`/questionnaire${search}`)}
              className="text-lg md:text-xl px-16 py-6 md:px-20 text-white font-semibold hover:from-[#2F3E78]/90 hover:to-[#5772DE]/90"
            >
              Get Started
            </Button>
          </div> */}
        </div>
      </div>

      {/* --- BOTTLE SECTION --- */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center h-[60vh] mt-10 md:mt-0 md:h-auto">
        {/* --- MOBILE BACKGROUND --- */}
        <div
          className="md:hidden absolute inset-0 z-0 bg-contain w-full bg-center bg-no-repeat scale-110"
          style={{ backgroundImage: `url(${reviewsBgMobile})` }}
        />

        {/* Wrapper 1: Entrance Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-60 md:w-[500px]"
        >
          {/* Blue blur glow */}
          <div className="absolute inset-0 bg-blue-400/20 blur-[60px] rounded-full scale-75" />

          {/* Wrapper 2: Scroll Animation Only (Hover Removed) */}
          <motion.img
            src={activeBottle}
            alt="FMMeds Medication Bottle"
            // 1. Connect the Scroll Parallax
            style={{ y: yParallax }}
            // Note: whileHover prop removed here

            className="relative w-full h-[60vh] md:max-h-[55vh] object-contain drop-shadow-2xl z-10"
          />
        </motion.div>
      </div>
      <div className="mt-1 md:mt-2 space-y-1 text-[11px] md:text-xs text-slate-500 text-center">
        This is a compounded medication.
        <br />
        It is not FDA-approved. Prepared by Manifest Pharmacy
        <br/>
        Individual results vary. A prescription is not guaranteed as part of your membership
      </div>
      <a href="https://www.trustpilot.com/review/fm-meds.com" target="_blank">
        <img className="h-12 mt-6" src={trustPilot} alt="Trustpilot Logo" />
      </a>
     
    </section>
  );
};

export default ReviewsSection;
