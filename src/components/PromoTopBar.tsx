import klarnaLogo from "@/assets/klarna_payment_badge.svg";
import { useLocation, useNavigate } from "react-router-dom";

export default function PromoTopBar({to = null}: {to?: string}) {
  const navigate = useNavigate();
  const { search } = useLocation();
  
    const handleClick = () => {
      if(!to) return;
      navigate(to + search);
    };

  return (
    <div className="relative w-full bg-white overflow-hidden z-50" role="banner" aria-label="Klarna payment option" onClick={handleClick}>
      {/* Content */}
      <div className="flex items-center justify-center gap-2 px-3 py-3 text-center">
        <p className="text-sm md:text-base font-normal text-slate-700 leading-tight">
          Buy now, <span className="font-bold text-primary">Pay Later</span> now available with
        </p>
        <img
        src={klarnaLogo}
        alt="Klarna logo"
        className="h-6 w-auto shrink-0"
      />
      </div>
    </div>
  );
}