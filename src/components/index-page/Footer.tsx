import FMmedsLogo from "@/assets/gettrim_logo.webp";
import iconGuarantee from "@/assets/icon-guarantee.svg";
import iconDelivery from "@/assets/icon-delivery.svg";
import iconDoctors from "@/assets/icon-doctors.svg";
import iconEvaluation from "@/assets/icon-evaluation.svg";
import iconMail from "@/assets/icon-email.svg";
import iconPhone from "@/assets/icon-call.svg";
import iconCompany from "@/assets/icon-company.svg";
import iconLocation from "@/assets/icon-location.svg";
import paymentsCard from "@/assets/payments-icons.png";
import trustBadge from "@/assets/legitscript-icon.png";

export type FooterProps = {
  disclaimer: React.ReactElement;
};

export default function Footer({ disc }) {
  return (
    <footer className="w-full text-secondary-foreground pb-28 md:pb-0">
      {/* Top benefit strip */}
      <div className="border-t border-slate-300/70">
        <div className="grid grid-cols-2 md:grid-cols-4">
          <Benefit
            iconSrc={iconGuarantee}
            text="FMmeds money back guarantee"
            className="border-r border-b md:border-b-0"
          />
          <Benefit
            iconSrc={iconDelivery}
            text="Free Shipping Included"
            className="border-b md:border-b-0 md:border-r"
          />
          <Benefit
            iconSrc={iconDoctors}
            text="Licensed Healthcare Providers"
            className="border-r md:border-r"
          />
          <Benefit
            iconSrc={iconEvaluation}
            text="Clinical Evaluation Included"
            className=""
          />
        </div>
      </div>

      {/* Main footer content */}
      <div className="border-t border-slate-300/70">
        <div className="mx-auto max-w-[90rem] px-4 py-12 md:py-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between py-0">
            {/* Logo */}
            <div className="flex items-center justify-center mb-8 md:mb-0">
              <img src={FMmedsLogo} className="h-7" alt="FMmeds" />
            </div>

            <div className="flex flex-col w-full gap-3 md:flex-row md:flex-wrap md:items-center md:w-auto">
              <InfoPill iconSrc={iconMail} text="support@FMmeds.com" />
              <InfoPill iconSrc={iconPhone} text="(888) 996-8639" />
              <InfoPill
                iconSrc={iconCompany}
                text="Med Excellence United LLC d/b/a FMmeds"
              />
              <InfoPill
                iconSrc={iconLocation}
                text="1530 11th St Manhattan Beach, CA 90266"
              />
            </div>
          </div>

          {/* Disclaimer text */}
          <div className="mt-6 space-y-4 text-xs leading-5 text-secondary-foreground">
            {disc}
          </div>

          {/* Divider */}
          <div className="my-6 h-px w-full bg-slate-300/70" />

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
            <div className="flex flex-col gap-6 items-center md:items-start">
              <div className="text-xs text-secondary-foreground text-center md:text-left">
                © {new Date().getFullYear()} Med Excellence United LLC d/b/a FMmeds.
                <br/>
                All Rights Reserved.
              </div>
              {/* Trust badge */}
              <div>
                <a
                  href="https://www.legitscript.com/websites/?checker_keywords=fm-meds.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-opacity hover:opacity-80"
                >
                  <img
                    src={trustBadge}
                    alt="LegitScript Certified"
                    className="h-14 w-auto"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-6 items-center md:items-end">
              <div className="flex flex-col md:flex-row flex-wrap items-center md:items-end gap-4 md:gap-2 text-xs text-secondary-foreground">
                <a href="/termsofservice" className="hover:text-slate-700" target="_blank">
                  Terms Of Service
                </a>
                <span className="hidden md:block opacity-40">|</span>
                <a href="/privacypolicy" className="hover:text-slate-700" target="_blank">
                  Privacy Policy
                </a>
                {/* <span className="hidden md:block opacity-40">|</span>
                <a href="/returnsandrefund" className="hover:text-slate-700" target="_blank">
                  Returns &amp; Refund
                </a> */}
                <span className="hidden md:block opacity-40">|</span>
                <a href="/ccpa" className="hover:text-slate-700" target="_blank">
                  CCPA Opt-Out
                </a>
                <span className="hidden md:block opacity-40">|</span>
                <a href="/telehealthconsent" className="hover:text-slate-700" target="_blank">
                  Telehealth Consent
                </a>
                <span className="hidden md:block opacity-40">|</span>
                <a className="hover:text-slate-700">
                  Consumer Health Data Privacy Policy
                </a>
                <span className="hidden md:block opacity-40">|</span>
                <a className="hover:text-slate-700">
                  Your California Privacy Rights
                </a>
                <span className="hidden md:block opacity-40">|</span>
                <a className="hover:text-slate-700">
                  Patient Bill of Rights
                </a>
              </div>

              {/* Payment icons */}
              <div className="flex items-center gap-3">
                <PaymentIcon src={paymentsCard} alt="Visa" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ----------------------------------------------------------------------
// Sub-Components
// ----------------------------------------------------------------------

function Benefit({
  iconSrc,
  text,
  className = "",
}: {
  iconSrc: string;
  text: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center justify-center gap-3 px-4 py-8 md:px-6 md:py-6 border-slate-300/70 ${className}`}
    >
      <img
        src={iconSrc}
        alt=""
        className="h-8 w-8 md:h-6 md:w-6 object-contain"
        loading="lazy"
      />
      <p className="text-xs font-semibold text-secondary-foreground text-center md:text-left leading-tight">
        {text}
      </p>
    </div>
  );
}

// Updated InfoPill to match the new image on mobile
function InfoPill({ iconSrc, text }: { iconSrc: string; text: string }) {
  return (
    <div
      className="
      flex items-center gap-4 w-full rounded-[2rem] bg-[#C5D6EB] px-6 py-4 text-sm text-secondary-foreground 
      md:w-auto md:inline-flex md:gap-2 md:rounded-full md:bg-slate-900/5 md:px-4 md:py-2 md:text-xs md:shadow-none md:border-slate-200
    "
    >
      <img
        src={iconSrc}
        alt=""
        className="h-5 w-5 md:h-4 md:w-4 object-contain"
        loading="lazy"
      />
      <span className="font-semibold text-left">{text}</span>
    </div>
  );
}

function PaymentIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="h-5 w-auto object-contain"
      loading="lazy"
    />
  );
}
