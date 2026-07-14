import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import Logo from "@/assets/gettrim_logo.svg";

interface MarketingPopupProps {
  PopUpImageSection: React.ReactElement;
}

const MarketingPopup: React.FC<MarketingPopupProps> = ({
  PopUpImageSection,
}: MarketingPopupProps) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  const [isVisible, setIsVisible] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const handleExitIntent = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;

      if (e.clientY <= 0 && !hasTriggered) {
        setHasTriggered(true);
        setIsVisible(true);
        setTimeout(() => setAnimate(true), 10);
      }
    };

    document.addEventListener("mouseleave", handleExitIntent);

    return () => {
      document.removeEventListener("mouseleave", handleExitIntent);
    };
  }, [hasTriggered]);

  const handleClose = () => {
    setAnimate(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  const handleAnswerClick = (answer: string) => {
    navigate("/questionnaire" + search, { state: { preSelectedGoal: answer } });
  };

  if (!isVisible) return null;

  return (
    <div
      className={`
        hidden lg:flex
        fixed inset-0 z-[9999] flex items-center justify-center p-4 
        transition-all duration-500 ease-out
        ${animate ? "bg-black/60 backdrop-blur-sm opacity-100" : "bg-black/0 backdrop-blur-none opacity-0"}
      `}
    >
      {/* Container with Scale & Fade Animation */}
      <div
        className={`
          relative flex w-full max-w-5xl min-h-[623px] flex-col overflow-hidden rounded-2xl bg-[#eff6ff] shadow-2xl md:flex-row md:bg-white
          transition-all duration-50 ease-[cubic-bezier(0.34,1.56,0.64,1)] 
          ${animate ? "scale-100 opacity-100 translate-y-0" : "scale-90 opacity-0 translate-y-8"}
        `}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/5 p-1 text-gray-500 transition hover:bg-black/10 hover:text-black md:bg-transparent"
        >
          <X size={20} />
        </button>

        {/* LEFT SIDE: Content */}
        <div className="flex w-full flex-col justify-center md:w-1/3 md:p-10 bg-gradient-to-b from-white via-[#EDF3FF] to-[#D7E9E6]">
          <div className="mb-6">
            <img src={Logo} alt="FMmeds Logo" className="h-5 mb-6 m-auto" />
            <h3 className="text-3xl font-semibold leading-tight text-center text-slate-900">
              What's your top weight loss goal?
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {[
              "Improve my health",
              "Feel better about myself",
              "Improve my quality of life",
              "All of the above",
            ].map((answer) => (
              <button
                key={answer}
                onClick={() => handleAnswerClick(answer)}
                className="group flex w-full items-center justify-between rounded-xl border border-blue-100 bg-white px-5 py-4 text-left text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-300 hover:shadow-md active:scale-[0.98]"
              >
                {answer}
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-50 text-slate-300 transition-colors group-hover:bg-blue-50 group-hover:text-blue-500">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: Image & Pricing Overlay */}
        {PopUpImageSection}
      </div>
    </div>
  );
};

export default MarketingPopup;
