import { Button } from "@/components/ui/button";

// Common Components
import QuestionnaireLogo from "../questions/QuestionnaireLogo";
import PromoTopBar from "@/components/PromoTopBar";
import QuestionsFooter from "../questions/questions-footer";

// Context
import { useProduct } from "@/context/ProductContext";

// Assets
import semaglutideBg from "@/assets/semaglutide-choose-plan.webp";
import tirzepatideBg from "@/assets/tirzepatide-choose-plan.webp";
import { QuestionnaireStepPropsWithBack } from "@/context/QuestionnaireContext";

import giftIcon from "@/assets/gift_icon.png";

import includesIcon1 from "@/assets/includes_icon_1.png";
import includesIcon2 from "@/assets/includes_icon_2.png";
import includesIcon3 from "@/assets/includes_icon_3.png";
import includesIcon4 from "@/assets/includes_icon_4.png";

export const ProductSelection = ({
  onNext,
  onBack,
}: QuestionnaireStepPropsWithBack) => {
  // --- Global Data ---
  const {
    getSemaglutidePrice,
    getTirzepatidePrice,
    loadingProducts,
    selectedFinalMedication,
    setSelectedFinalMedication,
  } = useProduct();

  // --- Logic ---
  const handleContinue = () => {
    if (selectedFinalMedication) {
      onNext();
    }
  };

  const handleSelect = (medication: string) => {
    setSelectedFinalMedication(medication);
  };

  // --- Render ---
  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#EBF3FF]">
      <PromoTopBar />

      <main
        id="main-content"
        role="main"
        className="flex-grow flex flex-col px-4 step-15 justify-between"
      >
        <div className="mx-auto max-w-xl w-full">
          <QuestionnaireLogo />

          {/* Progress Bar Track */}
          <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
            <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: "90%" }}
              ></div>
            </div>
          </div>

          {/* Header */}
          <div className="text-left mb-6 md:px-0">
            <h1 className="text-2xl md:text-[28px] font-semibold text-slate-900 mb-2">
              What medication are you interested in?
            </h1>
            {loadingProducts && (
              <p className="text-base md:text-lg text-primary animate-pulse mt-2">
                Loading products...
              </p>
            )}
          </div>

          {/* Selection Cards */}
          <div className="max-w-2xl mx-auto space-y-4 md:px-0">
            {/* Tirzepatide Card */}
            <button
              type="button"
              onClick={() => handleSelect("tirzepatide")}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  handleSelect("tirzepatide");
                }
              }}
              aria-pressed={selectedFinalMedication === "tirzepatide"}
              className={`
                relative flex items-center justify-between
                bg-white p-4 rounded-xl border-2 shadow-sm transition-all h-[9rem] w-full overflow-hidden
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${
                  selectedFinalMedication === "tirzepatide"
                    ? "border-primary ring-1 ring-primary"
                    : "border-gray-200 hover:border-blue-300"
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-4">
                {/* Radio Circle */}
                <span
                  className={`
                    w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0
                    ${
                      selectedFinalMedication === "tirzepatide"
                        ? "border-primary"
                        : "border-gray-300"
                    }
                  `}
                >
                  {selectedFinalMedication === "tirzepatide" && (
                    <span className="w-3 h-3 bg-primary rounded-full" />
                  )}
                </span>

                <span className="font-bold text-slate-900 text-xl md:text-2xl text-left">
                  Tirzepatide
                  <p className="text-xs md:text-sm text-slate-600 font-normal">
                    Compounded with B12
                  </p>
                  <p className="text-base md:text-lg text-green-700 font-normal">
                    Starts at{" "}
                    <span className="font-bold">${getTirzepatidePrice()}</span>
                  </p>
                </span>
              </span>
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-full w-[100%]"
                style={{
                  backgroundImage: `url(${tirzepatideBg})`,
                  backgroundSize: "contain",
                  backgroundPosition: "right center",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </button>

            {/* Semaglutide Card */}
            <button
              type="button"
              onClick={() => handleSelect("semaglutide")}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  handleSelect("semaglutide");
                }
              }}
              aria-pressed={selectedFinalMedication === "semaglutide"}
              className={`
                relative flex items-center justify-between
                bg-white p-4 rounded-xl border-2 shadow-sm transition-all h-[9rem] w-full overflow-hidden
                focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                ${
                  selectedFinalMedication === "semaglutide"
                    ? "border-primary ring-1 ring-primary"
                    : "border-gray-200 hover:border-blue-300"
                }
              `}
            >
              <span className="relative z-10 flex items-center gap-4">
                {/* Radio Circle */}
                <span
                  className={`
                    w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0
                    ${
                      selectedFinalMedication === "semaglutide"
                        ? "border-primary"
                        : "border-gray-300"
                    }
                  `}
                >
                  {selectedFinalMedication === "semaglutide" && (
                    <span className="w-3 h-3 bg-primary rounded-full" />
                  )}
                </span>

                <span className="font-bold text-slate-900 text-xl md:text-2xl text-left">
                  Semaglutide
                  <p className="text-xs md:text-sm text-slate-600 font-normal">
                    Compounded with B12
                  </p>
                  <p className="text-base md:text-lg text-green-700 font-normal">
                    Starts at{" "}
                    <span className="font-bold">${getSemaglutidePrice()}</span>
                  </p>
                </span>
              </span>
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-full w-[100%]"
                style={{
                  backgroundImage: `url(${semaglutideBg})`,
                  backgroundSize: "contain",
                  backgroundPosition: "right center",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </button>
            <p className="m-auto w-full text-xs text-center">
              *This is a compounded medication. It is not FDA-approved. Prepared
              by Manifest Pharmacy
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="">
          <div className="flex gap-3 max-w-md m-auto md:gap-6 px-4 md:px-0">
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
              onClick={handleContinue}
              disabled={!selectedFinalMedication}
              className="flex-1"
            >
              Next →
            </Button>
          </div>
        </div>

        {/* Benefits */}
        <section className="w-full mt-9">
          <div className="mx-auto max-w-xl rounded-[10px] bg-[#fff] px-4 md:px-6 py-4 md:py-4 shadow-sm">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4 md:mb-5">
              <p className="text-sm md:text-base font-medium text-slate-600">
                Your all-inclusive plan includes upgraded benefits:
              </p>
              <img
                src={giftIcon}
                alt="Gift Icon"
                className="h-50 w-auto md:h-50 object-contain"
              />
            </div>

            {/* Row 1 */}
            <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff] first:border-t-0">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                  <img
                    src={includesIcon1}
                    alt="Video calls"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-xs md:text-sm text-slate-600">
                  <b>Private & Encrypted </b>- Your info stays protected.
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$129.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                  <img
                    src={includesIcon2}
                    alt="Phone assistance"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-xs md:text-sm text-slate-600">
                  <b>Unlimited </b>Chats With Clinicians
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$69.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                  <img
                    src={includesIcon3}
                    alt="FMmeds agents"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-xs md:text-sm text-slate-600">
                  <b>100% U.S. </b>Based FMmeds Care Agents
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$49.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>

            {/* Row 4 */}
            <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                  <img
                    src={includesIcon4}
                    alt="Refills guaranteed"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="text-xs md:text-sm text-slate-600">
                  On-Time Refills <b>Guaranteed</b>
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$69.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>
            {/* Row 5 */}
            <div className="flex gap-4 items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
              <div className="flex items-center">
                <span className="text-xs md:text-sm text-slate-600">
                  All approved orders are processed within 24 hours. Total
                  estimated delivery time is 1-5 business days from prescription
                  approval.
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$19.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <QuestionsFooter />
    </div>
  );
};
