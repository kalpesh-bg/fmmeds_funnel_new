import PromoTopBar from "@/components/PromoTopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/index-page/Hero";
import PricingSection from "@/components/index-page/PricingSection";
import ReviewsSection from "@/components/index-page/TrustpilotReviews";
import Footer from "@/components/index-page/Footer";
import PressCarousel from "@/components/index-page/PressCarousel";
import BiologySection from "@/components/index-page/BiologySection";
import UnlimitedSupport from "@/components/index-page/UnlimitedSupport";
import FAQSection from "@/components/index-page/FAQSection";
import GridSection from "@/components/index-page/GridSection";
import WeightLossJourney from "@/components/index-page/WeightLossJourney";
import TestimonialsSection from "@/components/index-page/TestimonialsSection";
import StickyCtaButton from "@/components/index-page/StickyCtaButton";
import womanCon from "@/assets/woman-con.webp";
import medication from "@/assets/unlimited-support-2.webp";
import Step1 from "@/assets/step-1-image.webp";
import Step2 from "@/assets/step-2-image-tiktok.webp";
import Step3 from "@/assets/step-3-image.webp";
import fmmeds_logo from "@/assets/gettrim_logo.svg";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#EEF7FF]">
      <PromoTopBar to="/questionnaire/1" />
      <Navbar
        Nav={
          <div className="flex items-center gap-8">
            <a className="flex items-center">
              <img
                src={fmmeds_logo}
                alt="FMmeds Logo"
                className={`object-contain transition-all duration-300 h-6
                }`}
              />
            </a>
            <div className="hidden md:flex items-center gap-6">
              <a
                href="#how-it-works"
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors"
              >
                How it works
              </a>
              <a
                href="#pricing"
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors"
              >
                Pricing
              </a>
            </div>
          </div>
        }
      />
      <main role="main">
        <Hero
          heroTitle={
            <h1
              data-vwo="hero-headline"
              className="text-2xl md:text-[44px] font-medium text-secondary-foreground !leading-[2rem] md:!leading-[3.5rem]"
            >
              Start your GLP-1 plan today. Enjoy
              <span className="text-primary">
                {" "}
                breakthrough weight loss
                {" "}
              </span>
              for a fraction of the cost
            </h1>
          }
        />
        <PressCarousel />
        <PricingSection />
        <BiologySection
          imageSwap={womanCon}
          alt="Close-up of a person's midsection"
        />
        <TestimonialsSection />
        <ReviewsSection />
        <WeightLossJourney
          steps={[
            {
              title: "Check eligibility",
              description: (
                <>
                  Answer health history questions so our licensed healthcare
                  providers can evaluate whether GLP-1 weight management therapy
                  may be appropriate for you. This screening is a medical
                  evaluation, not a product order. If our providers determine
                  that treatment is not appropriate, your membership fee will be
                  refunded in full
                </>
              ),
              imageAlt: "Vials of Tirzepatide and mobile app interface",
              imgSrc: Step1,
            },
            {
              title: "Get Doctor Approval",
              description: (
                <>
                  A licensed healthcare provider affiliated with our
                  Professional Entities reviews your health information and
                  exercises independent clinical judgment to determine whether
                  GLP-1 therapy is appropriate for you. If treatment is
                  appropriate, your provider will prescribe a medication and
                  dosage based on your individual clinical profile. A
                  prescription is not guaranteed
                </>
              ),
              imageAlt: "Doctor reviewing patient data on laptop",
              imgSrc: Step2,
            },
            {
              title: "Receive Your Treatment",
              description: (
                <>
                  If your licensed healthcare provider prescribes medication,
                  your compounded medication is prepared by Manifest Pharmacy, a
                  licensed compounding pharmacy, and shipped to you with
                  temperature-appropriate packaging. This is a compounded
                  medication. It is not FDA-approved.
                </>
              ),
              imageAlt: "Hands holding a branded FMmeds shipping box",
              imgSrc: Step3,
            },
          ]}
        />
        {/* <WeightLossGoalCard /> */}
        <GridSection />
        <UnlimitedSupport
          imageSwap={medication}
          alt="Vials of Semaglutide and Tirzepatide"
        />
        <FAQSection
          faqs={[
            {
              q: "How much does the program cost?",
              a: "The program cost starts with $95.00/mo for Semaglutide and $145.00/mo for Tirzepatide. This cost covers your physician review, full personalized plan, Online Clinician Visit and the cost of the prescription medication shipped right to your door.",
            },
            {
              q: "Does the price of medication ever increase?",
              a: "Short answer: No. Even if your dosage increases in subsequent months. The price of medication and ongoing care will remain the same.",
            },
            {
              q: "What can I expect after I sign up?",
              a: "Once you complete the initial pre-qualification check you will receive credentials to our member portal where you will answer the health intake quiz, then a licensed clinician in your sate will review your information and depending on your health needs, may prescribe a personalized GLP-1 treatment plan.",
            },
            {
              q: "I am already prescribed GLP-1 from another company, can I start at a higher dosage?",
              a: "If you have a previous prescription at another weight-loss company, a clinician may determine that it is appropriate to start your dosage at the level equivalent to your previous prescription, provided that it has been no more than two weeks since your last injection.",
            },
            {
              q: "Do you require insurance?",
              a: "We do not require insurance, we accept cash only. We take all major credit cards, including Visa and American Express.",
            },
                        {
              q: "Right to Withdraw & Refunds",
              a: "If you don’t qualify for a prescription, we’ll issue a full refund immediately. While you have a 14-day right to withdraw from your purchase, please note that for health and safety reasons, prescription medications cannot be returned once they’ve been shipped. Rest assured, if a refund is approved, your funds will be back in your account within 7-10 business days.",
            },
          ]}
        />
        <StickyCtaButton
          label="Take the Quiz"
          infoText="Semaglutide & Tirzepatide in-stock"
          to="/questionnaire/1"
        />
      </main>
      <Footer
        disc={
          <>
            <p className="text-justify">
              *All medical services, including clinical evaluations, treatment
              planning, and prescribing decisions, are provided exclusively by
              the Professional Entities (White Label MD LLC, WLMD Network), which are
              independently owned and operated. FMmeds provides the technology
              platform and administrative coordination services. FMmeds does not
              provide medical services, does not employ healthcare providers,
              does not participate in clinical decisions, and does not practice
              medicine.
            </p>
            <p className="text-justify">
              *FMmeds is committed to making its website accessible to all
              users, including individuals with disabilities, in compliance with
              the Americans with Disabilities Act (ADA) and Section 508 of the
              Rehabilitation Act. If you experience difficulty accessing any
              content on this website, please contact us at support@FMmeds.com
              or (888) 996-8639.
            </p>
            <p className="text-justify">
              *All claims and benefits on this website refer to self-reported
              data from GLP-1 customers on a treatment plan that includes
              compounded GLP-1 medications and consultations with medical
              professionals. Customers reported their weight on their initial
              medical intake questionnaire every 3–4 weeks thereafter. Results
              from compounded medications found on the FMmeds platform may vary
              and be affected by an individual&apos;s adherence to the program
              and their clinician&apos;s recommendations. Compounded GLP-1s are
              produced in FDA-registered facilities. Although these facilities
              are highly regulated, the medications are not FDA-approved or
              evaluated for safety, efficacy, or quality. The decision to use
              compounded drugs is guided by the licensed provider&apos;s medical
              judgment, which is informed by a telehealth consultation and
              medical history.
            </p>
            <p className="text-justify">
              We encourage all prospective users of compounded medications to
              speak with their provider about the specific risks and benefits
              that may come with the use of compounded medication. FMmeds does
              not produce compounded medications, and individuals may receive
              medication that looks different than what is portrayed on the
              website.
            </p>
            <p className="text-justify">
              *Results vary based on starting weight and program adherence.
              Inches lost from hips, waist, chest, thighs and arms in the first
              month. Patients exercised daily and ate a reduced-calorie diet.
              Their fat loss is not typical. Results may vary. Medication
              prescriptions are at the discretion of medical providers and may
              not be suitable for everyone. FMmeds patients typically result in
              1–2 lbs per week weight loss after 4 weeks, following a healthy
              diet and exercise changes. Consult a healthcare professional
              before using medication or starting any weight loss program.
            </p>
            <p className="text-justify">
              All approved orders are processed within 24 hours. Total estimated
              delivery time is 1-5 business days from prescription
              approval.{" "}
            </p>
          </>
        }
      />
    </div>
  );
};

export default Index;
