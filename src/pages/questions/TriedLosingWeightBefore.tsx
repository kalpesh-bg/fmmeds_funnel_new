import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Common Components
import QuestionnaireLogo from "./QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "./questions-footer";
import { QuestionnaireStepProps } from "@/context/QuestionnaireContext";

export const TriedLosingWeightBefore = ({ onNext }: QuestionnaireStepProps) => {
  // --- Local State ---
  const [triedLosingWeight, setTriedLosingWeight] = useState("");

  // --- Logic ---
  const handleContinue = () => {
    if (triedLosingWeight) {
      onNext();
    }
  };

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      {/* Main Content Wrapper */}
      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-3 justify-between"
      >
        <div className="mx-auto max-w-xl flex flex-col flex-grow">
          {/* Top Content */}
          <div>
            <QuestionnaireLogo />

            {/* Progress Bar Track */}
            <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
              <div className="w-full max-w-2xl h-2 md:h-3 bg-white rounded-full">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: "18%" }}
                ></div>
              </div>
            </div>

            {/* Header */}
            <div className="text-left mb-6">
              <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 leading-tight">
                Have you tried losing weight before?
              </h1>
            </div>

            {/* Selection Form */}
            <div className="space-y-4 mb-8">
              <RadioGroup
                value={triedLosingWeight}
                onValueChange={setTriedLosingWeight}
                className="space-y-3"
              >
                {/* YES Option */}
                <div
                  className={`
                    flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer bg-white transition-all shadow-sm
                    ${
                      triedLosingWeight === "yes"
                        ? "border-primary ring-1 ring-primary"
                        : "border-gray-200 hover:border-blue-300"
                    }
                  `}
                  onClick={() => setTriedLosingWeight("yes")}
                >
                  <RadioGroupItem
                    value="yes"
                    id="tried-yes"
                    className="h-3 w-3 text-primary"
                  />
                  <Label
                    htmlFor="tried-yes"
                    className="text-sm md:text-base text-slate-700 font-medium cursor-pointer flex-1"
                  >
                    Yes
                  </Label>
                </div>

                {/* NO Option */}
                <div
                  className={`
                    flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer bg-white transition-all shadow-sm
                    ${
                      triedLosingWeight === "no"
                        ? "border-primary ring-1 ring-primary"
                        : "border-gray-200 hover:border-primary"
                    }
                  `}
                  onClick={() => setTriedLosingWeight("no")}
                >
                  <RadioGroupItem
                    value="no"
                    id="tried-no"
                    className="h-3 w-3 text-primary"
                  />
                  <Label
                    htmlFor="tried-no"
                    className="text-sm md:text-base text-slate-700 font-medium cursor-pointer flex-1"
                  >
                    No
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full max-w-md mx-auto text-center space-y-6 px-4">
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={handleContinue}
            disabled={!triedLosingWeight}
          >
            Next →
          </Button>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};