import PromoTopBar from "@/components/PromoTopBar";
import { Button } from "@/components/ui/button";
import {
  QuestionnaireStepProps,
  useQuestionnaire,
} from "@/context/QuestionnaireContext";
import { useState } from "react";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";
import { Checkbox } from "@/components/ui/checkbox";
import chart from "@/assets/chart.svg";
import hatIcon from "@/assets/hat-icon.svg";

import ConfettiBurst from "@/components/ui/ConfettiBurst";

export const Chart = ({ onNext }: QuestionnaireStepProps) => {
  const { weight, goalWeight, halfMonths, goalDateString, setStep, step } =
    useQuestionnaire();
  const currentW = parseInt(weight) || 0;
  const goalW = parseInt(goalWeight) || 0;
  // const totalLoss = currentW - goalW; // (Variable unused after removal of text)

  const handleStep7Continue = () => {
    // No validation needed anymore, just proceed
    onNext();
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
                style={{ width: "42%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-2">
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 leading-tight">
              Great news, you’re <span className="text-[#007AFF]">closer</span>{" "}
              than you think.
            </h1>
            <p className="text-sm md:text-base text-slate-700 font-medium leading-relaxed">
              Your goal is absolutely within reach with FM’s expert-led program.
              We’ll guide you toward{" "}
              <span className="text-[#007AFF] font-bold">{goalWeight} lbs</span>{" "}
              with a safe, personalized plan.
            </p>
          </div>

          {/*Chart and Table*/}
          <section className="w-full">
            <div className="mx-auto max-w-2xl overflow-hidden">
              {/* Chart */}
              <div className="h-auto pb-6">
                <section className="w-full">
                  <div className="mx-auto">
                    <div className="relative w-full overflow-hidden">
                      {/* Background chart image */}
                      <img
                        src={chart}
                        alt="Weight loss curve"
                        className="block w-full h-auto"
                      />

                      {/* User Weight */}
                      <div className="absolute top-[18%] left-[21%] -translate-x-1/2 -translate-y-1/2 text-center bg-white p-2 rounded-full">
                        <span className="block text-xl md:text-2xl font-bold text-slate-900 leading-none">
                          {weight}{" "}
                          <span className="text-xs font-bold">lbs</span>
                        </span>
                      </div>

                      {/* 1.5 Months */}
                      <div className="absolute top-[56%] left-[52%] -translate-x-1/2 -translate-y-1/2 text-center bg-white p-2 rounded-full">
                        <span className="block text-xl md:text-2xl font-bold text-slate-900 leading-none">
                          {(
                            (parseFloat(weight) + parseFloat(goalWeight)) /
                            2
                          ).toFixed(0)}{" "}
                          <span className="text-sm font-bold">lbs</span>
                        </span>
                      </div>

                      {/* User Goal */}
                      <div className="absolute top-[85%] left-[82%] -translate-x-1/2 -translate-y-1/2 text-center bg-primary p-3 rounded-full border-4 border-blue-300 w-28">
                        <span className="block text-xl md:text-2xl font-bold text-white leading-none">
                          {goalWeight + " "}
                          <span className="text-sm font-bold">lbs</span>
                        </span>
                        <div className="absolute top-[-43%] md:top-[-40%] left-[63%] md:left-[60%] h-12 md:h-12 w-12 md:w-12">
                          <div className="relative w-full h-full">
                            {/* Live confetti emitter */}
                          <div className="absolute left-1/2 top-[18%] -translate-x-1/2">
                          <ConfettiBurst
                            // Convert to String just to be 100% sure of the match
                            active={true} 
                            rate={18}
                            emitMs={2200}
                          />
                        </div>

                            <img
                              src={hatIcon}
                              alt="Confetti hat"
                              className="block w-full h-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative p-4 text-slate-900">
                      <div className="">
                        <p className="absolute left-[11%] md:left-[15.3%] top-[20%] font-bold text-sm px-4">
                          Today
                        </p>
                      </div>
                      <div className="">
                        <p className="absolute left-[37%] md:left-[42.5%] top-[20%] font-bold text-sm px-4">
                          {halfMonths} Months
                        </p>
                      </div>
                      <div className="">
                        <p className="absolute left-[71%] md:left-[75%] top-[20%] font-bold text-sm px-4">
                          {goalDateString}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Disclaimer */}
                  <div className="border-t border-slate-200 bg-white px-6 py-4">
                    <p className="text-center mx-auto max-w-2xl text-[11px] leading-relaxed text-slate-500 md:text-xs">
                      These figures are for informational purposes only and not
                      a guarantee of results. Your weight loss will depend on
                      your exercise, diet, and medication adherence. Data is
                      based on studies from published medical research.
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </div>
        {/* Actions */}
        <div className="w-full max-w-md mx-auto">
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={handleStep7Continue}
            // Removed 'disabled' prop
          >
            Next →
          </Button>
        </div>
      </main>
      <QuestionsFooter />
    </div>
  );
};
