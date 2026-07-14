import PromoTopBar from "@/components/PromoTopBar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useQuestionnaire } from "@/context/QuestionnaireContext";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";

export const GoalsAndLegal = () => {
    const location = useLocation();
    const [termsError, setTermsError] = useState(false);

    const goals = [
        "Improve my health",
        "Feel better about myself",
        "Improve my quality of life",
        "All of the above",
    ];

    const {
        agreedToTerms,
        setAgreedToTerms,
        step,
        setStep,
        selectedGoals,
        setSelectedGoals,
    } = useQuestionnaire();

    useEffect(() => {
        setAgreedToTerms(true);
    }, [setAgreedToTerms]);

    useEffect(() => {
        const state = location.state as any;
        if (!state) return;

        // Handle array of preselectedGoals (from homepage card)
        if (Array.isArray(state.preselectedGoals) && state.preselectedGoals.length > 0) {
            const allOption = "All of the above";
            if (state.preselectedGoals.includes(allOption)) {
                setSelectedGoals([allOption]);
            } else {
                setSelectedGoals(state.preselectedGoals);
            }
            return;
        }

        // Handle single preSelectedGoal (from marketing popup)
        if (state.preSelectedGoal) {
            const incomingGoal = state.preSelectedGoal;
            if (incomingGoal === "All of the above") {
                setSelectedGoals(["All of the above"]);
            } else {
                setSelectedGoals([incomingGoal]);
            }
        }
    }, [location.state, setSelectedGoals]);

    const handleStep1Continue = () => {
        if (!agreedToTerms) {
            setTermsError(true);
            return; 
        }
        if (selectedGoals.length > 0) {
            setTermsError(false); 
            setStep(2);
        }
    };

    const toggleGoal = (goal) => {
        const allOption = "All of the above";

        // Scenario 1: User clicked "All of the above"
        if (goal === allOption) {
            setSelectedGoals((prev) => (prev.includes(allOption) ? [] : [allOption]));
            return;
        }

        setSelectedGoals((prev) => {
            const newSelection = prev.filter((g) => g !== allOption);
            if (newSelection.includes(goal)) {
                return newSelection.filter((g) => g !== goal);
            } else {
                return [...newSelection, goal];
            }
        });
    };

    return (
        <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
            <PromoTopBar />
            {/* Main Content Wrapper */}
            <main
                id="main-content"
                role="main"
                className={`flex-grow flex flex-col px-4 step-${step} justify-between`}
            >
                <div className="mx-auto max-w-xl w-full flex flex-col h-full">
                    {/* Top Content Section */}
                    <div>
                        <QuestionnaireLogo />

                        {/* Progress Bar Track */}
                        <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
                            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
                                <div
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: "6%" }}
                                ></div>
                            </div>
                        </div>

                        {/* Header */}
                        <div className="text-left mb-3">
                            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-3 leading-tight">
                                What would you like to achieve with weight loss medication?
                            </h1>
                            <p className="text-base text-slate-700 font-medium">
                                Check all that apply.
                            </p>
                        </div>

                        {/* Goal Selection Cards */}
                        <div className="space-y-3 mb-4">
                            {goals.map((goal) => {
                                const isSelected = selectedGoals.includes(goal);

                                return (
                                    <button
                                        type="button"
                                        key={goal}
                                        onClick={() => toggleGoal(goal)}
                                        aria-pressed={isSelected}
                                        className={`
                      flex items-center gap-4 p-4 rounded-xl w-full border-2 bg-white transition-all shadow-sm
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      ${isSelected
                                                ? "border-primary ring-1 ring-primary"
                                                : "border-gray-300 hover:border-blue-400"
                                            }
                    `}
                                    >
                                        {/* checkbox indicator */}
                                        <span
                                            className={`
                        w-3 h-3 rounded-md border flex items-center justify-center flex-shrink-0
                        ${isSelected
                                                    ? "border-primary bg-white"
                                                    : "border-gray-400 bg-white"
                                                }
                      `}
                                        >
                                            {isSelected && (
                                                <span className="w-1.5 h-1.5 bg-primary rounded-sm" />
                                            )}
                                        </span>

                                        <span className="text-sm md:text-base text-slate-800 font-medium">
                                            {goal}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Legal Checkbox with Error Handling */}
                        <div className="py-1">
                            <label
                                htmlFor="terms-step1"
                                className="flex items-start md:items-center gap-3.5 p-3 rounded-lg cursor-pointer hover:bg-slate-50 transition"
                            >
                                <Checkbox
                                    id="terms-step1"
                                    checked={agreedToTerms}
                                    onCheckedChange={(checked) => {
                                        setAgreedToTerms(checked as boolean);
                                        if (checked) setTermsError(false);
                                    }}
                                    className={`
                        w-6 h-6 mt-0.5 border-gray-400 rounded transition-colors
                        data-[state=checked]:bg-primary data-[state=checked]:border-primary
                        ${termsError ? "border-red-500" : ""}
                      `}
                                />

                                <span className="text-xxs text-slate-700 leading-snug select-none">
                                    By clicking "Next", you agree to FMmeds's{" "}
                                    <a
                                        href="/termsofservice"
                                        className="font-bold underline hover:text-primary"
                                        target="_blank"
                                    >
                                        Terms
                                    </a>
                                    ,{" "}
                                    <a
                                        href="/privacypolicy"
                                        className="font-bold underline hover:text-primary"
                                        target="_blank"
                                    >
                                        Privacy Policy
                                    </a>{" "}
                                    and{" "}
                                    <a
                                        href="/telehealthconsent"
                                        className="font-bold underline hover:text-primary"
                                        target="_blank"
                                    >
                                        Telehealth
                                    </a>
                                </span>
                            </label>

                            {termsError && (
                                <p className="text-red-500 text-xxs font-semibold mt-2 pl-8">
                                    * Please agree to the terms to continue
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                {/* Continue Button */}
                <div className="max-w-md m-auto w-full">
                    <Button
                        variant="questionnarieNext"
                        size="lg"
                        onClick={handleStep1Continue}
                        disabled={selectedGoals.length === 0}
                    >
                        Next →
                    </Button>
                </div>
            </main>
            <QuestionsFooter />
        </div>
    );
}