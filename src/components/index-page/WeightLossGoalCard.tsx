import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useQuestionnaire } from "@/context/QuestionnaireContext";

const OPTIONS = [
  "Improve my health",
  "Feel better about myself",
  "Improve my quality of life",
  "All of the above",
] as const;

type GoalOption = (typeof OPTIONS)[number];

export default function WeightLossGoalCard() {
  // State is now an array to support multiple selections
  const [goals, setGoals] = useState<GoalOption[]>(["Improve my health"]);
  const [isExiting, setIsExiting] = useState(false);
  const navigate = useNavigate();
  const { search } = useLocation();
  const { selectedGoals, setSelectedGoals } = useQuestionnaire();

  // Keep card UI in sync with shared questionnaire goals when available
  useEffect(() => {
    if (!selectedGoals || selectedGoals.length === 0) return;

    const allOption: GoalOption = "All of the above";

    // If "All of the above" is selected in context, make it exclusive here too
    if (selectedGoals.includes(allOption)) {
      setGoals([allOption]);
      return;
    }

    const validFromContext = OPTIONS.filter((opt) =>
      selectedGoals.includes(opt)
    );

    if (validFromContext.length > 0) {
      setGoals(validFromContext);
    }
  }, [selectedGoals]);

  // Logic: Multi-select, but "All of the above" is exclusive
  const handleToggle = (value: GoalOption) => {
    const allOption: GoalOption = "All of the above";

    setGoals((prev) => {
      if (value === allOption) {
        if (prev.includes(allOption)) return [];
        return [allOption];
      }

      const newGoals = prev.filter((g) => g !== allOption);

      if (newGoals.includes(value)) {
        return newGoals.filter((g) => g !== value);
      }
      return [...newGoals, value];
    });
  };

  const handleContinue = () => {
    // Persist the user's selections into the shared questionnaire context
    setSelectedGoals(goals);
    setIsExiting(true);
  };

  return (
    <motion.section
      className="w-full py-10 md:py-14"
      initial={{ opacity: 0, y: 40 }}
      animate={
        isExiting
          ? { opacity: 0, x: -100, filter: "blur(10px)" }
          : { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }
      }
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (isExiting) {
          // Pass the array as 'goals' (plural) in state
          navigate("/questionnaire/1" + search, {
            state: { preselectedGoals: goals },
          });

        }
      }}
    >
      <div className="mx-auto max-w-5xl px-4 flex justify-center">
        <div className="w-full max-w-3xl rounded-3xl bg-gradient-to-b from-[#2F73F4] to-[#1FA0F6] px-6 py-10 md:px-10 md:py-16 shadow-[0_18px_40px_rgba(31,160,246,0.22)]">
          <div className="max-w-lg m-auto">
            <h3 className="text-center text-white font-extrabold text-lg md:text-3xl">
              What would you like to achieve with weight loss medication?
            </h3>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleContinue();
              }}
            >
              <p className="text-white font-medium">Check all that apply.</p>
              {/* Make each option a button instead of a label + hidden input */}
              {OPTIONS.map((opt) => {
                const isSelected = goals.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleToggle(opt)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        handleToggle(opt);
                      }
                    }}
                    aria-pressed={isSelected}
                    className="
                  flex items-center w-full gap-4 rounded-lg bg-white px-5 py-4 shadow-sm
                  border border-white/60 cursor-pointer transition hover:shadow-md select-none
                  outline-none
                  focus-visible:ring-4 focus-visible:ring-white/60
                  focus-visible:ring-offset-4 focus-visible:ring-offset-[#1FA0F6]
                "
                  >
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span
                        className={`h-4 w-4 rounded-full border bg-white transition-colors ${isSelected ? 'border-blue-600' : 'border-gray-300'
                          }`}
                      />
                      <span
                        className={`absolute h-2 w-2 rounded-full bg-blue-600 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'
                          }`}
                      />
                    </span>
                    <span className="text-sm md:text-base font-medium text-gray-700">
                      {opt}
                    </span>
                  </button>
                );
              })}

              <div className="pt-6 flex justify-center">
                <Button
                  type="button"
                  size="sm"
                  onClick={handleContinue}
                  disabled={goals.length === 0}
                  className="
                text-lg md:text-xl px-16 py-6 md:px-20 text-primary bg-white font-semibold
                hover:bg-gray-100 transition-transform active:scale-95 disabled:opacity-70 disabled:scale-100
                focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70
                focus-visible:ring-offset-4 focus-visible:ring-offset-[#1FA0F6]
              "
                >
                  Get Started →
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
