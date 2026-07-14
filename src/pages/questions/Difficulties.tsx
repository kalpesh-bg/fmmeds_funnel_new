import { useState } from "react";
import { Button } from "@/components/ui/button";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";
import { QuestionnaireStepProps } from "@/context/QuestionnaireContext";

export const Difficulties = ({ onNext }: QuestionnaireStepProps) => {
  // --- Local State ---
  const [weightLossDifficulties, setWeightLossDifficulties] = useState<string[]>([]);

  const difficulties = [
    "Dealing with hunger/cravings",
    "Not knowing what to eat",
    "It was taking too long",
    "Not staying motivated",
    "All of the above",
  ];

  // --- Logic ---
  const toggleDifficulty = (option: string) => {
    const allOption = "All of the above";

    // Scenario 1: User clicked "All of the above"
    if (option === allOption) {
      setWeightLossDifficulties((prev) =>
        prev.includes(allOption) ? [] : [allOption]
      );
      return;
    }

    // Scenario 2: User clicked a specific option
    setWeightLossDifficulties((prev) => {
      // Remove "All of the above" if it exists so we can select individual items
      const newSelection = prev.filter((item) => item !== allOption);

      if (newSelection.includes(option)) {
        // Remove if already selected
        return newSelection.filter((item) => item !== option);
      } else {
        // Add if not selected
        return [...newSelection, option];
      }
    });
  };

  const handleContinue = () => {
    if (weightLossDifficulties.length > 0) {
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
        className="flex-grow flex flex-col px-4 step-9 justify-between"
      >
        <div className="mx-auto max-w-xl flex flex-col h-full">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "54%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 leading-tight">
              What makes losing weight difficult for you?
            </h1>
            <p className="text-sm md:text-base text-slate-700 font-medium">
              Check all that apply.
            </p>
          </div>

          {/* Selection Form */}
          <div className="space-y-3 mb-8">
            {difficulties.map((option) => {
              const isSelected = weightLossDifficulties.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleDifficulty(option)}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      toggleDifficulty(option);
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
                      ${isSelected ? "border-primary" : "border-gray-300"}
                    `}
                  >
                    {isSelected && (
                      <span className="w-1.5 h-1.5 bg-primary rounded-sm" />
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
            disabled={weightLossDifficulties.length === 0}
          >
            Next →
          </Button>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};