import { Button } from "@/components/ui/button";
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";
import QuestionnaireLogo from "./QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "./questions-footer";

export const TimelineSelection = ({ onNext }: QuestionnaireStepProps) => {
    const {
        weight,
        goalWeight,
        selectedTimeline,
        setSelectedTimeline,
        step,
    } = useQuestionnaire();

    // Step - 6
    const desireWeight = Math.max(0, Number(weight) - Number(goalWeight));
    const timelines = [
        "in 3 months",
        "in 6 months",
        "in 12 months",
        "I don't have a timeline in mind",
    ];

    const handleStep6Continue = () => {
        if (selectedTimeline) {
            // setStep(7);
            onNext();
        }
    };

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
                                style={{ width: "36%" }}
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="text-left mb-6">
                        <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                            <span className="text-[#007AFF]">{goalWeight} lbs</span> is a
                            strong goal. Working towards losing{" "}
                            <span className="text-[#007AFF]">{desireWeight} lbs</span>{" "}
                            shows real commitment to your health.
                        </h1>
                        <p className="text-sm md:text-base text-slate-700 font-medium leading-relaxed">
                            How quickly would you like to move toward your goal in a way
                            that feels right for you?
                        </p>
                    </div>

                    {/* Selection Form */}
                    <div className="space-y-3 mb-8">
                        {timelines.map((time) => {
                            const isSelected = selectedTimeline === time;
                            return (
                                <button
                                    key={time}
                                    type="button"
                                    onClick={() => setSelectedTimeline(time)}
                                    onKeyDown={(e) => {
                                        // spacebar or Enter toggles the selection
                                        if (e.key === " " || e.key === "Enter") {
                                            e.preventDefault();
                                            setSelectedTimeline(time);
                                        }
                                    }}
                                    aria-pressed={isSelected}
                                    className={`
                    flex items-center gap-4 p-4 rounded-xl border-2 bg-white transition-all shadow-sm w-full
                    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                    ${isSelected
                                            ? "border-primary ring-1 ring-primary"
                                            : "border-gray-200 hover:border-blue-300"
                                        }
                  `}
                                >
                                    {/* indicator */}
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
                                        {time}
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
                        onClick={handleStep6Continue}
                        disabled={!selectedTimeline}
                        aria-disabled={!selectedTimeline}
                    >
                        Next →
                    </Button>
                </div>
            </main>

            <QuestionsFooter />
        </div>
    );
}