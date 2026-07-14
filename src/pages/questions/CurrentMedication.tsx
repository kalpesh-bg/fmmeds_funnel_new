import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";

// Context
import {
  QuestionnaireStepProps,
  useQuestionnaire,
} from "@/context/QuestionnaireContext";

export const CurrentMedication = ({ onNext }: QuestionnaireStepProps) => {
  const {
    currentlyTakesMedication,
    setCurrentlyTakesMedication,
    setStep,
    step,
  } = useQuestionnaire();

  const handleContinue = () => {
    if (!currentlyTakesMedication) return;
    setStep(15);
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className={`flex-grow flex flex-col px-4 step-${step} justify-between`}
      >
        <div className="mx-auto max-w-xl w-full">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "84%" }}
              ></div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            <h1 className="text-left text-xl md:text-2xl font-semibold mb-6 text-gray-900">
              Are you currently taking any prescription medications for weight
              loss?
            </h1>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-4 md:space-y-6">
                <RadioGroup
                  value={currentlyTakesMedication}
                  onValueChange={setCurrentlyTakesMedication}
                  className="space-y-3 md:space-y-4"
                >
                  {/* NO Option */}
                  <div
                    className={`flex items-center space-x-4 p-4 border-2 rounded-xl transition-all cursor-pointer bg-white ${
                      currentlyTakesMedication === "no"
                        ? "border-primary"
                        : "hover:border-gray-300"
                    }`}
                    onClick={() => setCurrentlyTakesMedication("no")}
                  >
                    <RadioGroupItem value="no" id="med-no" className="h-3 w-3" />
                    <Label
                      htmlFor="med-no"
                      className="font-medium text-sm md:text-base cursor-pointer flex-1"
                    >
                      No
                    </Label>
                  </div>

                  {/* YES Option */}
                  <div
                    className={`flex items-center space-x-4 p-4 border-2 rounded-xl transition-all cursor-pointer bg-white ${
                      currentlyTakesMedication === "yes"
                        ? "border-primary"
                        : "hover:border-primary/30"
                    }`}
                    onClick={() => setCurrentlyTakesMedication("yes")}
                  >
                    <RadioGroupItem value="yes" id="med-yes" className="h-3 w-3" />
                    <Label
                      htmlFor="med-yes"
                      className="font-medium text-sm md:text-base cursor-pointer flex-1"
                    >
                      Yes
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto w-full max-w-md mx-auto px-4 md:px-0">
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={handleContinue}
            disabled={!currentlyTakesMedication}
          >
            Next →
          </Button>
        </div>
      </main>

      <QuestionsFooter />
    </div>
  );
};
