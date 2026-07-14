import React from "react";
import fmmedsLogo from "@/assets/gettrim-logo.png";

const CheckOutHeader: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-200" role="contentinfo">
      <div className="mx-auto flex items-center justify-center px-2 py-2 md:py-4">
        <img
          src={fmmedsLogo}
          alt="FMMEDS"
          className="h-4 md:h-6 object-contain"
        />
      </div>
    </header>
  );
};

export default CheckOutHeader;
