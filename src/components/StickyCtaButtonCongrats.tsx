import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";


type StickyCtaButtonProps = {
  label?: string;
  disabled?: boolean;
  infoText?: string;
  to?: string;
};

export default function StickyCtaButton({
  label = "Take the Quiz",
  disabled = false,
  infoText = "Semaglutide & Tirzepatide in-stock",
  to = "/questionnaire/1",
}: StickyCtaButtonProps) {
  const navigate = useNavigate();
  const { search } = useLocation();

  const [isMounted, setIsMounted] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    navigate(to + search);
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

return (
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)]"
      >
        {/* Frosted gradient with blur fade */}
        <div
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0 h-32
            bg-gradient-to-t from-primary/90 to-transparent
            backdrop-blur-lg
            z-0
          "
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, black 60%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, black 60%, transparent 100%)",
          }}
        />

        {/* Content ABOVE gradient */}
        <div className="pointer-events-auto relative z-10 mx-auto max-w-xl">
          {/* Button */}
          <button
            type="button"
            onClick={handleClick}
            disabled={disabled}
            aria-label={label}
            className={[
              "flex w-full items-center justify-center gap-3",
              "rounded-full bg-white text-blue-700",
              "shadow-[0_12px_28px_rgba(0,0,0,0.18)]",
              "py-4",
              "ring-1 ring-black/5",
              "transition-transform duration-150 ease-out",
              "hover:translate-y-[-1px] active:translate-y-0",
              "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30",
              "disabled:opacity-60 disabled:cursor-not-allowed",
            ].join(" ")}
          >
            <span className="text-lg font-semibold tracking-tight">
              {label}
            </span>

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h12" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>

          {/* Info row */}
          <div className="mt-2 flex items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-white">
            {/* PULSING DOT CONTAINER */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            </span>
            <span>{infoText}</span>
          </div>
        </div>
      </div>
  );
}