import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface LowStockBannerProps {
  initialMinutes?: number; // default 7 minutes
}

type LowStockBannerContextType = { timeLeft: number, setTimeLeft: React.Dispatch<React.SetStateAction<number>>, startCounter: () => void };

const LowStockBannerContext = createContext<LowStockBannerContextType>({ timeLeft: 15 * 60, setTimeLeft: (time) => { }, startCounter: () => { } });

export const LowStockBannerProvider = (props: { children: ReactNode } & LowStockBannerProps) => {

  // Countdown state
  const [timeLeft, setTimeLeft] = useState(props.initialMinutes * 60);

  const startCounter = () => {

    if(timeLeft < props.initialMinutes * 60) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }


  return <LowStockBannerContext.Provider value={{ timeLeft, setTimeLeft, startCounter }}>{props.children}</LowStockBannerContext.Provider>
}

const LowStockBanner: React.FC<LowStockBannerProps> = ({
  initialMinutes = 15,
}) => {

  const { timeLeft, startCounter } = useContext(LowStockBannerContext);


  useEffect(() => {

    // if not started yet, start counter
    startCounter();
  }, []);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  // Today's date
  const getTodayDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <section className="w-full m-auto pt-1">
      {/* Flash animation CSS */}
      <style>{`
        @keyframes flash {
          0%, 100% { opacity: 1; background-color: #FFC700; }
          50% { opacity: 0.4; background-color: #FFD84D; }
        }
        .animate-flash {
          animation: flash 1.2s infinite ease-in-out;
        }
      `}</style>

      {/* Low Stock Banner */}
      <div className="mx-auto">
        <div className="flex items-center gap-4 rounded-xl bg-[#062088] px-4 py-3 md:px-6 md:py-4 mb-4 text-white">

            {/* Countdown */}
            <p className="mt-1 text-xs md:text-[15px] text-white text-left">
              Your prescription is reserved exclusively for you for{" "}
              <span className="font-semibold text-xs md:text-[15px]">{formatTime(timeLeft)}</span>
            </p>
          </div>
        </div>
    </section>
  );
};

export default LowStockBanner;
