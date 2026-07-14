import PromoTopBar from "@/components/PromoTopBar";
import { Button } from "@/components/ui/button";
import {
  QuestionnaireStepProps,
  useQuestionnaire,
} from "@/context/QuestionnaireContext";
import { useEffect, useState } from "react";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";
import { Checkbox } from "@/components/ui/checkbox";
import chart from "@/assets/chart.svg";
import hatIcon from "@/assets/hat-icon.svg";
import whatsNewIcon1 from "@/assets/whats-next-icon-1.png";
import whatsNewIcon2 from "@/assets/whats-next-icon-2.png";
import whatsNewIcon3 from "@/assets/whats-next-icon-3.png";
import whatsNewIcon4 from "@/assets/whats-next-icon-4.png";
import whatsNewIcon5 from "@/assets/whats-next-icon-5.png";
import saveMoneyIcon from "@/assets/save-money-icon.png";
import dosageIcon from "@/assets/dosage-icon.png";
import shippingIcon from "@/assets/shipping-icon.png";
import stethoscopeIcon from "@/assets/stethoscope-icon.png";

import ConfettiBurst from "@/components/ui/ConfettiBurst";
import TestimonialsA from "./TestimonialsA";
import TestimonialsB from "./TestimonialsB";
import FAQSection from "@/components/index-page/FAQSection";
import { useProduct } from "@/context/ProductContext";
import StickyCtaButtonCongrats from "@/components/StickyCtaButtonCongrats";

export const Congrats = ({ onNext }: QuestionnaireStepProps) => {
  const { selectedFinalMedication } = useProduct();

  const {
    weight,
    goalWeight,
    halfMonths,
    goalDateString,
    firstName,
    setStep,
    step,
  } = useQuestionnaire();
  const currentW = parseInt(weight) || 0;
  const goalW = parseInt(goalWeight) || 0;
  // const totalLoss = currentW - goalW; // (Variable unused after removal of text)
  const showStickyButton = true;

  const handleStep18Continue = () => {
    // No validation needed anymore, just proceed
    onNext();
  };

  return (
    <div>
      <PromoTopBar />
      <main
        id="main-content"
        role="main"
        className={`min-h-screen bg-[#EBF3FF] px-4 step-${step}`}
      >
        <div className="mx-auto">
          <QuestionnaireLogo />

          {/* Header */}
          <div className="mx-auto max-w-2xl text-center mb-2 md:mb-2 px-4 md:px-0">
            <h1 className="text-2xl md:text-4xl font-bold mb-2 md:mb-2 text-black">
              Congrats <span className="text-primary">{firstName}</span>!
              {/* <span className="text-primary">you're in!</span> */}
            </h1>
            <p className="text-base md:text-base text-black-300">
              America's most trending GLP-1 Weight Loss Program is ready for
              you.
              <br />
              <b>Apply your prescription and plan below</b>
            </p>
            {/* <p className="text-base md:text-base font-bold text-black-300">
              Claim your prescription and plan below to start achieving your
              goals.
            </p> */}
          </div>

          {/*Chart and Table*/}
          <section className="w-full py-2 px-2">
            <div className="mx-auto max-w-xl rounded-xl border border-blue-800 bg-[#F5F7FF] shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-[#E2EEFF] px-6 py-4 text-center">
                <h2 className="text-sm md:text-base font-semibold text-slate-900 md:text-xl">
                  {firstName}'s Medical Weight Loss Plan
                </h2>

                <div className="mt-4 flex flex-row items-center justify-center gap-20 md:gap-40 text-sm flex-row md:text-base">
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-black-300">
                      Your Current Weight
                    </span>
                    <span className="text-3xl font-black text-slate-900 leading-tight">
                      {weight}{" "}
                      <span className="text-base font-semibold">lbs</span>
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-black-300">
                      Your Target Weight
                    </span>
                    <span className="text-3xl font-black text-slate-900 leading-tight">
                      {goalWeight}{" "}
                      <span className="text-base font-semibold">lbs</span>
                    </span>
                  </div>
                </div>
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
                    </section>
                  </div>
                </div>
              </section>
              {/* Disclaimer */}
              <div className="border-t border-slate-200 bg-white px-6 py-4">
                <p className="text-center mx-auto max-w-2xl text-[11px] leading-relaxed text-slate-500 md:text-xs">
                  These figures are for informational purposes only and not a
                  guarantee of results. Your weight loss will depend on your
                  exercise, diet, and medication adherence. Data is based on
                  studies from published medical research.
                </p>
              </div>

              {/* Table */}
              {/* <div className="overflow-x-auto border-t border-slate-200 bg-white">
                <table className="min-w-full text-left text-[11px] md:text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#062088] to-[#2B35C5] text-white">
                      <th className="px-4 py-3 font-semibold">Plan</th>
                      <th className="px-4 py-3 font-semibold text-center">
                        %Loss
                      </th>
                      <th className="px-4 py-3 font-semibold text-center">
                        Weight Loss
                      </th>
                      <th className="px-4 py-3 font-semibold text-center">
                        New Weight
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedFinalMedication === "semaglutide" ? (
                      <>
                        <tr className="bg-[#F5F7FF]">
                          <td className="px-4 py-3">
                            Semaglutide Average Loss
                          </td>
                          <td className="px-4 py-3 text-center">16%</td>
                          <td className="px-4 py-3 text-center">35 lbs</td>
                          <td className="px-4 py-3 text-center">185 lbs</td>
                        </tr>
                        <tr className="bg-[#ECEFFC]">
                          <td className="px-4 py-3">
                            1 in 3 lose more on Semaglutide
                          </td>
                          <td className="px-4 py-3 text-center">23%</td>
                          <td className="px-4 py-3 text-center">51 lbs</td>
                          <td className="px-4 py-3 text-center">169 lbs</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        <tr className="bg-[#F5F7FF]">
                          <td className="px-4 py-3">
                            Tirzepatide Average Loss
                          </td>
                          <td className="px-4 py-3 text-center">22%</td>
                          <td className="px-4 py-3 text-center">48 lbs</td>
                          <td className="px-4 py-3 text-center">172 lbs</td>
                        </tr>
                        <tr className="bg-[#ECEFFC]">
                          <td className="px-4 py-3">
                            Max expected on Tirzepatide
                          </td>
                          <td className="px-4 py-3 text-center">28%</td>
                          <td className="px-4 py-3 text-center">62 lbs</td>
                          <td className="px-4 py-3 text-center">158 lbs</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div> */}
            </div>
          </section>

          {/* What's New */}
          <section className="w-full bg-[#EBF3FF] py-6 px-2">
            <div className="mx-auto max-w-xl rounded-xl bg-[#DDEBFE] px-5 py-7 sm:px-8 sm:py-10 shadow-sm">
              {/* Heading */}
              <header>
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                  What&apos;s Next?
                </h2>
                <p className="mt-1 text-sm sm:text-base text-slate-700 max-w-2xl">
                  You are about to join thousands losing weight with Semaglutide
                  &amp; Tirzepatide.
                </p>
                <div className="mt-4 h-px w-full bg-slate-200" />
              </header>
              <hr />

              {/* Steps */}
              <div className="mt-5 space-y-5 sm:space-y-6">
                {/* Step 1 */}
                <div className="flex items-start gap-4">
                  <img
                    src={whatsNewIcon1}
                    alt="Prescription icon"
                    className="mt-1 h-10 w-10 flex-shrink-0 sm:h-12 sm:w-12"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Select your plan
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 max-w-xl">
                      You'll choose between monthly, quarterly or bi-annual
                      plans.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-4">
                  <img
                    src={whatsNewIcon2}
                    alt="Credit card icon"
                    className="mt-1 h-7 w-10 flex-shrink-0 sm:h-12 sm:w-12"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Pre–Authorize Your Card
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 max-w-xl">
                      Your payment method will be authorized and charged only if
                      a licensed provider determines that treatment is
                      clinically appropriate for you after reviewing your
                      complete medical intake. If treatment is not approved, no
                      charge will occur (Funds are held until shipment. If
                      denied, funds will be released back to you.)
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-4">
                  <img
                    src={whatsNewIcon3}
                    alt="Medical intake icon"
                    className="mt-1 h-10 w-10 flex-shrink-0 sm:h-12 sm:w-12"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Complete The Medical Intake
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 max-w-xl">
                      Once your payment is made, we will send you an email with
                      instructions on how to access your FMmeds patient portal
                      and complete a few medical questions for the doctor.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-4">
                  <img
                    src={whatsNewIcon4}
                    alt="Doctor icon"
                    className="mt-1 h-10 w-10 flex-shrink-0 sm:h-12 sm:w-12"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Doctor&apos;s Review
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 max-w-xl">
                      The doctor will review your chart. (Usually within 5 hours
                      including weekends.)
                    </p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="flex items-start gap-4">
                  <img
                    src={whatsNewIcon5}
                    alt="Shipping icon"
                    className="mt-1 h-10 w-10 flex-shrink-0 sm:h-12 sm:w-12"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      Approval and Shipping
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 max-w-xl">
                      Once approved, your prescription is filled by a licensed
                      503A compounding pharmacy and shipped in
                      temperature-controlled packaging. Most orders ship the
                      same day, Monday–Friday, with tracking emailed after
                      shipment.
                    </p>
                    <p className="mt-3 text-xs sm:text-xs text-slate-700 max-w-xl">
                      *Manifest Pharmacy, 1018 S. Batesville Rd, Building 4-A,
                      Greer, SC 29650
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonial 1 */}
          <section className="w-full px-2 bg-[#EBF3FF]">
            <TestimonialsA />
          </section>

          {/* All-Included Section */}
          <section className="w-full bg-[#EBF3FF] px-2">
            <div className="mx-auto max-w-xl text-center">
              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-black leading-tight text-slate-900">
                One Price.
                <br />
                Everything included.
              </h2>

              {/* Main content wrapper */}
              <div className="mt-8 space-y-4">
                {/* Top gradient card */}
                <button
                  className="mt-3 w-full rounded-[2vw] md:rounded-[0.7vw] bg-gradient-to-r from-[#062088] to-[#2B35C5] text-md font-bold text-white shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                  onClick={handleStep18Continue}
                >
                  <div className="rounded-xl bg-gradient-to-r from-[#367AF5] to-[#58AAFF] px-6 py-5 text-left text-white flex items-center gap-4 shadow-md">
                    <img
                      src={dosageIcon}
                      alt="Medication vial"
                      className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm md:text-base font-semibold">
                        All Dosages the Same Low Price
                      </p>
                      <p className="mt-1 text-xs md:text-sm text-white">
                        We do not charge you double like competitors when you
                        increase your dosage.
                      </p>
                    </div>
                  </div>
                </button>

                {/* White feature rows */}
                <div className="space-y-3">
                  {/* Row 1 */}
                  <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 text-left shadow-sm">
                    <div className="flex items-center gap-4">
                      <img
                        src={stethoscopeIcon}
                        alt="Doctor support"
                        className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0"
                      />
                      <p className="text-sm md:text-base font-bold text-black-900">
                        Doctor Support
                        <br className="hidden sm:block" />
                        <span className="sm:whitespace-nowrap">
                          and Monitoring
                        </span>
                      </p>
                    </div>
                    <p className="ml-4 text-xs md:text-sm font-bold text-black-900">
                      Included
                    </p>
                  </div>

                  {/* Row 2 */}
                  <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 text-left shadow-sm">
                    <div className="flex items-center gap-4">
                      <img
                        src={shippingIcon}
                        alt="Free express shipping"
                        className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0"
                      />
                      <p className="text-sm md:text-base font-bold text-black-900">
                        Free Express Shipping
                      </p>
                    </div>
                    <p className="ml-4 text-xs md:text-sm font-bold text-black-900">
                      Included
                    </p>
                  </div>

                  {/* Row 3 */}
                  <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 text-left shadow-sm">
                    <div className="flex items-center gap-4">
                      <img
                        src={saveMoneyIcon}
                        alt="No membership fees"
                        className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0"
                      />
                      <p className="text-sm md:text-base font-bold text-black-900">
                        Never Pay Monthly Membership Fees
                      </p>
                    </div>
                    <p className="ml-4 text-xs md:text-sm font-bold text-black-900">
                      Included
                    </p>
                  </div>
                </div>

                {/* Bottom gradient CTA */}
                <>
                  <button
                    className="
                                w-full px-6 py-5
                                relative overflow-hidden
                                inline-flex items-center justify-center
                                rounded-[2vw] md:rounded-[0.7vw] 
                                text-sm md:text-base font-semibold text-white
                                bg-gradient-to-r from-[#367AF5] to-[#58AAFF]
                                hover:from-from-[#367AF5] to-[#58AAFF]
                                shadow-md
                                transition-all 
                              "
                    onClick={handleStep18Continue}
                  >
                    <span className="relative z-10">
                      <div className="text-center text-white">
                        <p className="text-lg md:text-xl font-bold">
                          Start Losing Weight Now
                        </p>
                      </div>
                    </span>

                    {/* continuous glossy shine */}
                    <span className="absolute inset-0 pointer-events-none animate-shine bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] bg-[length:200%_100%]"></span>
                  </button>
                </>
              </div>
            </div>
          </section>

          {/* Testimonial 2 */}
          <section className="w-full px-2 bg-[#EBF3FF]">
            <TestimonialsB />
          </section>

          {/* What you can expect */}
          <section className="w-full bg-[#EBF3FF] py-6">
            <div className="mx-auto max-w-xl px-2 md:px-0 text-center">
              {/* Heading */}
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">
                What You can Expect
              </h2>
              <p className="mt-3 text-sm md:text-base font-semibold text-slate-800">
                Join the millions of Americans losing weight with Semaglutide
                and start seeing results in as little as 4 weeks!
              </p>

              {/* Cards */}
              <div className="mt-8 space-y-4">
                {/* Card 1 */}
                <div className="rounded-xl border bg-white px-6 py-5 shadow-sm">
                  <h3 className="text-lg md:text-xl font-extrabold text-black-300">
                    Lose weight
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-black-700">
                    On average, Semaglutide &amp; Tirzepatide users lose around
                    15% – 25% of their body weight
                  </p>
                </div>

                {/* Card 2 */}
                <div className="rounded-xl border bg-white px-6 py-5 shadow-sm">
                  <h3 className="text-lg md:text-xl font-extrabold text-black-300">
                    Feel fuller, longer
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-black-700">
                    Semaglutide and Tirzepatide{" "}
                    <span className="underline font-extrabold">
                      suppresses appetite
                    </span>{" "}
                    and curbs food cravings**
                  </p>
                </div>

                {/* Card 3 */}
                <div className="rounded-xl border bg-white px-6 py-5 shadow-sm">
                  <h3 className="text-lg md:text-xl font-extrabold text-black-300">
                    Reduce cholesterol
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-black-700">
                    GLP Medication has been shown to{" "}
                    <span className="underline font-extrabold">
                      reduce total cholesterol
                    </span>
                    , LDL cholesterol &amp; triglycerides**
                  </p>
                </div>

                {/* Card 4 */}
                <div className="rounded-xl border bg-white px-6 py-5 shadow-sm">
                  <h3 className="text-lg md:text-xl font-extrabold text-black-300">
                    Improve heart health
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-black-700">
                    <span className="underline font-extrabold">
                      Prevent heart attacks
                    </span>{" "}
                    and reduce the risk of major cardiac events***
                  </p>
                </div>
              </div>
            </div>
          </section>
          <div className="m-auto max-w-xl pb-24">
            <FAQSection
              faqs={[
                {
                  q: "How much does the program cost?",
                  a: "The program cost starts with $95.00/mo for Semaglutide and $145.00/mo for Tirzepatide. This cost covers your physician review, full personalized plan, Online Clinician Visit and the cost of the prescription medication shipped right to your door.",
                },
                {
                  q: "Does the price of medication ever increase?",
                  a: "Short answer: No. Even if your dosage increases in subsequent months. The price of medication and ongoing care will remain the same.",
                },
                {
                  q: "What can I expect after I sign up?",
                  a: "Once you complete the initial pre-qualification check you will receive credentials to our member portal where you will answer the health intake quiz, then a licensed clinician in your sate will review your information and depending on your health needs, may prescribe a personalized GLP-1 treatment plan.",
                },
                {
                  q: "I am already prescribed GLP-1 from another company, can I start at a higher dosage?",
                  a: "If you have a previous prescription at another weight-loss company, a clinician may determine that it is appropriate to start your dosage at the level equivalent to your previous prescription, provided that it has been no more than two weeks since your last injection.",
                },
                {
                  q: "Do you require insurance?",
                  a: "We do not require insurance, we accept cash only. We take all major credit cards, including Visa and American Express.",
                },
              ]}
            />
          </div>
        </div>
      </main>

      {/* Action */}
      {showStickyButton && (
        <StickyCtaButtonCongrats
          label="Click To Start Losing Weight"
          infoText="Semaglutide & Tirzepatide in-stock"
          to="/plans"
        />
      )}
    </div>
  );
};
