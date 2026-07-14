import PromoTopBar from "@/components/PromoTopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/index-page/Hero";
import Footer from "@/components/index-page/Footer";
import PressCarousel from "@/components/index-page/PressCarousel";
import BiologySection from "@/components/index-page/BiologySection";
import UnlimitedSupport from "@/components/index-page/UnlimitedSupport";
import WeightLossGoalCard from "@/components/index-page/WeightLossGoalCard";
import FAQSection from "@/components/index-page/FAQSection";
import GridSection from "@/components/index-page/GridSection";
import WeightLossJourney from "@/components/index-page/WeightLossJourney";
import TestimonialsSection from "@/components/index-page/TestimonialsSection";
import StickyCtaButton from "@/components/index-page/StickyCtaButton";
import womanCon from "@/assets/woman-con.webp";
import doctorImage2 from "@/assets/unlimited-support-2-tiktok.webp";
import Step1 from "@/assets/step-1-image-tiktok.webp";
import Step2 from "@/assets/step-2-image-tiktok.webp";
import Step3 from "@/assets/step-3-image-tiktok.webp";
import fmmeds_logo from "@/assets/gettrim_logo.svg";

const IndexTikTok = () => {
  return (
    <div className="min-h-screen bg-[#EEF7FF]">
      <PromoTopBar to="/questionnaire/1" />
      <Navbar 
            Nav = {
                  <div className="flex items-center gap-8">
            <a href="/get-started" className="flex items-center">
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
              Start your wellness plan today. Enjoy{" "}
              <span className="text-primary">breakthrough weight loss</span> for
              a fraction of the cost.
            </h1>
          }
        />
        <PressCarousel />
        <BiologySection
          imageSwap={womanCon}
          alt="Woman in tank top holding bottle"
        />
        <TestimonialsSection />
        <WeightLossJourney
          steps={[
            {
              title: "Check eligibility",
              description: (
                <>
                  <strong>Find out if medication is right for you. </strong>Take
                  a quick online prequalification to see if you're a good fit
                  for treatment. If you don't qualify for a prescription, we'll
                  refund your payment - simple and hassle-free.
                </>
              ),
              imageAlt: "Vials of Tirzepatide and mobile app interface",
              imgSrc: Step1,
            },
            {
              title: "Get Doctor Approval",
              description: (
                <>
                  <strong>
                    Your information is reviewed by licensed medical
                    professionals.{" "}
                  </strong>
                  Our licensed medical providers carefully review your results
                  and, if appropriate, create a customized treatment plan
                  aligned with your health needs and goals.
                </>
              ),
              imageAlt: "Doctor reviewing patient data on laptop",
              imgSrc: Step2,
            },
            {
              title: "Receive Your Treatment",
              description: (
                <>
                  <strong>
                    Your medication is delivered discreetly and conveniently to
                    your home.{" "}
                  </strong>
                  After approval, you’ll receive your treatment with clear
                  guidance and continued support throughout your journey.
                </>
              ),
              imageAlt: "Hands holding a branded FMmeds shipping box",
              imgSrc: Step3,
            },
          ]}
        />
        <WeightLossGoalCard />
        <GridSection />
        <UnlimitedSupport
          imageSwap={doctorImage2}
          alt="Doctor holding a medical clipboard"
        />
        {/* FAQ: "medication" instead of "GLP-1"*/}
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
              a: "Once you complete the initial pre-qualification check you will receive credentials to our member portal where you will answer the health intake quiz, then a licensed clinician in your sate will review your information and depending on your health needs, may prescribe a personalized medication treatment plan.",
            },
            {
              q: "I am already prescribed medication from another company, can I start at a higher dosage?",
              a: "If you have a previous prescription at another weight-loss company, a clinician may determine that it is appropriate to start your dosage at the level equivalent to your previous prescription, provided that it has been no more than two weeks since your last injection.",
            },
            {
              q: "Do you require insurance?",
              a: "We do not require insurance, we accept cash only. We take all major credit cards, including Visa and American Express.",
            },
          ]}
        />
        <StickyCtaButton
          label="Take the Quiz"
          infoText="Semaglutide & Tirzepatide in-stock"
          to="/questionnaire/1"
        />
      </main>
      {/* Footer: "medication" instead of "GLP-1"*/}
      <Footer
        disc={
          <>
                      <p>
              *All medical services, including clinical evaluations, treatment planning, 
              and prescribing decisions, are provided exclusively by the Professional 
              Entities (White Label MD LLC, WLMD Network), which are independently owned and operated. FMmeds 
              provides the technology platform and administrative coordination services. 
              FMmeds does not provide medical services, does not employ healthcare providers, 
              does not participate in clinical decisions, and does not practice medicine.
            </p>
            <p>
              *FMmeds is committed to making its website accessible to all users, including 
              individuals with disabilities, in compliance with the Americans with Disabilities 
              Act (ADA) and Section 508 of the Rehabilitation Act. If you experience difficulty 
              accessing any content on this website, please contact us at support@FMmeds.com 
              or (888) 996-8639.
            </p>
            <p>
              *All claims and benefits on this website refer to self-reported
              data from patients on a treatment plan that includes medications
              and consultations with medical professionals. Customers reported
              their weight on their initial medical intake questionnaire every
              3–4 weeks thereafter. Results from medications found on the FMmeds
              platform may vary and be affected by an individual's adherence to
              the program and their clinician's recommendations. Medications are
              produced in FDA-registered facilities. Although these facilities
              are highly regulated, the medications are not FDA-approved or
              evaluated for safety, efficacy, or quality. The decision to use
              medication is guided by the licensed provider's medical judgment,
              which is informed by a telehealth consultation and medical
              history.
            </p>
            <p>
              We encourage all prospective users of medications to speak with
              their provider about the specific risks and benefits that may come
              with the use of medication. FMmeds does not produce medications,
              and individuals may receive medication that looks different than
              what is portrayed on the website.
            </p>
            <p>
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
          </>
        }
      />
    </div>
  );
};

export default IndexTikTok;
