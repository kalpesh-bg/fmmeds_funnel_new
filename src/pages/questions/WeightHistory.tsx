import { useState } from "react";
import { Button } from "@/components/ui/button";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";
import { QuestionnaireStepProps } from "@/context/QuestionnaireContext";

export const WeightHistory = ({ onNext }: QuestionnaireStepProps) => {
  // --- Local State ---
  const [weightChange, setWeightChange] = useState("");

  const changes = [
    "Lost a significant amount",
    "Lost a little",
    "About the same",
    "Gained a little",
    "Gained a significant amount",
  ];

  // --- Logic ---
  const handleContinue = () => {
    if (weightChange) {
      // If you need to store this in global context later, dispatch it here.
      onNext();
    }
  };

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      {/* Main Content */}
      <main
        id="main-content"
        role="main"
        className="flex-grow px-4 step-10 justify-between"
      >
        <div className="mx-auto max-w-xl flex flex-col h-full">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 leading-tight">
              How has your weight changed in the last 12 months?
            </h1>
          </div>

          {/* Selection Form */}
          <div className="space-y-3 mb-8">
            {changes.map((option) => {
              const isSelected = weightChange === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setWeightChange(option)}
                  onKeyDown={(e) => {
                    // Let spacebar/Enter select the option
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      setWeightChange(option);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`
                    flex items-center gap-4 p-4 rounded-xl border-2 bg-white transition-all shadow-sm w-full
                    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                    ${
                      isSelected
                        ? "border-primary ring-1 ring-primary"
                        : "border-gray-200 hover:border-blue-300"
                    }
                  `}
                >
                  {/* Indicator */}
                  <span
                    className={`
                      w-3 h-3 rounded-full border flex items-center justify-center flex-shrink-0
                      ${isSelected ? "border-primary" : "border-gray-300"}
                    `}
                  >
                    {isSelected && (
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    )}
                  </span>
                  <span className="text-sm md:text-base text-slate-700 font-medium">
                    {option}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="w-full max-w-md mx-auto px-4 md:px-0">
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={handleContinue}
            disabled={!weightChange}
          >
            Next →
          </Button>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};