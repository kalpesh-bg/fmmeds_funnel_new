import { Link } from "react-router-dom";

import trustpilotLogo from "@/assets/trust-pilot-icon.svg";
import hipaaBadge from "@/assets/hippa-icon.svg";
import legitScriptBadge from "@/assets/legit-script-certified.png";
import usaBadge from "@/assets/usa-icon.png";

const QuestionsFooter = () => {
  return (
    <footer className="w-full bg-[#EBF3FF] mt-auto" role="contentinfo">
      <div className="container mx-auto max-w-7xl px-4">
        {/* MOBILE LAYOUT*/}

        <div className="flex flex-col md:hidden justify-center items-center py-4 gap-4">
          <a
            href="https://www.trustpilot.com/review/fm-meds.com"
            target="_blank"
          >
            <div className="w-auto flex-shrink-0">
              <img
                src={trustpilotLogo}
                alt="Trustpilot Reviews"
                className="h-6 w-auto object-contain"
              />
            </div>
          </a>
          {/* Divider Line */}
          <div className="w-full h-px bg-slate-300/70 max-w-7xl mx-auto" />

          <div className="text-slate-700 text-xs mb-8">
            <p className="text-justify">
              *All medical services, including clinical evaluations, treatment
              planning, and prescribing decisions, are provided exclusively by
              the Professional Entities (White Label MD LLC, WLMD Network),
              which are independently owned and operated. FMmeds provides the
              technology platform and administrative coordination services.
              FMmeds does not provide medical services, does not employ
              healthcare providers, does not participate in clinical decisions,
              and does not practice medicine.
            </p>
            <br />
            <p className="text-justify">
              *FMmeds is committed to making its website accessible to all
              users, including individuals with disabilities, in compliance with
              the Americans with Disabilities Act (ADA) and Section 508 of the
              Rehabilitation Act. If you experience difficulty accessing any
              content on this website, please contact us at support@FMmeds.com
              or (888) 996-8639.
            </p>
          </div>
        </div>

        {/* DESKTOP LAYOUT*/}
        <div className="hidden md:block pt-6 pb-8">
          {/* Top Section: Trustpilot Image */}
          <div className="flex justify-center mb-6">
            <a
              href="https://www.trustpilot.com/review/fm-meds.com"
              target="_blank"
            >
              <img
                src={trustpilotLogo}
                alt="Trustpilot Reviews"
                className="h-auto w-auto max-h-9 object-contain"
              />
            </a>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-slate-300/70 mb-4 max-w-7xl mx-auto" />

          <div className="text-slate-700 text-xs mb-8">
            <p className="text-justify">
              *All medical services, including clinical evaluations, treatment
              planning, and prescribing decisions, are provided exclusively by
              the Professional Entities (White Label MD LLC, WLMD Network),
              which are independently owned and operated. FMmeds provides the
              technology platform and administrative coordination services.
              FMmeds does not provide medical services, does not employ
              healthcare providers, does not participate in clinical decisions,
              and does not practice medicine.
            </p>
            <br />
            <p className="text-justify">
              *FMmeds is committed to making its website accessible to all
              users, including individuals with disabilities, in compliance with
              the Americans with Disabilities Act (ADA) and Section 508 of the
              Rehabilitation Act. If you experience difficulty accessing any
              content on this website, please contact us at support@FMmeds.com
              or (888) 996-8639.
            </p>
          </div>

          {/* Bottom Section: Links & Badges */}
          <div className="flex flex-row justify-between items-center gap-4 max-w-7xl mx-auto text-slate-700 text-xs">
            {/* Left Links */}
            <div className="flex gap-8 order-1">
              <Link
                to="/privacypolicy"
                className="hover:text-primary transition-colors"
                target="_blank"
              >
                Privacy Policy
              </Link>
              <Link
                to="/termsofservice"
                className="hover:text-primary transition-colors"
                target="_blank"
              >
                Terms & Conditions
              </Link>
              <Link
                to="/telehealthconsent"
                className="hover:text-primary transition-colors"
                target="_blank"
              >
                Telehealth Consent
              </Link>
            </div>

            {/* Center Badges */}
            <div className="flex items-center gap-4 order-2">
              <div className="h-8">
                <img
                  src={hipaaBadge}
                  alt="HIPAA Compliant"
                  className="h-full object-contain"
                />
              </div>

              <div className="h-12">
                <img
                  src={usaBadge}
                  alt="U.S. Based"
                  className="h-full object-contain"
                />
              </div>

              <div className="h-16">
                <div>
                <a
                  href="https://www.legitscript.com/websites/?checker_keywords=fm-meds.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-opacity hover:opacity-80"
                >
                  <img
                    src={legitScriptBadge}
                    alt="LegitScript Certified"
                    className="h-16 w-auto"
                    loading="lazy"
                  />
                </a>
              </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default QuestionsFooter;
