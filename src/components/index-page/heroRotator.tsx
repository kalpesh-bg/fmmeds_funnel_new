import { useEffect, useState } from "react";

const messages = [
  "Doctor-Reviewed Treatment Plans",
  "Simple Three-Step Process",
  "No Membership Fees Ever",
  "Fast Home Delivery",
  "Clinically Guided Weight Care",
];

export default function GuaranteeRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex w-full justify-center px-4">
      <div className="relative w-full max-w-lg h-8 overflow-hidden">
        <div
          key={index}
          className="absolute inset-0 flex items-center justify-center gap-2 text-sm md:text-base font-semibold text-gray-700 animate-slideUp"
        >
          <span className="inline-flex h-5 w-5 md:h-5 md:w-5 items-center justify-center rounded-full bg-[#00B67A] text-white text-[11px] md:text-xs shrink-0">
            ✓
          </span>
          <span className="whitespace-nowrap">{messages[index]}</span>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(20px); /* Start below */
          }
          15% {
            opacity: 1;
            transform: translateY(0);    /* Settle in center */
          }
          85% {
            opacity: 1;
            transform: translateY(0);    /* Stay in center */
          }
          100% {
            opacity: 0;
            transform: translateY(-20px); /* Exit upwards */
          }
        }

        .animate-slideUp {
          animation: slideUp 3s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
