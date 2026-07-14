import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PromoTopBar from "@/components/PromoTopBar";
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";
import { useState } from "react";

export const HeightAndWeight = ({ onNext }: QuestionnaireStepProps) => {

    const [HeightInchesError, setHeightInchesError] = useState("");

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
        setHeightFeet,
        setHeightInches,
        setWeight

    } = useQuestionnaire();

    const handleStep4Continue = () => {
        // Validate height and weight
        if (!heightInches) {
            setHeightInchesError("Please select size in inches");
            return;
        }
        if (!heightFeet || !weight) {
            return;
        }
        setHeightInchesError("");
        //setStep(5);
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
                    <QuestionnaireLogo />

                    {/* Progress Bar Track */}
                    <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
                        <div className="w-full max-w-2xl h-2 md:h-3 bg-white rounded-full">
                            <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: "24%" }}
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="text-left mb-4">
                        <h1 className="text-2xl md:text-3xl font-semibold mb-4 text-slate-900">
                            Personalized Meds.{" "}
                            <span className="text-primary">Expert Care.</span>{" "}
                            Clinically-proven Results.
                        </h1>
                        <p className="text-base md:text-lg text-slate-700 max-w-3xl mx-auto">
                            Enter your height and weight so we can calculate your BMI and
                            tailor your plan.
                        </p>
                    </div>

                    {/* Form */}
                    <div className="space-y-4 md:space-y-4 max-w-3xl mx-auto w-full">
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            <div className="space-y-1 md:space-y-1">
                                <Label
                                    htmlFor="heightFeet"
                                    className="text-sm md:text-base font-semibold"
                                >
                                    &nbsp;&nbsp;Feet
                                </Label>
                                <Select value={heightFeet} onValueChange={setHeightFeet}>
                                    <SelectTrigger
                                        id="heightFeet"
                                        className="h-12 md:h-14 text-sm md:text-base"
                                    >
                                        <SelectValue placeholder="0" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {[3, 4, 5, 6, 7, 8].map((ft) => (
                                            <SelectItem
                                                key={ft}
                                                value={ft.toString()}
                                                className="text-sm md:text-base py-2 md:py-3"
                                            >
                                                {ft} ft
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1 md:space-y-1">
                                <Label
                                    htmlFor="heightInches"
                                    className="text-sm md:text-base font-semibold"
                                >
                                    &nbsp;&nbsp;Inches
                                </Label>
                                <Select
                                    value={heightInches}
                                    onValueChange={(val) => {
                                        setHeightInches(val);
                                        setHeightInchesError("");
                                    }}
                                >
                                    <SelectTrigger
                                        id="heightInches"
                                        className="h-12 md:h-14 text-sm md:text-base"
                                    >
                                        <SelectValue placeholder="0" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Array.from({ length: 12 }, (_, i) => i).map((inch) => (
                                            <SelectItem
                                                key={inch}
                                                value={inch.toString()}
                                                className="text-sm md:text-base py-2 md:py-3"
                                            >
                                                {inch} in
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {HeightInchesError && (
                                    <p className="text-red-500 text-sm mt-2 text-center">
                                        {HeightInchesError}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1 md:space-y-1">
                            <Label
                                htmlFor="weight"
                                className="text-sm md:text-base font-semibold"
                            >
                                &nbsp;&nbsp;Weight
                            </Label>
                            <div className="relative">
                                <Input
                                    id="weight"
                                    type="number"
                                    min="50"
                                    max="800"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="0"
                                    // CHANGED: Replaced 'text-sm' with 'text-base' to prevent iOS zoom
                                    className="pr-16 md:pr-20 h-12 md:h-14 text-base md:text-base"
                                />
                                <span className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm md:text-base">
                                    lbs.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="max-w-md m-auto px-4 md:px-0">
                        <Button
                            variant="questionnarieNext"
                            size="lg"
                            onClick={handleStep4Continue}
                            disabled={!heightFeet || !weight}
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