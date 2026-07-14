import PromoTopBar from "@/components/PromoTopBar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";
import { Button } from "@/components/ui/button";
import { useCallback } from "react";

export const GoalWeight = ({ onNext }: QuestionnaireStepProps) => {

    const {
        weight,
        goalWeight,
        setGoalWeight,
        goalWeightError,
        setGoalWeightError,
        step,
        setStep,
        heightFeet,
        heightInches,
    } = useQuestionnaire();

    const calculateBMI = useCallback(() => {
        const heightInchesTotal =
            parseFloat(heightFeet) * 12 + parseFloat(heightInches);
        const bmi =
            (parseFloat(weight) / (heightInchesTotal * heightInchesTotal)) * 703;
        return isNaN(bmi) ? "" : bmi.toFixed(1);
    }, [heightFeet, heightInches, weight]);

    const handleStep5Continue = () => {
        // Validate goal weight
        if (!goalWeight) {
            setGoalWeightError("Please enter your goal weight");
            return;
        }

        const currentWeightNum = parseFloat(weight);
        const goalWeightNum = parseFloat(goalWeight);

        // Validate that goal weight is less than current weight
        if (goalWeightNum >= currentWeightNum) {
            setGoalWeightError(
                `Your goal weight must be less than your current weight (${currentWeightNum} lbs). Please enter a lower goal weight.`
            );
            return;
        }

        // Clear error and proceed
        setGoalWeightError("");
        //setStep(6);
        onNext();
    };

    return (
        <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
            <PromoTopBar />

            <main
                id="main-content"
                role="main"
                className={`flex-grow flex flex-col px-4 step-${step} justify-between`}
            >
                <div className="mx-auto max-w-xl flex flex-col h-full">
                    <div>
                        <QuestionnaireLogo />

                        {/* Progress Bar Track */}
                        <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
                            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
                                <div
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: "30%" }}
                                ></div>
                            </div>
                        </div>

                        {/* Header */}
                        <div className="text-left mb-4 md:mb-4">
                            <h1 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-4 text-slate-900">
                                Your BMI evaluation is ready.
                            </h1>
                            <p className="text-sm md:text-base mb-4 text-slate-700">
                                You have a{" "}
                                <span className="font-bold text-primary">
                                    {calculateBMI() && <span>BMI of {calculateBMI()}</span>}
                                </span>
                                . Next, we just need a few more details to customize your
                                plan perfectly.
                            </p>
                            {/* Divider Line */}
                            <div className="w-full h-px bg-slate-300/70 mb-4 max-w-6xl mx-auto" />
                            <p className="text-sm md:text-base text-slate-700 mb-4">
                                Tell us your weight-loss goal so we can personalize your
                                path forward.
                            </p>
                        </div>

                        {/* Form */}
                        <div className="">
                            <div className="max-w-2xl mx-auto">
                                <div className="space-y-2 md:space-y-2">
                                    <Label
                                        htmlFor="goalWeight"
                                        className="text-base md:text-base font-semibold"
                                    >
                                        &nbsp;&nbsp;What is your goal weight?
                                    </Label>
                                    <div className="relative">
                                        <Input
                                            id="goalWeight"
                                            type="number"
                                            min="50"
                                            max={weight ? parseFloat(weight) - 1 : 800}
                                            value={goalWeight}
                                            onChange={(e) => {
                                                const newValue = e.target.value;
                                                setGoalWeight(newValue);

                                                // Real-time validation
                                                if (newValue && weight) {
                                                    const currentWeightNum = parseFloat(weight);
                                                    const goalWeightNum = parseFloat(newValue);

                                                    if (goalWeightNum >= currentWeightNum) {
                                                        setGoalWeightError(
                                                            `Your goal weight must be less than your current weight (${currentWeightNum} lbs). Please enter a lower goal weight.`
                                                        );
                                                    } else {
                                                        setGoalWeightError("");
                                                    }
                                                } else {
                                                    setGoalWeightError("");
                                                }
                                            }}
                                            placeholder="0"
                                            className={`pr-16 md:pr-20 h-14 md:h-16 text-base md:text-base font-medium border-2 focus:border-primary ${goalWeightError
                                                ? "border-red-500"
                                                : "border-primary/30"
                                                }`}
                                        />
                                        <span className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-base md:text-xl">
                                            lbs.
                                        </span>
                                    </div>
                                    {weight && (
                                        <p className="text-sm md:text-base text-muted-foreground mt-1">
                                            Your current weight is <strong>{weight} lbs</strong>.
                                            Goal weight must be less than {weight} lbs.
                                        </p>
                                    )}
                                    {goalWeightError && (
                                        <p className="text-sm md:text-base text-red-500 mt-1">
                                            {goalWeightError}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-auto">
                    <div
                        className="max-w-md m-auto px-4 md:px-0
          "
                    >
                        <Button
                            variant="questionnarieNext"
                            size="lg"
                            onClick={handleStep5Continue}
                            disabled={!goalWeight || !!goalWeightError}
                        >
                            Next →
                        </Button>
                    </div>
                </div>
            </main>
            <QuestionsFooter />
        </div>
    );
}