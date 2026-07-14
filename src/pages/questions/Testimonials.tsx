import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

// Common Components
import QuestionnaireLogo from "./QuestionnaireLogo"; 
import PromoTopBar from "@/components/PromoTopBar"; 
import QuestionsFooter from "./questions-footer"; 

// Images specific to Step 2
import testimonialBefore1 from "@/assets/testimonialBefore1Step2.webp";
import testimonialAfter1 from "@/assets/testimonialAfter1Step2.webp";
import testimonialBefore2 from "@/assets/testimonialBefore2Step2.webp";
import testimonialAfter2 from "@/assets/testimonialAfter2Step2.webp";
import testimonialBefore3 from "@/assets/testimonialBefore3Step2.webp";
import testimonialAfter3 from "@/assets/testimonialAfter3Step2.webp";
import { QuestionnaireStepProps } from "@/context/QuestionnaireContext";

export const Testimonials = ({ onNext }: QuestionnaireStepProps) => {
  // --- Local State for Carousel ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      name: "Emily J.",
      lost: "28",
      imageBefore: testimonialBefore1,
      imageAfter: testimonialAfter1,
      isMale: true,
      disclaimer: "*Results may vary and are not guaranteed. Emily J. lost 28 lbs over 6 months. This individual followed a provider-directed treatment plan that included medication and diet and exercise. Individual results depend on starting weight, adherence to the treatment plan, diet, exercise, and other factors. A prescription is never guaranteed as part of your membership.",
    },
    {
      name: "Michael R.",
      lost: "35",
      imageBefore: testimonialBefore2,
      imageAfter: testimonialAfter2,
      isMale: false,
      disclaimer: "*Results may vary and are not guaranteed. Michael R. lost 35 lbs over 6 months. This individual followed a provider-directed treatment plan that included medication and diet and exercise. Individual results depend on starting weight, adherence to the treatment plan, diet, exercise, and other factors. A prescription is never guaranteed as part of your membership.",
    },
    {
      name: "Caroline W.",
      lost: "26",
      imageBefore: testimonialBefore3,
      imageAfter: testimonialAfter3,
      isMale: false,
      disclaimer: "*Results may vary and are not guaranteed. Caroline W. lost 26 lbs over 6 months. This individual followed a provider-directed treatment plan that included medication and diet and exercise. Individual results depend on starting weight, adherence to the treatment plan, diet, exercise, and other factors. A prescription is never guaranteed as part of your membership.",

    },
  ];

  // --- Logic ---
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const currentTestimonial = testimonials[currentSlide];

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-2 justify-between"
      >
        <div className="mx-auto max-w-xl w-full">
          <QuestionnaireLogo />

          {/* Progress Bar */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-2xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "12%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-3 max-w-2xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
              We've guided thousands on their health journeys with{" "}
              <span className="text-[#007AFF]">real, lasting results.</span>
            </h1>
          </div>

          {/* Carousel */}
          <div
            className="relative max-w-[300px] md:max-w-md mx-auto mb-5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-5 z-10 w-9 md:w-10 h-9 md:h-10 bg-primary rounded-full shadow-lg flex items-center justify-center text-white transition-colors"
            >
              <span className="text-2xl pb-1">‹</span>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-5 z-10 w-9 md:w-10 h-9 md:h-10 bg-primary rounded-full shadow-lg flex items-center justify-center text-white transition-colors"
            >
              <span className="text-2xl pb-1">›</span>
            </button>

            {/* Images Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
              <div className="flex relative h-64 md:h-80">
                {/* Before */}
                <div className="flex-1 relative border-r border-white">
                  <img
                    src={currentTestimonial.imageBefore}
                    alt="Before"
                    className="w-full h-full object-cover transition-all duration-500 ease-in-out"
                  />
                  <div className="absolute bottom-4 left-4 bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                    Before
                  </div>
                </div>

                {/* After */}
                <div className="flex-1 relative">
                  <img
                    src={currentTestimonial.imageAfter}
                    alt="After"
                    className="w-full h-full object-cover transition-all duration-500 ease-in-out"
                  />
                  <div className="absolute bottom-4 right-4 bg-green-100 text-green-700 text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide shadow-sm w-[77.63px]">
                    After
                  </div>
                </div>
              </div>

              {/* Details Footer */}
              <div className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-white">
                <div className="flex items-center gap-2">
                  <div className="font-bold text-slate-900 text-lg">
                    {currentTestimonial.name}
                  </div>
                  <div className="flex items-center gap-1 text-green-700 text-xs font-bold bg-green-100 px-2 py-1 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Buyer
                  </div>
                </div>

                <div className="bg-[#E3F2FD] text-[#2563EB] font-bold px-4 py-2 rounded-full text-sm">
                  Lost <span className="text-3xl">{currentTestimonial.lost}</span>{" "}
                  lbs
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-6 bg-[#007AFF]"
                      : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
                       <div className="text-xs text-slate-900 p-4 text-justify max-w-md m-auto">
                {currentTestimonial.disclaimer}
              </div>
              <div className="text-xs text-slate-900 px-4 text-justify max-w-md m-auto">
                Part of the images shown are AI-generated and are for illustrative purposes only. 
                They do not represent real individuals or actual patient results. Individual results 
                may vary.
              </div>
        </div>

        {/* Continue Button */}
        <div className="max-w-md mx-auto space-y-6">
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={onNext}
            className="mt-0 px-24"
          >
            Sounds good! →
          </Button>
        </div>
      </main>
      <QuestionsFooter />
    </div>
  );
};