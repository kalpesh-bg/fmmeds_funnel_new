import hipaaBadge from "@/assets/hippa-icon.svg";
import legitScriptBadge from "@/assets/legit-script-certified.png";
import usaBadge from "@/assets/usa-icon.png";

const CheckoutFooter = () => {
  return (
    <footer className="w-full mt-auto" role="contentinfo">
      <div className="container mx-auto max-w-7xl px-4">

        <div className="flex flex-col justify-center items-center pt-4 gap-4">

          {/* Divider Line */}
          <div className="w-full h-px bg-slate-300/70 max-w-7xl mx-auto" />

          <div className="text-slate-700 text-xs mb-8">
            <p className="text-justify md:text-center">
              *All medical services, including clinical evaluations, treatment
              planning, and prescribing decisions, are provided exclusively by
              the Professional Entities (White Label MD LLC, WLMD Network), which are
              independently owned and operated. FMmeds provides the technology
              platform and administrative coordination services. FMmeds does not
              provide medical services, does not employ healthcare providers,
              does not participate in clinical decisions, and does not practice
              medicine.
            </p>
            <br />
            <p className="text-justify md:text-center">
              *FMmeds is committed to making its website accessible to all
              users, including individuals with disabilities, in compliance with
              the Americans with Disabilities Act (ADA) and Section 508 of the
              Rehabilitation Act. If you experience difficulty accessing any
              content on this website, please contact us at support@FMmeds.com
              or (888) 996-8639.
            </p>
          </div>
        </div>
            {/* Center Badges */}
            <div className="flex items-center justify-center gap-4 order-2 pb-5">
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
                  <img
                    src={legitScriptBadge}
                    alt="LegitScript Certified"
                    className="h-16 w-auto"
                    loading="lazy"
                  />
              </div>
              </div>
            </div>
      </div>
    </footer>
  );
};

export default CheckoutFooter;
