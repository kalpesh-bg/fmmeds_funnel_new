import { useState } from "react";
import { Button } from "@/components/ui/button";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";
import { QuestionnaireStepProps } from "@/context/QuestionnaireContext";

export const GoalMeaning = ({ onNext }: QuestionnaireStepProps) => {
  // --- Local State ---
  const [goalMeanings, setGoalMeanings] = useState<string[]>([]);

  const meanings = [
    "Having more energy",
    "Feeling more confident",
    "Improving overall health",
    "Feeling better in my body",
    "Feeling good in clothes",
  ];

  // --- Logic ---
  const toggleMeaning = (option: string) => {
    setGoalMeanings((prev) =>
      prev.includes(option)
        ? prev.filter((x) => x !== option)
        : [...prev, option]
    );
  };

  const handleContinue = () => {
    if (goalMeanings.length > 0) {
      // If you need to save this to global context, dispatch it here.
      onNext();
    }
  };

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-13 justify-between"
      >
        <div className="mx-auto max-w-xl flex flex-col h-full">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "78%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 leading-tight">
              What would reaching your goal weight mean for you?
            </h1>
            <p className="text-sm md:text-base text-slate-700 font-medium">
              Select all that apply.
            </p>
          </div>

          {/* Selection Form */}
          <div className="space-y-3 mb-8">
            {meanings.map((option) => {
              const isSelected = goalMeanings.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleMeaning(option)}
                  onKeyDown={(e) => {
                    // Allow toggling with Space or Enter
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      toggleMeaning(option);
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
                  {/* Checkbox indicator */}
                  <span
                    className={`
                      w-3 h-3 rounded-md border flex items-center justify-center flex-shrink-0
                      ${
                        isSelected
                          ? "border-primary bg-white"
                          : "border-gray-300 bg-white"
                      }
                    `}
                  >
                    {isSelected && (
                      <span className="w-1.5 h-1.5 bg-primary rounded-sm" />
                    )}
                  </span>

                  <span className="text-sm md:text-base text-gray-700 font-medium">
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
            disabled={goalMeanings.length === 0}
          >
            Next →
          </Button>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};