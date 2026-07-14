import { createContext, ReactNode, useContext, useState, useEffect, Dispatch, SetStateAction } from 'react';
import axios from 'axios';
import { useProduct } from './ProductContext';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useLocalStorageState } from './UseLocalStorageProvider';

export type QuestionnaireStepProps = {
  onNext: () => void;
};

export type QuestionnaireStepPropsWithBack = {
  onBack: () => void;
} & QuestionnaireStepProps;

export interface PricingPhaseItem {
  price: string; // Usually a Stripe Price ID
  quantity: number;
}

export interface PricingPhase {
  items: PricingPhaseItem[];
}

export interface PricingPlan {
  price: string;
  priceMonth: string;
  amountSaved: string;
  amountSavedDescription: string;
  percentageSaved: string;
  percentageSavedDescription: string;
  planDuration: string;
  badge: string;
  shippingInterval: string;
  billingInterval: string;
  totalSavings: string;
  monthPeriod: number;
  phases: PricingPhase[];
}

interface QuestionnaireContextType {
  agreedToTerms: boolean;
  setAgreedToTerms: (value: boolean) => void;
  selectedGoals: string[];
  setSelectedGoals: Dispatch<SetStateAction<string[]>>;
  state: string;
  setState: (value: string) => void;
  firstName: string;
  setFirstName: (value: string) => void;
  lastName: string;
  setLastName: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  dobMonth: string;
  setDobMonth: (value: string) => void;
  dobDay: string;
  setDobDay: (value: string) => void;
  dobYear: string;
  setDobYear: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  emailConsent: boolean;
  setEmailConsent: (value: boolean) => void;
  phone: string;
  setPhone: (value: string) => void;
  smsConsent: string;
  setSmsConsent: (value: string) => void;
  smsTermsConsent: boolean;
  setSmsTermsConsent: (value: boolean) => void;
  heightFeet: string;
  setHeightFeet: (value: string) => void;
  heightInches: string;
  setHeightInches: (value: string) => void;
  weight: string;
  setWeight: (value: string) => void;
  goalWeight: string;
  setGoalWeight: (value: string) => void;
  goalWeightError: string;
  setGoalWeightError: (value: string) => void;
  currentlyTakesMedication: string;
  setCurrentlyTakesMedication: (value: string) => void;
  selectedMedicationType: string;
  setSelectedMedicationType: (value: string) => void;
  selectedDosage: string;
  setSelectedDosage: (value: string) => void;

  cardNumber: string;
  setCardNumber: (value: string) => void;
  expiry: string;
  setExpiry: (value: string) => void;
  cvc: string;
  setCvc: (value: string) => void;
  addressLine1: string;
  setAddressLine1: (value: string) => void;
  addressLine2: string;
  setAddressLine2: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  zipCode: string;
  setZipCode: (value: string) => void;
  differentBilling: boolean;
  setDifferentBilling: (value: boolean) => void;
  billingAddressLine1: string;
  setBillingAddressLine1: (value: string) => void;
  billingAddressLine2: string;
  setBillingAddressLine2: (value: string) => void;
  billingCity: string;
  setBillingCity: (value: string) => void;
  billingState: string;
  setBillingState: (value: string) => void;
  billingZipCode: string;
  setBillingZipCode: (value: string) => void;
  cardHolderName: string;
  setCardHolderName: (value: string) => void;
  orderId: string;
  setOrderId: (value: string) => void;
  selectedPlan: PricingPlan;
  setSelectedPlan: (value: PricingPlan) => void;
  step: string;
  setStep: (step: number) => void;
  selectedTimeline: string;
  setSelectedTimeline: (value: string) => void;
  halfMonths: number;
  setHalfMonths: (value: number) => void;
  goalDateString: string;
  setGoalDateString: (value: string) => void;
}

const QuestionnaireContext = createContext<
  QuestionnaireContextType | undefined
>(undefined);

export const QuestionnaireProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const {
    productDescription,
    selectedFinalMedication,
    setSelectedFinalMedication,
    selectedPlanType,
    getProductByPlan,
    setAppliedCoupon,
    getCurrentPlan
  } =
    useProduct();

  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // Step 2 state
  const [state, setState] = useLocalStorageState("state", "");
  const [firstName, setFirstName] = useLocalStorageState("firstName", "");
  const [lastName, setLastName] = useLocalStorageState("lastName", "");
  const [gender, setGender] = useLocalStorageState("gender", "");
  const [dobMonth, setDobMonth] = useLocalStorageState("dobMonth", "");
  const [dobDay, setDobDay] = useLocalStorageState("dobDay", "");
  const [dobYear, setDobYear] = useLocalStorageState("dobYear", "");
  const [email, setEmail] = useLocalStorageState("email", "");
  const [emailConsent, setEmailConsent] = useState(false);
  const [phone, setPhone] = useLocalStorageState("phone", "");
  const [smsConsent, setSmsConsent] = useState("");
  const [smsTermsConsent, setSmsTermsConsent] = useState(false);

  // Step 3 state
  const [heightFeet, setHeightFeet] = useLocalStorageState("heightFeet", "");
  const [heightInches, setHeightInches] = useLocalStorageState("heightInches", "");
  const [weight, setWeight] = useLocalStorageState("weight", "");

  // Step 4 state
  const [goalWeight, setGoalWeight] = useLocalStorageState("goalWeight", "");
  const [goalWeightError, setGoalWeightError] = useState("");

  // Step 5 state
  const [currentlyTakesMedication, setCurrentlyTakesMedication] = useState("");

  // Step 6 state - First medication selection
  const [selectedMedicationType, setSelectedMedicationType] = useState("");

  // Step 7 state
  const [selectedDosage, setSelectedDosage] = useState("");

  // Step 8 state - Final medication selection for payment

  // Payment state
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [addressLine1, setAddressLine1] = useLocalStorageState("addressLine1", "");
  const [addressLine2, setAddressLine2] = useLocalStorageState("addressLine2", "");
  const [city, setCity] = useLocalStorageState("city", "");
  const [zipCode, setZipCode] = useLocalStorageState("zipCode", "");
  const [differentBilling, setDifferentBilling] = useState(false);
  const [billingAddressLine1, setBillingAddressLine1] = useState("");
  const [billingAddressLine2, setBillingAddressLine2] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingState, setBillingState] = useState("");
  const [billingZipCode, setBillingZipCode] = useState("");
  const [cardHolderName, setCardHolderName] = useState("");
  const [orderId, setOrderId] = useState("");

  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(
    productDescription[selectedFinalMedication].plans[selectedPlanType],
  );

  const [selectedTimeline, setSelectedTimeline] = useState("");
  const [halfMonths, setHalfMonths] = useState(0);
  const [goalDateString, setGoalDateString] = useState("");

  // Ensure we only attempt auto-apply once per mount
  const [autoCouponChecked, setAutoCouponChecked] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { search } = location;

  // Auto-apply coupon from ?coupon= query param (no user interaction)
  useEffect(() => {
    if (autoCouponChecked) return;

    const params = new URLSearchParams(location.search);
    const couponFromUrl = params.get("coupon");

    if (!couponFromUrl) return;

    const applyCouponFromQuery = async () => {
      try {
        const product = getCurrentPlan();
        if (!product) {
          console.warn("Auto-coupon: product not found for current plan/medication");
          return;
        }

        const response = await axios.post(
          "https://panel.whitelabelmd.com/wlmd_fmmeds/api/check_coupons",
          {
            amount: parseFloat(product.price),
            campaign_id: null,
            promo_codes: couponFromUrl.trim(),
          },
        );

        if (response.data.status === 1) {
          setAppliedCoupon(response.data);
        } else {
          console.warn("Auto-coupon invalid or rejected:", response.data);
        }
      } catch (error) {
        console.error("Error auto-applying coupon from query param:", error);
      } finally {
        setAutoCouponChecked(true);
      }
    };

    applyCouponFromQuery();
  }, [autoCouponChecked, location.search, getProductByPlan, selectedPlanType, selectedFinalMedication, setAppliedCoupon]);

  useEffect(() => {
    // 1. Determine the number of months based on selection
    let monthsToAdd = 3; // Default
    if (selectedTimeline === "in 6 months") monthsToAdd = 6;
    else if (selectedTimeline === "in 12 months") monthsToAdd = 12;

    // 2. Set the half-months state
    setHalfMonths(monthsToAdd / 2);

    // 3. Calculate the Goal Date
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();

    // Logic to handle edge cases (e.g., Jan 31st + 1 month should be Feb 28/29)
    // We get the last day of the target month first.
    const endOfTargetMonth = new Date(
      currentYear,
      currentMonth + monthsToAdd + 1,
      0,
    );

    // We clamp the day: use today's date, unless the target month is shorter,
    // in which case use the last day of that month.
    const targetDay = Math.min(currentDay, endOfTargetMonth.getDate());

    const finalGoalDate = new Date(
      currentYear,
      currentMonth + monthsToAdd,
      targetDay,
    );

    // 4. Format and set the string state
    const dateString = finalGoalDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: monthsToAdd === 12 ? "numeric" : undefined,
    });
    setGoalDateString(dateString);
  }, [selectedTimeline]);

  const { step } = useParams();

  const setStep = (step: number) => {
    navigate(`${location.pathname.split("/").slice(0, 2).join("/")}/${step}` + search);
  };

  const value = {
    agreedToTerms,
    setAgreedToTerms,
    selectedGoals,
    setSelectedGoals,
    state,
    setState,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    gender,
    setGender,
    dobMonth,
    setDobMonth,
    dobDay,
    setDobDay,
    dobYear,
    setDobYear,
    email,
    setEmail,
    emailConsent,
    setEmailConsent,
    phone,
    setPhone,
    smsConsent,
    setSmsConsent,
    smsTermsConsent,
    setSmsTermsConsent,
    heightFeet,
    setHeightFeet,
    heightInches,
    setHeightInches,
    weight,
    setWeight,
    goalWeight,
    setGoalWeight,
    goalWeightError,
    setGoalWeightError,
    currentlyTakesMedication,
    setCurrentlyTakesMedication,
    selectedMedicationType,
    setSelectedMedicationType,
    selectedDosage,
    setSelectedDosage,

    cardNumber,
    setCardNumber,
    expiry,
    setExpiry,
    cvc,
    setCvc,
    addressLine1,
    setAddressLine1,
    addressLine2,
    setAddressLine2,
    city,
    setCity,
    zipCode,
    setZipCode,
    differentBilling,
    setDifferentBilling,
    billingAddressLine1,
    setBillingAddressLine1,
    billingAddressLine2,
    setBillingAddressLine2,
    billingCity,
    setBillingCity,
    billingState,
    setBillingState,
    billingZipCode,
    setBillingZipCode,
    cardHolderName,
    setCardHolderName,
    orderId,
    setOrderId,
    selectedPlan,
    setSelectedPlan,
    step,
    setStep,
    selectedTimeline,
    setSelectedTimeline,
    halfMonths,
    setHalfMonths,
    goalDateString,
    setGoalDateString,
  };

  return (
    <QuestionnaireContext.Provider value={value}>
      {children}
    </QuestionnaireContext.Provider>
  );
};

export const useQuestionnaire = () => {
  const context = useContext(QuestionnaireContext);
  if (context === undefined) {
    throw new Error(
      "useQuestionnaire must be used within a QuestionnaireProvider",
    );
  }
  return context;
};
