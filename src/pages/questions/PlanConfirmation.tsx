import PromoTopBar from "@/components/PromoTopBar";
import { Button } from "@/components/ui/button";
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";
import { CheckCircle2 } from "lucide-react";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";

export const PlanConfirmation = ({ onNext }: QuestionnaireStepProps) => {

    const {
        weight,
        goalWeight,
        selectedTimeline,
        step,
    } = useQuestionnaire();

    // Dynamic Values
    const startW = weight || "0";
    const goalW = goalWeight || "0";
    const difference = parseInt(startW) - parseInt(goalW) || 0;

    // Format timeline text (e.g. "in 3 months" -> "3 months")
    const timelineText = selectedTimeline
        ? selectedTimeline.replace("in ", "")
        : "6 months";

    return (
        <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
            <PromoTopBar />

            {/* Main Content */}
            <main
                id="main-content"
                role="main"
                className={`flex-grow flex flex-col px-4 step-${step} justify-between`}
            >
                <div className="mx-auto max-w-xl flex flex-col h-full">
                    <QuestionnaireLogo />

                    {/* Progress Bar Track */}
                    <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
                        <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
                            <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: "48%" }}
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="text-left">
                        <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                            Your <span className="text-[#007AFF]">GLP-1 Plan</span> is
                            coming together really well.
                        </h1>
                        <p className="text-sm md:text-base text-slate-700 font-medium leading-relaxed">
                            {/* Your goal is absolutely within reach with FM’s expert-led
                  program. We’ll guide you toward{" "}
                  <span className="text-[#007AFF] font-bold">{goalW} lbs</span>{" "}
                  with a safe, personalized plan. */}
                            This plan prioritizes safety, personalization, and clinical
                            oversight.
                        </p>
                    </div>

                    {/* Summary List */}
                    <div className="flex items-center justify-left mt-6">
                        <div className="space-y-4 pl-2">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-[#00C853] flex items-center justify-center flex-shrink-0">
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-900">
                                    Starting weight: {startW} lbs
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-[#00C853] flex items-center justify-center flex-shrink-0">
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-900">
                                    Goal weight: {goalW} lbs
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-[#00C853] flex items-center justify-center flex-shrink-0">
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-900">
                                    Lose {difference > 0 ? difference : 0} lbs in{" "}
                                    {timelineText}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-[#00C853] flex items-center justify-center flex-shrink-0">
                                    <CheckCircle2 className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-slate-900">
                                    Minimize side effects
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                    {/* Confirmation Question */}
                    <div className="max-w-xl m-auto pt-10">
                        <p className="text-2xl md:text-3xl text-slate-900 font-semibold mb-4 text-left md:text-center">
                            Are we aligned on this direction?
                        </p>
                    </div>
                    <div className="w-full max-w-md mx-auto">
                        <Button
                            variant="questionnarieNext"
                            size="lg"
                            onClick={() => {
                                //setStep(9)
                                onNext();
                            }}
                            className="relative overflow-hidden" // Ensure relative and overflow-hidden are here
                        >
                            {/* Shine Effect */}
                            <span className="absolute inset-0 pointer-events-none animate-shine bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] bg-[length:200%_100%]"></span>
                            Absolutely! →
                        </Button>
                    </div>
                </div>
            </main>
            <QuestionsFooter />
        </div>
    );
}