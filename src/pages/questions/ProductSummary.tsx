import { Button } from "@/components/ui/button";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";

// Context
import { useProduct } from "@/context/ProductContext";

// Assets
import checkmark from "@/assets/check-mark.svg";
import semaglutideBottleBox from "@/assets/semaglutide-fmmeds-bottle-box.webp";
import tirzepatideBottleBox from "@/assets/trizepatide-fmmeds-bottle-box.webp";
import { QuestionnaireStepPropsWithBack } from "@/context/QuestionnaireContext";

export const ProductSummary = ({ onNext, onBack }: QuestionnaireStepPropsWithBack) => {
  // --- Global Data ---
  const {
    getSemaglutidePrice,
    getTirzepatidePrice,
    loadingProducts,
    selectedFinalMedication,
  } = useProduct();

  // --- Logic ---
  const isTirzepatide = selectedFinalMedication === "tirzepatide";
  const productName = isTirzepatide ? "Tirzepatide" : "Semaglutide";

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-16 justify-between"
      >
        <div className="mx-auto max-w-xl">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "96%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-8 md:mb-4">
            <h1 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-6 text-gray-900">
              <span className="font-bold">Good choice!</span> <br />
              <span className="text-primary">{productName} </span>is helping
              thousands lose weight and feel better.
            </h1>
            {loadingProducts && (
              <p className="text-base md:text-lg text-primary animate-pulse mt-2">
                Loading products...
              </p>
            )}
          </div>

          {/* Selection Card */}
          <div className="max-w-xl">
            <div className="mb-2 md:mb-2 md:px-0">
              <section className="max-w-md m-auto">
                <article
                  className="relative rounded-2xl border border-primary bg-white px-6 md:px-8 py-6 md:py-10 shadow-sm h-auto"
                  onClick={onNext}
                >
                  {/* Badge */}
                  <div
                    className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full px-5 py-2 text-xs font-semibold shadow-sm border ${
                      isTirzepatide
                        ? "bg-[#EDE9FE] border-[#DDD6FE] text-[#7246B5]" // Advanced Option Colors
                        : "bg-[#D1FAE5] border-[#A7F3D0] text-[#23886D]" // Best Value Colors
                    }`}
                  >
                    {isTirzepatide ? "Advanced Option" : "Best Value"}
                  </div>

                  <div className="flex flex-row item-center justify-center">
                    <div className="flex flex-col justify-center w-full">
                      {/* Pricing and Image Row */}
                      <div className="flex items-center justify-between gap-3 md:gap-10">
                        <div className="flex-1">
                          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 md:mb-4">
                            {productName}
                          </h2>

                          <p className="text-xs md:text-sm tracking-wide text-slate-500">
                            Starts at
                          </p>

                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-slate-900">
                              $
                              {isTirzepatide
                                ? getTirzepatidePrice()
                                : getSemaglutidePrice()}
                            </span>
                            <span className="text-xs md:text-sm text-slate-700">
                              /month
                            </span>
                          </div>
                        </div>
                        <div className="flex-2">
                          <img
                            src={
                              isTirzepatide
                                ? tirzepatideBottleBox
                                : semaglutideBottleBox
                            }
                            alt={
                              isTirzepatide
                                ? "Tirzepatide + B12 vial"
                                : "Semaglutide + B12 vial"
                            }
                            className="h-auto md:h-[25vh] w-auto"
                          />
                        </div>
                      </div>

                      {/* Divider Line */}
                      <div className="w-full h-px bg-slate-300/70 mx-auto my-3 md:my-5" />

                      {/* Feature List */}
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        <li className="flex items-start gap-2">
                          <img
                            className="inline-block h-4 w-4 rounded-full bg-primary"
                            alt="checkmark"
                            src={checkmark}
                          />
                          <span>
                            {isTirzepatide
                              ? "+ 20%-25% Weight Loss*"
                              : "* 15–20% Weight Loss*"}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <img
                            className="inline-block h-4 w-4 rounded-full bg-primary"
                            alt="checkmark"
                            src={checkmark}
                          />
                          <span>
                            {isTirzepatide
                              ? "+ Works on 2 GLP Receptors"
                              : "* Works on 1 GLP Receptor"}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </article>
              </section>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 max-w-md m-auto md:gap-6 px-4">
          <Button
            variant="outline"
            size="lg"
            onClick={onBack}
            className="flex-1 text-base md:text-lg"
          >
            Go Back
          </Button>
          <Button
            variant="questionnarieNext"
            size="lg"
            onClick={onNext}
            className="flex-1 step-16-next-btn"
          >
            Next →
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="max-w-xl m-auto text-xs text-slate-700 text-center text-justify leading-5 pt-4 md:pt-8 mb-4">
          Based on the average weight loss in three 68-week clinical trials of
          patients without diabetes who reached and maintained a dose of 2.4
          mg/week of GLP-1 treatment, along with a reduced-calorie diet and
          increased physical activity.{" "}
          <a
            href="https://trimrx.com/blog/navigating-your-journey-when-to-up-dose-of-semaglutide-for-effective-weight-loss/?srsltid=AfmBOoogEQ9bV2-emhB-daalQ8urMxqH9JOrTmk2nsMA-RhY6T8ShUof"
            className="underline hover:text-primary font-semibold"
          >
            See details.
          </a>{" "}
          Results may vary based on starting weight and program adherence.
          Medication prescriptions are at the discretion of medical providers
          and may not be suitable for everyone. Consult a healthcare
          professional before starting any weight loss program. Medication
          dependent on clinician prescribing. Free shipping. Shipping times are
          based on averages for consultation is completed and medication is
          prescribed. Additional months of medication refill when paying in
          full.
        </p>
      </main>
      <QuestionsFooter />
    </div>
  );
};