import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

// Assets
import { useQuestionnaire } from "@/context/QuestionnaireContext";
import { LoaderAnimation } from "./questions/LoaderAnimation";

// Questions 
import { Chart } from "./questions/Chart";
import { Congrats } from "./questions/Congrats";
import { CurrentMedication } from "./questions/CurrentMedication";
import { DateOfBirth } from "./questions/DateOfBirth";
import { Difficulties } from "./questions/Difficulties";
import { GoalMeaning } from "./questions/GoalMeaning";
import { GoalsAndLegal } from "./questions/GoalsAndLegal";
import { ProductSelection } from "./questions/ProductSelection";
import { ProductSummary } from "./questions/ProductSummary";
import { Testimonials } from "./questions/Testimonials";
import { TriedLosingWeightBefore } from "./questions/TriedLosingWeightBefore";
import { WeightHistory } from "./questions/WeightHistory";

import { Details } from "./questions/Details";
import { GoalWeight } from "./questions/GoalWeight";
import { HeightAndWeight } from "./questions/HeightAndWeight";
import { PlanConfirmation } from "./questions/PlanConfirmation";
import { TimelineSelection } from "./questions/TimelineSelection";

const Questionnaire = () => {

  const navigate = useNavigate();
  const { setStep } = useQuestionnaire();
  const location = useLocation();
  const { search } = location;

  const { step } = useParams();

  useEffect(() => {
    // check if questinnare redirect required based on query param, if so redirect to the appropriate questionnaire
    const params = new URLSearchParams(window.location.search);
    if (params.get("qnr") == 'b') {
      navigate("/questionnaireB/1" + search, { replace: true });
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);


  const renderStep = () => {
    switch (step) {
      case "1":
      case undefined:
        // Step 1 - Goals & Legal Agreement
        return <GoalsAndLegal />;

      case "2":
        // Step 2 - Testimonials
        return <Testimonials onNext={() => setStep(3)} />;

      case "3":
        // Step 3 - Have you tried losing weight before?
        return <TriedLosingWeightBefore onNext={() => setStep(4)} />;

      case "4":
        // Step 4 - Height and Weight
        return <HeightAndWeight onNext={() => setStep(5)} />;

      case "5":
        // Step 5 - Goal Weight
        return <GoalWeight onNext={() => setStep(6)} />;

      case "6":
        // Step 6 - Timeline Selection
        return <TimelineSelection onNext={() => setStep(7)} />;

      case "7":
        // Step 7 - Chart Only (No Side Effects Question)
        return <Chart onNext={() => setStep(8)} />;

      case "8":
        // Step 8 - Plan Confirmation
        return <PlanConfirmation onNext={() => setStep(9)} />;

      case "9":
        // Step 9 - Weight Loss Difficulties
        return <Difficulties onNext={() => setStep(10)} />;

      case "10":
        // Step 10 - Weight Change History
        return <WeightHistory onNext={() => setStep(11)} />;

      case "11":
        // Step 11 - Details
        return <Details onNext={() => setStep(12)} />;

      case "12":
        // Step 12 - Date of Birth
        return <DateOfBirth onNext={() => setStep(13)} />;

      case "13":
        // Step 13 - Goal Meaning / Motivation
        return <GoalMeaning onNext={() => setStep(14)} />;

      case "14":
        // Step 14 - GLP-1 Medication Check & Dosage
        return <CurrentMedication onNext={() => setStep(15)} />;

      case "15":
        // Step 15 - Final Product Selection
        return <ProductSelection onNext={() => setStep(17)} onBack={() => setStep(14)} />;

      // case "16":
      //   // Product Summary
      //   return <ProductSummary onNext={() => setStep(17)} onBack={() => setStep(15)} />;

      case "17":
        // Step 17 - Loading Screen
        return <LoaderAnimation onComplete={() => setStep(18)} />;

      case "18":
        // Step 18 - Congrats Screen
        return <Congrats onNext={() => navigate("/Plans" + search)} />;

      default:
        // Default to Step 1 if step is unknown
        return <GoalsAndLegal />;
    }
  };

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={step || "1"}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Questionnaire;
