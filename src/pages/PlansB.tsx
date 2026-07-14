import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import CheckOutHeader from "@/components/CheckOutHeader";
import LowStockBanner from "@/components/LowStockBanner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CreditCard,
  Sparkles,
  TrendingDown,
  Check,
  X,
  Badge,
  GiftIcon,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import fmmedsLogo from "@/assets/gettrim-logo.png";

import tirzepatideImage from "../assets/trizepatide-fmmeds-bottle-noShadow.png";
import semaglutideImage from "../assets/semaglutide-fmmeds-bottle-noShadow.png";
import fedExIcon from "../assets/fedex_icon.svg";
import giftIcon from "../assets/gift_icon.png";
import priceTagIcon from "../assets/coupon-icon.svg";
import includesIcon1 from "../assets/includes_icon_1.png";
import includesIcon2 from "../assets/includes_icon_2.png";
import includesIcon3 from "../assets/includes_icon_3.png";
import includesIcon4 from "../assets/includes_icon_4.png";
import secureIcon from "../assets/secure-icon.png";
import dollarIcon from "../assets/icon/dollar-icon.svg";
import secureCreditCard from "../assets/secure-credit-card.png";
import shippingIcon from "../assets/icon/shipping-icon.svg";
import chatIcon from "../assets/icon/chat-icon.svg";
import clinicIcon from "../assets/icon/clinic-icon.svg";
import productThumb from "../assets/product.png";
import { useQuestionnaire } from "@/context/QuestionnaireContext";
import { useProduct } from "@/context/ProductContext";
import PromoTopBar from "@/components/PromoTopBar";
import CheckoutFooter from "./questions/checkout-footer";
import { useProductServerApi } from "@/context/ProductServerApiContext";
import { get } from "react-hook-form";

declare let gtag: Function;

const PlansB = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { search } = useLocation();

  const { toast } = useToast();

  const api = useProductServerApi();

  const {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phone,
    setPhone,
    email,
    setEmail,
    state,
    setState,
    selectedMedicationType,
    selectedDosage,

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
    setOrderId,
    selectedPlan,
    setSelectedPlan,

    ...questionnaire
  } = useQuestionnaire();

  const {
    semaglutideProducts,
    tirzepatideProducts,
    loadingProducts,
    fetchSemaglutideProducts,
    fetchTirzepatideProducts,
    getProductByPlan,
    getTotalSavings,
    getPricePerDay,
    appliedCoupon,
    setAppliedCoupon,
    selectedPlanType,
    setSelectedPlanType,
    selectedFinalMedication,
    setSelectedFinalMedication,
    productDescription,
    setCurrentPlan,
    currentPlan,
    calculateFinalPrice,
    changeCurrentPlan,
    setChangeCurrentPlan,
    getCurrentPlan
  } = useProduct();

  const [showCoupon, setShowCoupon] = useState(!!appliedCoupon);

  // const [selectedPlan, setSelectedPlan] = useState("6-month");
  const [showSavingsModal, setShowSavingsModal] = useState(false);
  const [medicationProducts, setMedicationProducts] = useState(null);
  const [modalSelectedPlan, setModalSelectedPlan] = useState<string | null>(
    null,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [statesList, setStatesList] = useState<
    Array<{ name: string; state_code: string }>
  >([]);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [memberPrice, setMemberPrice] = useState<string | null>(null);
  const [checkingMemberPrice, setCheckingMemberPrice] = useState(false);
  const [couponCode, setCouponCode] = useState(appliedCoupon?.data?.code || "");
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false);
  const [productData, setProductData] = useState(
    productDescription[selectedFinalMedication],
  );

  const [checkingRefillOptions, setCheckingRefillOptions] = useState(false);

  // Refs for Google Maps Autocomplete
  const shippingAddressRef = useRef<HTMLInputElement>(null);
  const billingAddressRef = useRef<HTMLInputElement>(null);

  // Store autocomplete instances to prevent duplicates
  const shippingAutocompleteRef = useRef<any>(null);
  const billingAutocompleteRef = useRef<any>(null);

  // Helper function to convert full state name to state code
  const getStateCode = (stateName: string): string => {
    if (!stateName) return "";

    // If it's already a 2-letter code, return it as is
    if (stateName.length === 2) return stateName.toUpperCase();

    const stateMap: { [key: string]: string } = {
      Alabama: "AL",
      Alaska: "AK",
      Arizona: "AZ",
      Arkansas: "AR",
      California: "CA",
      Colorado: "CO",
      Connecticut: "CT",
      Delaware: "DE",
      Florida: "FL",
      Georgia: "GA",
      Hawaii: "HI",
      Idaho: "ID",
      Illinois: "IL",
      Indiana: "IN",
      Iowa: "IA",
      Kansas: "KS",
      Kentucky: "KY",
      Louisiana: "LA",
      Maine: "ME",
      Maryland: "MD",
      Massachusetts: "MA",
      Michigan: "MI",
      Minnesota: "MN",
      Mississippi: "MS",
      Missouri: "MO",
      Montana: "MT",
      Nebraska: "NE",
      Nevada: "NV",
      "New Hampshire": "NH",
      "New Jersey": "NJ",
      "New Mexico": "NM",
      "New York": "NY",
      "North Carolina": "NC",
      "North Dakota": "ND",
      Ohio: "OH",
      Oklahoma: "OK",
      Oregon: "OR",
      Pennsylvania: "PA",
      "Rhode Island": "RI",
      "South Carolina": "SC",
      "South Dakota": "SD",
      Tennessee: "TN",
      Texas: "TX",
      Utah: "UT",
      Vermont: "VT",
      Virginia: "VA",
      Washington: "WA",
      "West Virginia": "WV",
      Wisconsin: "WI",
      Wyoming: "WY",
    };

    return stateMap[stateName] || stateName;
  };

  // Auto-apply coupon from query param
  useEffect(() => {
    if (appliedCoupon) {
      setShowCoupon(true);
      setCouponCode(appliedCoupon.data.code);
    }
  }, [appliedCoupon]);

  // Populate form fields from questionnaire data
  useEffect(() => {
    // State will be set in another useEffect after statesList loads

    if (!selectedFinalMedication) {
      navigate("/questionnaire" + search);
    } else {
      setMedicationProducts(
        selectedFinalMedication === "tirzepatide"
          ? tirzepatideProducts
          : semaglutideProducts,
      );
      setProductData(productDescription[selectedFinalMedication]);
    }

    // Fetch medication products based on type
    if (selectedFinalMedication === "tirzepatide") {
      fetchTirzepatideProducts();
    } else if (selectedFinalMedication === "semaglutide") {
      fetchSemaglutideProducts();
    }
  }, [selectedFinalMedication]);

  useEffect(() => {
    // Validate the email immediately
    if (validateEmail(email)) {
      setIsEmailValid(true);
    }
  }, [email]);

  // Scroll to top when component mounts and fetch states
  useEffect(() => {
    window.scrollTo(0, 0);
    fetchStates();

    if (window.location.host == "localhost:8080") {
      (window as any).nav = navigate;
    }

    // check if refillCustomerId query param exists
    const params = new URLSearchParams(window.location.search);
    const refillPaymentIntentId = params.get("refillPaymentIntentId");
    if (refillPaymentIntentId) {

      // display loader
      setCheckingRefillOptions(true);

      // use the API context to fetch refill options and pre-populate form fields
      api.getRefillOptions(refillPaymentIntentId).then((data) => {

        setFirstName(data.firstName);
        setLastName(data.lastName);
        setEmail(data.email);
        setPhone(data.phone);
        setAddressLine1(data.shipping?.line1 || "");
        setAddressLine2(data.shipping?.line2 || "");
        setCity(data.shipping?.city || "");
        setState(data.shipping?.state || "");
        setZipCode(data.shipping?.postal_code || "");
        if (data.billing) {
          setDifferentBilling(true);
          setBillingAddressLine1(data.billing?.line1 || "");
          setBillingAddressLine2(data.billing?.line2 || "");
          setBillingCity(data.billing?.city || "");
          setBillingState(data.billing?.state || "");
          setBillingZipCode(data.billing?.postal_code || "");
        }

        // search plan in productDescription['semaglutide'] by data.currentPlan._id and set current plan if found
        if (productDescription.semaglutide) {
          const plan: any = [...Object.values(productDescription.semaglutide.plans), ...Object.values(productDescription.tirzepatide.plans)].find((p: any) => p.planId === data.currentPlan._id);
          if (plan) {
            setCurrentPlan({ ...data.currentPlan, ...plan });
          }
        }

        localStorage.setItem("token", data.token);

      }).catch()
        .finally(() => {
          setCheckingRefillOptions(false);
        });
    }
  }, []);

  // Convert full state name to state code when statesList is loaded
  useEffect(() => {
    if (state && !state) {
      const stateCode = getStateCode(state);
      if (stateCode) {
        console.log("Converting state:", state, "to:", stateCode);
        setState(stateCode);
      }
    }
  }, [state]);

  // Check member price when email is pre-populated and valid
  useEffect(() => {
    if (
      email &&
      email.trim() &&
      validateEmail(email) &&
      selectedProductId &&
      selectedPlanType === "monthly"
    ) {
      // Small delay to ensure product is fully selected
      const timer = setTimeout(() => {
        checkMemberPrice(email);
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProductId, selectedPlanType]);

  // Auto-select product when medicationProducts are loaded
  useEffect(() => {
    // if (medicationProducts?.length > 0 && !selectedProductId) {
    const product = getCurrentPlan();
    if (product) {
      setSelectedProductId(product.product_id);
      console.log("Auto-selected Product ID:", product.product_id);
      console.log("Auto-selected Plan:", selectedPlanType);
      console.log("Product Details:", product);
    }
    // }
  }, [medicationProducts, currentPlan]);

  // Load Google Maps API script
  useEffect(() => {
    const loadGoogleMapsScript = () => {
      // Check if script is already loaded
      if (window.google && window.google.maps && window.google.maps.places) {
        setIsGoogleMapsLoaded(true);
        initializeAutocomplete();
        return;
      }

      // Check if script tag already exists
      const existingScript = document.querySelector(
        'script[src*="maps.googleapis.com/maps/api/js"]',
      );

      if (existingScript) {
        // Script exists but may not be loaded yet
        existingScript.addEventListener("load", () => {
          setIsGoogleMapsLoaded(true);
          initializeAutocomplete();
        });
        return;
      }

      // Create and load script
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDqypMXRxstlMdPZ-LUGWb4w36I0ENsu9U&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setIsGoogleMapsLoaded(true);
        initializeAutocomplete();
      };
      script.onerror = () => {
        console.error("Google Maps script failed to load.");
      };
      document.head.appendChild(script);
    };

    loadGoogleMapsScript();
  }, []);

  // Initialize autocomplete when Google Maps is loaded and refs are ready
  useEffect(() => {
    if (isGoogleMapsLoaded && shippingAddressRef.current) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        initializeAutocomplete();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isGoogleMapsLoaded]);

  // Re-initialize autocomplete when billing address section is toggled
  useEffect(() => {
    if (isGoogleMapsLoaded) {
      const timer = setTimeout(() => {
        initializeAutocomplete();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [differentBilling, isGoogleMapsLoaded]);

  const fetchStates = async () => {
    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/states",
        {
          country: "United States",
        },
      );
      console.log("sfsdcs---->", res.data);
      setStatesList(res.data.data.states);
    } catch (err) {
      console.error("Error fetching states:", err);
    }
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const checkCouponCode = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code");
      return;
    }

    if (!selectedProductId) {
      setCouponError("Please select a plan first");
      return;
    }

    setCheckingCoupon(true);
    setCouponError("");

    try {
      const product = getCurrentPlan();
      if (!product) {
        throw new Error("Product not found");
      }

      const response = await axios.post(
        "https://panel.whitelabelmd.com/wlmd_fmmeds/api/check_coupons",
        {
          amount: parseFloat(product.price),
          campaign_id: null,
          promo_codes: couponCode.trim(),
        },
      );

      console.log("Coupon Response:", response.data);

      if (response.data.status === 1) {
        setAppliedCoupon(response.data);
        toast({
          title: "Coupon Applied!",
          description: `Your coupon has been successfully applied.`,
        });
      } else {
        setCouponError(response.data.message || "Invalid coupon code");
        setAppliedCoupon(null);
      }
    } catch (error) {
      console.error("Error checking coupon:", error);
      setCouponError("Failed to apply coupon. Please try again.");
      setAppliedCoupon(null);
    } finally {
      setCheckingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCouponCode("");
    setAppliedCoupon(null);
    setCouponError("");
    toast({
      title: "Coupon Removed",
      description: "The coupon has been removed from your order.",
    });
  };

  // Parse address components from Google Places
  const parseAddressComponents = (place: any) => {
    let stateName = "";
    let stateCode = "";
    let city = "";
    let postalCode = "";

    if (place && place.address_components) {
      place.address_components.forEach((component: any) => {
        const types = component.types;
        if (types.includes("administrative_area_level_1")) {
          stateName = component.long_name;
          stateCode = component.short_name;
        }
        if (types.includes("locality")) {
          city = component.long_name;
        }
        if (types.includes("postal_code")) {
          postalCode = component.long_name;
        }
      });
    }

    return { stateName, stateCode, city, postalCode };
  };

  // Clean address to get only street address
  const cleanAddress = (formattedAddress: string) => {
    const addressParts = formattedAddress.split(",");
    return addressParts[0].trim();
  };

  // Initialize Google Maps Autocomplete
  const initializeAutocomplete = () => {
    if (!window.google || !window.google.maps || !window.google.maps.places) {
      console.error("Google Maps API not available.");
      return;
    }

    // Initialize Autocomplete for shipping address
    if (shippingAddressRef.current && !shippingAutocompleteRef.current) {
      const autocomplete = new window.google.maps.places.Autocomplete(
        shippingAddressRef.current,
        {
          types: ["address"],
          componentRestrictions: { country: "us" },
        },
      );

      shippingAutocompleteRef.current = autocomplete;

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        console.log("Place details (shipping):", place);

        if (place) {
          const { stateName, stateCode, city, postalCode } =
            parseAddressComponents(place);
          const cleanedAddress = cleanAddress(place.formatted_address || "");

          // Set address
          setAddressLine1(cleanedAddress);

          // Set city
          if (city) {
            setCity(city);
          }

          // Set state code if available
          if (stateCode) {
            setState(stateCode);
          }

          // Set zip code
          if (postalCode) {
            setZipCode(postalCode);
          }

          // Clear errors
          setErrors((prev) => ({
            ...prev,
            addressLine1: "",
            city: "",
            state: "",
            zipCode: "",
          }));
        }
      });
    }

    // Initialize Autocomplete for billing address
    if (
      billingAddressRef.current &&
      differentBilling &&
      !billingAutocompleteRef.current
    ) {
      const autocomplete = new window.google.maps.places.Autocomplete(
        billingAddressRef.current,
        {
          types: ["address"],
          componentRestrictions: { country: "us" },
        },
      );

      billingAutocompleteRef.current = autocomplete;

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        console.log("Place details (billing):", place);

        if (place) {
          const { stateName, stateCode, city, postalCode } =
            parseAddressComponents(place);
          const cleanedAddress = cleanAddress(place.formatted_address || "");

          // Set address
          setBillingAddressLine1(cleanedAddress);

          // Set city
          if (city) {
            setBillingCity(city);
          }

          // Set state code if available
          if (stateCode) {
            setBillingState(stateCode);
          }

          // Set zip code
          if (postalCode) {
            setBillingZipCode(postalCode);
          }

          // Clear errors
          setErrors((prev) => ({
            ...prev,
            billingAddressLine1: "",
            billingCity: "",
            billingState: "",
            billingZipCode: "",
          }));
        }
      });
    }

    // Clean up billing autocomplete when different billing is disabled
    if (!differentBilling && billingAutocompleteRef.current) {
      billingAutocompleteRef.current = null;
    }
  };

  const checkMemberPrice = async (userEmail: string) => {
    // Only check for monthly plan with semaglutide or tirzepatide
    if (
      selectedPlanType !== "monthly" ||
      !selectedProductId ||
      (selectedFinalMedication !== "semaglutide" &&
        selectedFinalMedication !== "tirzepatide")
    ) {
      return;
    }

    if (!validateEmail(userEmail)) {
      return;
    }

    setCheckingMemberPrice(true);
    try {
      const response = await axios.post(
        "https://panel.whitelabelmd.com/wlmd_fmmeds/api/member_view",
        {
          email: userEmail,
          product_id: selectedProductId,
        },
      );

      if (response.data.status === 1 && response.data.m_price) {
        //setMemberPrice(response.data.m_price);
        console.log("Member Price:", response.data.m_price);
      } else {
        setMemberPrice(null);
      }
    } catch (error) {
      console.error("Error checking member price:", error);
      setMemberPrice(null);
    } finally {
      setCheckingMemberPrice(false);
    }
  };

  // Helper function to calculate final price with discount
  // const calculateFinalPrice = (): {
  //   subtotal: string;
  //   discount: string;
  //   total: string;
  // } => {
  //   const product = getProductByPlan2(selectedPlanType, selectedFinalMedication);
  //   if (!product) return { subtotal: "0.00", discount: "0.00", total: "0.00" };

  //   let subtotal =
  //     memberPrice && selectedPlanType === "monthly"
  //       ? parseFloat(memberPrice)
  //       : parseFloat(product.price);

  //   let discount = 0;

  //   if (appliedCoupon) {
  //     if (
  //       appliedCoupon.discount_percent &&
  //       parseFloat(appliedCoupon.discount_percent) > 0
  //     ) {
  //       // Percentage discount
  //       discount =
  //         (subtotal * parseFloat(appliedCoupon.discount_percent)) / 100;
  //     } else if (
  //       appliedCoupon.discount_amount &&
  //       parseFloat(appliedCoupon.discount_amount) > 0
  //     ) {
  //       // Fixed amount discount
  //       discount = parseFloat(appliedCoupon.discount_amount);
  //     }
  //   }

  //   const total = Math.max(0, subtotal - discount); // Ensure total is not negative

  //   return {
  //     subtotal: subtotal.toFixed(2),
  //     discount: discount.toFixed(2),
  //     total: total.toFixed(2),
  //   };
  // };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Phone validation
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (phone.replace(/\D/g, "").length !== 10) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    // Validate form
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    // Show savings modal if monthly plan is selected
    // if (selectedPlanType === "monthly") {
    //   setModalSelectedPlan(null);
    //   setShowSavingsModal(true);
    //   return;
    // }

    // Submit order for non-monthly plans
    navigate("/shipping" + search);
  };

  const proceedWithMonthly = async () => {
    setShowSavingsModal(false);

    // Get the monthly product and set the product_id
    const product = getProductByPlan("monthly", selectedFinalMedication);
    if (product) {
      setSelectedProductId(product.product_id);
      setSelectedPlanType("monthly");
      console.log("Selected Product ID (Monthly):", product.product_id);
      console.log("Selected Plan: monthly");
      console.log("Product Details:", product);

      toast({
        title: "Plan Selected!",
        description: `You've selected the monthly plan - ${product.product_name}`,
      });
    }
  };


  // Handle plan selection and set product_id
  const handlePlanSelection = (planType: string) => {
    setSelectedPlanType(planType);
    setSelectedPlan(
      productDescription[selectedFinalMedication].plans[planType],
    );
    const product = getProductByPlan(planType, selectedFinalMedication);
    if (product) {
      setSelectedProductId(product.product_id);
      console.log("Selected Plan:", planType);
      console.log("Selected Product ID:", product.product_id);
      console.log("Product Details:", product);
    }

    // Reset member price if switching away from monthly or if email is entered, re-check
    if (planType !== "monthly") {
      setMemberPrice(null);
    } else if (email.trim() && validateEmail(email)) {
      // Re-check member price for monthly plan when switching back to it
      setTimeout(() => {
        checkMemberPrice(email);
      }, 100);
    }

  };

  //Count Down
  const [timeLeft, setTimeLeft] = useState(7 * 60); // 7 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0",
    )}`;
  };

  //Date
  const getTodayDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const ContactInfo = (
    <>
      {/* Contact Information Section + Submit Button + Terms*/}
      <div className="order-3">
        <div>
          <h3 className="mt-4 mb-4 text-xl lg:text-2xl font-bold text-slate-900">
            &nbsp;&nbsp;Confirm your personal information
          </h3>
          <Card className="mt-4 p-4 md:p-4 border-2 md:border-2 border-y-2 border-x-2 md:border-x-2 border-[#2F3E79]/30 bg-secondary/50 rounded-xl md:rounded-xl">
            <div className="space-y-1">
              <div>
                <h4 className="text-base font-extrabold mb-1 text-slate-900 ms-2">
                  Contact Information
                </h4>

                <div className="space-y-1">
                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="firstName"
                        className="text-base font-medium mb-1 block text-slate-900 ms-2"
                      >
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="John"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          if (errors.firstName) {
                            setErrors((prev) => ({
                              ...prev,
                              firstName: "",
                            }));
                          }
                        }}
                        className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.firstName ? "border-red-500" : ""
                          }`}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label
                        htmlFor="lastName"
                        className="text-base font-medium mb-1 block text-slate-900 ms-2"
                      >
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          if (errors.lastName) {
                            setErrors((prev) => ({
                              ...prev,
                              lastName: "",
                            }));
                          }
                        }}
                        className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.lastName ? "border-red-500" : ""
                          }`}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-base font-medium mb-1 block text-slate-900 ms-2"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 555-5555"
                      value={phone}
                      onChange={(e) => {
                        const cleaned = e.target.value.replace(/\D/g, "");
                        if (cleaned.length <= 10) {
                          setPhone(e.target.value);
                        }
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: "" }));
                        }
                      }}
                      maxLength={14}
                      className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.phone ? "border-red-500" : ""
                        }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-base font-medium mb-1 block text-slate-900 ms-2"
                    >
                      Email Address{" "}
                      {!selectedProductId && (
                        <span className="text-xs text-muted-foreground">
                          (Select a plan first)
                        </span>
                      )}
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        placeholder={
                          selectedProductId
                            ? "your@email.com"
                            : "Select a plan first"
                        }
                        value={email}
                        disabled={!selectedProductId}
                        onChange={(e) => {
                          const newEmail = e.target.value;
                          setEmail(newEmail);

                          // Real-time validation
                          if (newEmail.trim()) {
                            const isValid = validateEmail(newEmail);
                            setIsEmailValid(isValid);

                            if (isValid && errors.email) {
                              setErrors((prev) => ({
                                ...prev,
                                email: "",
                              }));
                            }
                          } else {
                            setIsEmailValid(false);
                          }

                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: "" }));
                          }

                          // Reset member price when email changes
                          if (memberPrice) {
                            setMemberPrice(null);
                          }
                        }}
                        onBlur={() => {
                          // Validate on blur as well
                          if (email.trim() && !validateEmail(email)) {
                            setErrors((prev) => ({
                              ...prev,
                              email: "Please enter a valid email address",
                            }));
                          }

                          // Check member price for monthly plans
                          if (
                            email.trim() &&
                            validateEmail(email) &&
                            selectedProductId
                          ) {
                            checkMemberPrice(email);
                          }
                        }}
                        className={`h-14 text-base pr-12 focus:ring-2 focus:ring-primary/20 ${errors.email
                          ? "border-red-500"
                          : email.trim() && isEmailValid
                            ? "border-green-500"
                            : ""
                          } ${!selectedProductId
                            ? "cursor-not-allowed opacity-60"
                            : ""
                          }`}
                      />
                      {/* Validation Icon */}
                      {email.trim() && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {isEmailValid ? (
                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <Check className="w-4 h-4 text-gray-900 stroke-[3]" />
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
                              <X className="w-4 h-4 text-gray-900 stroke-[3]" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                    {email.trim() &&
                      isEmailValid &&
                      !errors.email &&
                      !checkingMemberPrice &&
                      !memberPrice && (
                        <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                          <Check className="w-4 h-4" />
                          Email is valid
                        </p>
                      )}
                    {checkingMemberPrice && (
                      <p className="text-blue-600 text-sm mt-1 flex items-center gap-1">
                        <svg
                          className="animate-spin h-4 w-4"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Checking member price...
                      </p>
                    )}
                    {/* {memberPrice && selectedPlanType === "monthly" && (
                              <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-sm font-semibold text-green-800 flex items-center gap-1">
                                  <Check className="w-4 h-4" />
                                  Member Price Available!
                                </p>
                                <p className="text-base font-bold text-green-700 mt-1">
                                  Your Price: ${memberPrice}
                                </p>
                                <p className="text-xs text-green-600 mt-1">
                                  Special member pricing applied for first month
                                </p>
                              </div>
                            )} */}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Submit Button + Terms*/}
        <div>
          <div className="pt-6">
            <Button
              variant="checkout"
              type="button"
              size="lg"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {/* continuous glossy shine */}
              <span
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none animate-shine
                                    bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)]
                                    bg-[length:200%_100%]"
              ></span>

              {isSubmitting ? "Processing..." : "Continue to Shipping →"}
            </Button>
          </div>
          {/* Terms */}
          <p className="text-[10px] md:text-xs text-slate-600 text-justify leading-1 pt-4 opacity-80">
            * Your visit is completely free. A medical provider will review your
            information and determine whether treatment is right for you. You’ll
            only be billed if a prescription is approved - otherwise, there’s no
            cost.
          </p>
        </div>
      </div>
    </>
  );

  const CurrentPlanCard = () => {

    return <button
      type="button"
      // onClick={() => handlePlanSelection("12-month")}
      // onKeyDown={(e) => {
      //   if (e.key === " " || e.key === "Enter") {
      //     e.preventDefault();
      //     handlePlanSelection("12-month");
      //   }
      // }}
      aria-pressed={selectedPlanType === "12-month"}
      className={`
                      relative rounded-xl transition-colors duration-200 w-full text-left
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      ${selectedPlanType === "12-month"
          ? "border-2 border-[#2F3E79] bg-[#EFF3FF] text-slate-900"
          : "md:hover:border-[#2F3E79]/50 border-2 text-slate-900"
        }
                    `}
    >
      <div className="flex gap-1 md:gap-3">
        <div
          className={`relative w-5 rounded-tl-[8px] rounded-bl-[8px] ${selectedPlanType === "12-month"
            ? "toggle-selected bg-primary text-slate-900-foreground"
            : "md:hover:bg-white text-slate-900"
            }`}
        />


        {/* ---- End Custom Checkbox ---- */}

        <div className="flex items-center justify-between w-full py-3 md:py-4 pr-3 md:pr-4">
          <div className="text-left">
            <h2 className="text-base md:text-2xl font-extrabold">
              {currentPlan.title}
            </h2>

            <div>
              {loadingProducts ? (
                <p className="text-xl md:text-2xl font-bold">
                  Loading...
                </p>
              ) : (
                <>
                  {(() => {
                    const product = getProductByPlan(
                      "12-month",
                      selectedFinalMedication,
                    );
                    return product ? (
                      <>
                        {/* <p className="text-xs md:text-sm font-bold mt-0 md:mt-0.5">
                                        Billed ${product.price} every 6 months
                                      </p> */}
                        <p className="text-xs md:text-sm mt-0 md:mt-0.5 font-semibold italic text-primary">
                          Current active plan
                        </p>
                      </>
                    ) : null;
                  })()}
                </>
              )}
            </div>
          </div>
          <p className="font-extrabold text-sm md:text-base underline underline-offset-1 mt-0 md:mt-1">
            $
            {(
              parseFloat(
                currentPlan.price,
              ) / currentPlan.monthPeriod
            ).toFixed(2)}
            /mo
          </p>
        </div>
      </div>

      <div onClick={() => setChangeCurrentPlan(true)} className="absolute top-0 right-0 z-1 text-xs md:text-base font-medium px-7 md:px-6 md:px-14 py-0.5 best-price-label text-white rounded-bl-xl rounded-tr-[8px]">
        Change plan {">"}
      </div>
    </button>;
  };

  return !productData ? (
    <></>
  ) : (
    <main role="main" id="main-content">
      <div className="min-h-screen w-full bg-white py-1 px-0 md:px-3 lg:px-4">
        {/* First page - Choose your product - approval */}

        <CheckOutHeader />
        <div className="max-w-7xl m-auto px-2 md:px-2 py-4">
          <div className="md:grid md:grid-cols-2 gap-2 md:gap-6 items-start px-0 md:px-0">
            <div>
              {/* plans */}
              <div className="space-y-3 mb-4 md:mb-0">
                <div className="mb-2 mt-2 md:mt-0">
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                    Choose Your Plan
                  </h1>
                  <p className="text-sm md:text-base text-slate-900">
                    All plans include free shipping and on-demand refills.
                    <span className="font-bold">
                      {" "}
                      Cancel or change anytime.
                    </span>
                  </p>
                </div>

                {/* refill options loader */}
                {checkingRefillOptions && <Card className="p-5 md:hover:border-[#2F3E79]/50 border-2 text-slate-900">Checking current plan...</Card>}

                {/* show current plan only if didnt choose to change it */}
                {!checkingRefillOptions && currentPlan && !changeCurrentPlan && CurrentPlanCard()}

                {/*Toggle button - change product*/}
                {(!checkingRefillOptions && !currentPlan || changeCurrentPlan) &&
                  (<><div className="block relative cursor-pointer items-center justify-center">
                    <div className="p-1 bg-gradient-to-r from-[#00B67A] to-[#2B45C5] flex items-stretch rounded-xl font-bold text-center mt-2 text-xl gap-1 shadow-inner">
                      <div
                        className={`grow py-2 md:px-6 rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer ${selectedFinalMedication == "tirzepatide" ? "bg-white text-[#062088] shadow-sm border-2 border-[#00B67A]" : "text-white border-2 border-transparent hover:bg-white/10"}`}
                        onClick={() => {
                          setSelectedFinalMedication("tirzepatide");
                        }}
                      >
                        Tirzepatide
                      </div>
                      <div
                        className={`grow py-2 md:px-6 rounded-xl transition-all duration-200 flex items-center justify-center cursor-pointer ${selectedFinalMedication == "semaglutide" ? "bg-white text-[#062088] shadow-sm border-2 border-[#00B67A]" : "text-white border-2 border-transparent hover:bg-white/10"}`}
                        onClick={() => {
                          setSelectedFinalMedication("semaglutide");
                        }}
                      >
                        Semaglutide
                      </div>
                    </div>
                  </div>

                    <div className="flex flex-col gap-2 md:gap-3 w-full rounded-xl">
                      {/* 12-Month Plan */}
                      {currentPlan?.planId != getProductByPlan(
                        "12-month",
                        selectedFinalMedication,
                      ).planId && <button
                        type="button"
                        onClick={() => handlePlanSelection("12-month")}
                        onKeyDown={(e) => {
                          if (e.key === " " || e.key === "Enter") {
                            e.preventDefault();
                            handlePlanSelection("12-month");
                          }
                        }}
                        aria-pressed={selectedPlanType === "12-month"}
                        className={`
                      relative rounded-xl transition-colors duration-200 w-full text-left
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      ${selectedPlanType === "12-month"
                            ? "border-2 border-[#2F3E79] bg-[#EFF3FF] text-slate-900"
                            : "md:hover:border-[#2F3E79]/50 border-2 text-slate-900"
                          }
                    `}
                      >
                          <div className="flex gap-1 md:gap-3">
                            <div
                              className={`relative w-5 rounded-tl-[8px] rounded-bl-[8px] ${selectedPlanType === "12-month"
                                ? "toggle-selected bg-primary text-slate-900-foreground"
                                : "md:hover:bg-white text-slate-900"
                                }`}
                            />

                            {/* ---- Custom Circle Checkbox ---- */}
                            <label
                              className="flex items-center px-1 cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                checked={selectedPlanType === "12-month"}
                                onChange={() => handlePlanSelection("12-month")}
                                className="peer hidden"
                              />

                              {/* Outer ring */}
                              <div className="w-5 h-5 rounded-full border-2 border-blue-900 flex items-center justify-center transition-all duration-200">
                                {/* Inner dot */}
                                <div
                                  className={`relative ${selectedPlanType === "12-month"
                                    ? "w-3 h-3 rounded-full bg-blue-900 opacity-100 transition-all duration-200"
                                    : "md:hover:bg-white text-slate-900"
                                    }`}
                                />
                              </div>
                            </label>
                            {/* ---- End Custom Checkbox ---- */}

                            <div className="flex items-center justify-between w-full py-3 md:py-4 pr-3 md:pr-4">
                              <div className="text-left">
                                <h2 className="text-base md:text-2xl font-extrabold">
                                  12-Month Plan
                                </h2>

                                <div>
                                  {loadingProducts ? (
                                    <p className="text-xl md:text-2xl font-bold">
                                      Loading...
                                    </p>
                                  ) : (
                                    <>
                                      {(() => {
                                        const product = getProductByPlan(
                                          "12-month",
                                          selectedFinalMedication,
                                        );
                                        return product ? (
                                          <>
                                            {/* <p className="text-xs md:text-sm font-bold mt-0 md:mt-0.5">
                                        Billed ${product.price} every 6 months
                                      </p> */}
                                            <p className="text-xs md:text-sm mt-0 md:mt-0.5 font-semibold italic text-primary">
                                              Save ${getTotalSavings("12-month")} vs
                                              monthly – Maximum Savings
                                            </p>
                                          </>
                                        ) : null;
                                      })()}
                                    </>
                                  )}
                                </div>
                              </div>
                              <p className="font-extrabold text-sm md:text-base underline underline-offset-1 mt-0 md:mt-1">
                                $
                                {(
                                  parseFloat(
                                    getProductByPlan(
                                      "12-month",
                                      selectedFinalMedication,
                                    ).price,
                                  ) / 12
                                ).toFixed(2)}
                                /mo
                              </p>
                            </div>
                          </div>

                          <div className="absolute top-0 right-0 z-1 text-xs md:text-base font-medium px-7 md:px-6 md:px-14 py-0.5 best-price-label text-white rounded-bl-xl rounded-tr-[8px]">
                            Best Price
                          </div>
                        </button>}

                      {/* 6-Month Plan */}
                      {currentPlan?.planId != getProductByPlan(
                        "6-month",
                        selectedFinalMedication,
                      ).planId && <button
                        type="button"
                        onClick={() => handlePlanSelection("6-month")}
                        onKeyDown={(e) => {
                          if (e.key === " " || e.key === "Enter") {
                            e.preventDefault();
                            handlePlanSelection("6-month");
                          }
                        }}
                        aria-pressed={selectedPlanType === "6-month"}
                        className={`
                      relative rounded-xl transition-colors duration-200 w-full text-left
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      ${selectedPlanType === "6-month"
                            ? "border-2 border-[#2F3E79] bg-[#EFF3FF] text-slate-900"
                            : "md:hover:border-[#2F3E79]/50 border-2 text-slate-900"
                          }
                    `}
                      >
                          <div className="flex gap-1 md:gap-3">
                            <div
                              className={`relative w-5 rounded-tl-[8px] rounded-bl-[8px] ${selectedPlanType === "6-month"
                                ? "toggle-selected bg-primary text-slate-900-foreground"
                                : "md:hover:bg-white text-slate-900"
                                }`}
                            />

                            {/* ---- Custom Circle Checkbox ---- */}
                            <label
                              className="flex items-center px-1 cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                checked={selectedPlanType === "6-month"}
                                onChange={() => handlePlanSelection("6-month")}
                                className="peer hidden"
                              />

                              {/* Outer ring */}
                              <div className="w-5 h-5 rounded-full border-2 border-blue-900 flex items-center justify-center transition-all duration-200">
                                {/* Inner dot */}
                                <div
                                  className={`relative ${selectedPlanType === "6-month"
                                    ? "w-3 h-3 rounded-full bg-blue-900 opacity-100 transition-all duration-200"
                                    : "md:hover:bg-white text-slate-900"
                                    }`}
                                />
                              </div>
                            </label>
                            {/* ---- End Custom Checkbox ---- */}

                            <div className="flex items-center justify-between w-full py-3 md:py-4 pr-3 md:pr-4">
                              <div className="text-left">
                                <h2 className="text-base md:text-2xl font-extrabold">
                                  6-Month Plan
                                </h2>

                                <div>
                                  {loadingProducts ? (
                                    <p className="text-xl md:text-2xl font-bold">
                                      Loading...
                                    </p>
                                  ) : (
                                    <>
                                      {(() => {
                                        const product = getProductByPlan(
                                          "6-month",
                                          selectedFinalMedication,
                                        );
                                        return product ? (
                                          <>
                                            {/* <p className="text-xs md:text-sm font-bold mt-0 md:mt-0.5">
                                        Billed ${product.price} every 6 months
                                      </p> */}
                                            <p className="text-xs md:text-sm mt-0 md:mt-0.5 font-semibold italic text-primary">
                                              Save ${getTotalSavings("6-month")} vs
                                              monthly – Best long-term results.
                                            </p>
                                          </>
                                        ) : null;
                                      })()}
                                    </>
                                  )}
                                </div>
                              </div>
                              <p className="font-extrabold text-sm md:text-base underline underline-offset-1 mt-0 md:mt-1">
                                $
                                {(
                                  parseFloat(
                                    getProductByPlan(
                                      "6-month",
                                      selectedFinalMedication,
                                    ).price,
                                  ) / 6
                                ).toFixed(2)}
                                /mo
                              </p>
                            </div>
                          </div>
                        </button>}

                      {/* 3-Month Plan */}
                      {currentPlan?.planId != getProductByPlan(
                        "3-month",
                        selectedFinalMedication,
                      ).planId && <button
                        type="button"
                        onClick={() => handlePlanSelection("3-month")}
                        onKeyDown={(e) => {
                          if (e.key === " " || e.key === "Enter") {
                            e.preventDefault();
                            handlePlanSelection("3-month");
                          }
                        }}
                        aria-pressed={selectedPlanType === "3-month"}
                        className={`
      relative rounded-xl transition-colors duration-200 w-full text-left
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
      ${selectedPlanType === "3-month"
                            ? "border-2 border-[#2F3E79] bg-[#EFF3FF] text-slate-900"
                            : "md:hover:border-[#2F3E79]/50 border-2 text-slate-900"
                          }
    `}
                      >
                          <div className="flex gap-1 md:gap-3">
                            <div
                              className={`relative w-5 rounded-tl-[8px] rounded-bl-[8px] ${selectedPlanType === "3-month"
                                ? "toggle-selected bg-primary text-slate-900-foreground"
                                : "md:hover:bg-white text-slate-900"
                                }`}
                            />

                            {/* ---- Custom Circle Checkbox ---- */}
                            <label
                              className="flex items-center px-1 cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                checked={selectedPlanType === "3-month"}
                                onChange={() => handlePlanSelection("3-month")}
                                className="peer hidden"
                              />

                              {/* Outer ring */}
                              <div className="w-5 h-5 rounded-full border-2 border-blue-900 flex items-center justify-center transition-all duration-200">
                                {/* Inner dot */}
                                <div
                                  className={`relative ${selectedPlanType === "3-month"
                                    ? "w-3 h-3 rounded-full bg-blue-900 opacity-100 transition-all duration-200"
                                    : "md:hover:bg-white text-slate-900"
                                    }`}
                                />
                              </div>
                            </label>
                            {/* ---- End Custom Checkbox ---- */}

                            <div className="flex items-center justify-between w-full py-3 md:py-4 pr-3 md:pr-4">
                              <div className="text-left">
                                <h2 className="text-base md:text-2xl font-extrabold">
                                  3-Month Plan
                                </h2>

                                <div>
                                  {loadingProducts ? (
                                    <p className="text-xl md:text-2xl font-bold">
                                      Loading...
                                    </p>
                                  ) : (
                                    <>
                                      {(() => {
                                        const product = getProductByPlan(
                                          "3-month",
                                          selectedFinalMedication,
                                        );
                                        return product ? (
                                          <>
                                            {/* <p className="text-xs md:text-sm font-bold mt-0 md:mt-0.5">
                                        Billed ${product.price} every 3 months
                                      </p> */}
                                            <p className="text-xs md:text-sm mt-0 md:mt-0.5 font-semibold italic text-primary">
                                              Convenient automatic deliveries.
                                            </p>
                                          </>
                                        ) : null;
                                      })()}
                                    </>
                                  )}
                                </div>
                              </div>
                              <p className="font-extrabold text-sm md:text-base underline underline-offset-1 mt-0 md:mt-1">
                                $
                                {(
                                  parseFloat(
                                    getProductByPlan(
                                      "3-month",
                                      selectedFinalMedication,
                                    ).price,
                                  ) / 3
                                ).toFixed(2)}
                                /mo
                              </p>
                            </div>
                          </div>
                        </button>}

                      {/* Monthly Plan */}
                      {currentPlan?.planId != getProductByPlan(
                        "monthly",
                        selectedFinalMedication,
                      ).planId && <button
                        type="button"
                        onClick={() => handlePlanSelection("monthly")}
                        onKeyDown={(e) => {
                          if (e.key === " " || e.key === "Enter") {
                            e.preventDefault();
                            handlePlanSelection("monthly");
                          }
                        }}
                        aria-pressed={selectedPlanType === "monthly"}
                        className={`
      relative rounded-xl transition-colors duration-200 w-full text-left
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
      ${selectedPlanType === "monthly"
                            ? "border-2 border-[#2F3E79] bg-[#EFF3FF] text-slate-900"
                            : "md:hover:border-[#2F3E79]/50 border-2 text-slate-900"
                          }
    `}
                      >
                          <div className="flex gap-1 md:gap-3">
                            <div
                              className={`relative w-5 rounded-tl-[8px] rounded-bl-[8px] ${selectedPlanType === "monthly"
                                ? "toggle-selected bg-form-color text-form-color-foreground"
                                : "md:hover:bg-white text-slate-900"
                                }`}
                            />

                            {/* ---- Custom Circle Checkbox ---- */}
                            <label
                              className="flex items-center px-1 cursor-pointer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                checked={selectedPlanType === "monthly"}
                                onChange={() => handlePlanSelection("monthly")}
                                className="peer hidden"
                              />

                              {/* Outer ring */}
                              <div className="w-5 h-5 rounded-full border-2 border-blue-900 flex items-center justify-center transition-all duration-200">
                                {/* Inner dot */}
                                <div
                                  className={`relative ${selectedPlanType === "monthly"
                                    ? "w-3 h-3 rounded-full bg-blue-900 opacity-100 transition-all duration-200"
                                    : "md:hover:bg-white text-slate-900"
                                    }`}
                                />
                              </div>
                            </label>
                            {/* ---- End Custom Checkbox ---- */}

                            <div className="flex items-center justify-between w-full py-3 md:py-4 pr-3 md:pr-4">
                              <div className="text-left">
                                <h2 className="text-base md:text-2xl font-extrabold">
                                  Monthly Plan
                                </h2>

                                <div>
                                  {loadingProducts ? (
                                    <p className="text-xl md:text-xl font-bold">
                                      Loading...
                                    </p>
                                  ) : (
                                    <>
                                      {(() => {
                                        const product = getProductByPlan(
                                          "monthly",
                                          selectedFinalMedication,
                                        );
                                        return product ? (
                                          <>
                                            {
                                              <>
                                                {product.price !== 149.97 ||
                                                  (product.price !== 249.97 && (
                                                    <p className="text-sm md:text-2xl font-bold line-through opacity-60">
                                                      ${product.price}
                                                    </p>
                                                  ))}

                                                <p className="text-xs md:text-sm m-0 font-semibold italic text-primary mt-0 md:mt-0.5">
                                                  Low commitment - Cancel Anytime.
                                                </p>
                                              </>
                                            }
                                          </>
                                        ) : null;
                                      })()}
                                    </>
                                  )}
                                </div>
                              </div>
                              <p className="font-extrabold text-sm md:text-base underline underline-offset-1 mt-0 md:mt-1">
                                $
                                {parseFloat(
                                  getProductByPlan("monthly", selectedFinalMedication)
                                    .price,
                                ).toFixed(2)}
                                /mo
                              </p>
                            </div>
                          </div>
                        </button>}
                    </div></>)}
              </div>
              <div className="hidden md:block">{ContactInfo}</div>
            </div>

            {/* Summary*/}
            <div>
              <div className="md:mx-0">
                {/* What's Included */}
                <Card className="p-4 md:pt-4 pb-6 bg-secondary/50 rounded-sm border-2 border-[#2F3E79]/30 md:px-8">
                  <LowStockBanner />
                  <section className="w-full">
                    <div className="mx-auto max-w-4xl pt-2 md:px-0">
                      {/* Top content */}
                      <div className="flex flex-wrap md:flex-row items-start gap-3 lg:gap-8">
                        {/* Vial image */}
                        <div className="flex-shrink-0 flex justify-center md:justify-start">
                          <img
                            src={
                              selectedFinalMedication == "semaglutide"
                                ? semaglutideImage
                                : tirzepatideImage
                            }
                            alt="Tirzepatide Vial"
                            className="h-48 w-auto md:h-44 object-contain"
                          />
                        </div>

                        {/* Center text */}
                        <div className="flex-1 text-left">
                          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                            {productData.name}
                          </h2>
                          <p className="mt-1 text-[11px] font-medium md:text-xs text-slate-600 leading-snug">

                            {
                              getCurrentPlan()
                                .shippingInterval
                            }
                          </p>

                          {/* Tag */}
                          {/* <div
                            className={`mt-1 md:mt-2 inline-flex items-center justify-center rounded-full px-4 py-1 border min-w-[135px] ${
                              selectedFinalMedication == "semaglutide"
                                ? "bg-[#ECFFF7] border-[#00B67A]" // Best Value Styles
                                : "bg-[#EDE9FE] border-[#DDD6FE]" // Advanced Option Styles
                            }`}
                          >
                            <span
                              className={`text-[11px] md:text-xs font-semibold ${
                                selectedFinalMedication == "semaglutide"
                                  ? "text-[#00B67A]" // Best Value Text
                                  : "text-[#7246B5]" // Advanced Option Text
                              }`}
                            >
                              {selectedFinalMedication == "semaglutide"
                                ? "Best Value"
                                : "Advanced Option"}
                            </span>
                          </div> */}

                          {/* Bullet list */}
                          <ul className=" mt-1 md:mt-2 space-y-1 text-[11px] md:text-xs text-slate-600">
                            <li className="flex items-start gap-2">
                              <span className="mt-[2px] text-slate-600">✓</span>
                              <span>Cheaper than lunch</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="mt-[2px] text-slate-600">✓</span>
                              <span>1 simple injection weekly</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="mt-[2px] text-slate-600">✓</span>
                              <span>#1 choice among members</span>
                            </li>
                          </ul>
                          <div className="mt-1 md:mt-2 space-y-1 text-[11px] md:text-xs text-slate-600">This is a compounded medication. It is not FDA-approved. Prepared by Manifest Pharmacy</div>
                        </div>

                        {/* Price per day */}
                        <div className="flex-shrink-0 text-right">
                          <p className="text-[11px] md:text-xs text-slate-600">
                            As low as
                          </p>
                          <p className="text-xl lg:text-xl xl:text-3xl font-bold text-slate-900 leading-none">
                            {/* ${calculateFinalPrice().subtotal} */} $
                            {getPricePerDay()}
                            <span className="text-[11px] md:text-xs text-slate-900 mt-1">
                              /day
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Bottom discount bar */}
                      <div className="mt-3 rounded-[6px] border border-primary bg-sky-50 px-4 py-2 flex items-center justify-between text-[11px] md:text-xs text-primary">
                        <div className="flex items-center gap-2 green-700">
                          <img
                            src={priceTagIcon}
                            alt="Price Tag Icon"
                            className="h-50 w-auto md:h-50 object-contain"
                          />
                          <span>
                            Discount{" "}
                            <span className="font-semibold text-primary">
                              ${getTotalSavings(selectedPlanType)} Total Savings
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </section>
                  {/* Povs Section */}
                  <div className="space-y-1">
                    <section className="w-full">
                      <div className="pt-2 pb-2 text-slate-800 text-sm md:text-base">
                        {/* Line items */}
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="capitalize">
                              {selectedPlanType} Plan
                            </span>
                            <span className="text-slate-600">
                              ${calculateFinalPrice().subtotal}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span>Discount</span>
                            <span className="font-semibold text-green-700">
                              INCLUDED
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span>Online Clinician Visit</span>
                            <span className="text-green-700">
                              <span className="line-through mr-1">$49.00</span>
                              <span className="font-semibold text-green-700">
                                INCLUDED
                              </span>
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span>Shipping 1-5 days from approval</span>
                            <span className="text-green-700">
                              <span className="line-through mr-1">$19.99</span>
                              <span className="font-semibold text-green-700">
                                INCLUDED
                              </span>
                            </span>
                          </div>

                          {appliedCoupon && (
                            <div className="flex items-center justify-between">
                              <span className="font-bold">
                                Coupon activated
                              </span>
                              <span className="font-bold text-slate-700">
                                {appliedCoupon &&
                                  appliedCoupon.discount_percent &&
                                  parseFloat(appliedCoupon.discount_percent) >
                                  0 && (
                                    <>-{appliedCoupon.discount_percent}%</>
                                  )}
                                {appliedCoupon &&
                                  appliedCoupon.discount_amount &&
                                  parseFloat(appliedCoupon.discount_amount) >
                                  0 && <>-${appliedCoupon.discount_amount}</>}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Middle divider */}
                        <div className="h-px w-full bg-slate-200 my-2 md:my-2" />

                        {/* Total Due */}
                        <div className="flex items-center justify-between py-2">
                          <div>
                            <p className="text-xl md:text-2xl font-bold text-slate-900">
                              Total Due
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl md:text-3xl font-bold text-slate-900">
                              ${calculateFinalPrice().total}
                            </p>
                          </div>
                        </div>

                        {showCoupon ? (
                          <div className="mt-2">
                            {
                              <div className="space-y-3">
                                <div className="flex gap-2">
                                  <Input
                                    placeholder="Enter coupon code"
                                    value={couponCode}
                                    onChange={(e) => {
                                      setCouponCode(
                                        e.target.value.toUpperCase(),
                                      );
                                      setCouponError("");
                                    }}
                                    className="h-10 text-base flex-1"
                                    disabled={
                                      appliedCoupon ||
                                      checkingCoupon ||
                                      !showCoupon
                                    }
                                  />
                                  <Button
                                    onClick={checkCouponCode}
                                    disabled={
                                      appliedCoupon ||
                                      checkingCoupon ||
                                      !couponCode.trim() ||
                                      !showCoupon
                                    }
                                    className="h-10 px-6 font-semibold whitespace-nowrap"
                                    variant="default"
                                  >
                                    {checkingCoupon ? "Checking..." : "Apply"}
                                  </Button>
                                </div>
                                {couponError && (
                                  <p className="text-red-500 text-sm flex items-center gap-1 font-semibold">
                                    <X className="w-4 h-4" />
                                    {couponError}
                                  </p>
                                )}
                                {!selectedPlanType && (
                                  <p className="text-amber-600 text-sm font-semibold text-sm py-1">
                                    Please select a plan first to apply coupon
                                  </p>
                                )}
                              </div>
                            }
                            {appliedCoupon ? (
                              <p className="text-green-700 font-semibold text-sm py-1">
                                Coupon activated successfully!
                              </p>
                            ) : null}
                          </div>
                        ) : (
                          <div className="flex flex-row justify-end">
                            <button
                              onClick={() => {
                                setShowCoupon(true);
                              }}
                              className="flex flex-row gap-1 items-center"
                            >
                              <svg
                                width="17"
                                height="17"
                                viewBox="0 0 17 17"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14.3708 4.91406V4.59531C14.3708 4.59531 14.3708 4.38281 14.2911 4.14375C14.2114 3.90469 13.9458 3.63906 13.6802 3.55937L10.7849 2.68281C10.5192 2.60312 10.2005 2.60312 9.9083 2.68281C9.74892 2.70938 9.61611 2.78906 9.50986 2.84219L1.80673 8.39375C1.48798 8.60625 1.48798 9.11094 1.72705 9.45625L4.99423 13.9984C5.20673 14.2906 5.55205 14.4234 5.84423 14.3438C5.92392 14.3172 5.97705 14.2906 6.03017 14.2641L13.7333 8.7125C14.052 8.5 14.2911 7.96875 14.2911 7.57031V7.30469"
                                  stroke="#2F3E78"
                                  stroke-width="0.9"
                                  stroke-miterlimit="10"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11.6876 4.59563C11.1829 4.72844 10.8642 5.23313 10.997 5.73782C11.1298 6.24251 11.6345 6.56126 12.1392 6.42844C12.6439 6.29563 12.9626 5.79094 12.8298 5.28626C12.697 4.78157 12.1923 4.46282 11.6876 4.59563Z"
                                  stroke="#2F3E78"
                                  stroke-width="0.9"
                                  stroke-miterlimit="10"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11.7402 5.57803C11.8199 5.49834 11.8996 5.41865 12.0059 5.33896C12.8293 4.83428 14.1043 5.44521 14.9012 6.72021C15.6715 7.96865 15.6449 9.40303 14.848 9.90771C14.4496 10.1468 13.9449 10.1202 13.4402 9.90771"
                                  stroke="#2F3E78"
                                  stroke-width="0.9"
                                  stroke-miterlimit="10"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              <p className="font-bold text-slate-900 text-sm">
                                Apply Coupon Code
                              </p>
                            </button>
                          </div>
                        )}
                        {/* Bottom divider */}
                        <div className="h-px w-full bg-slate-200 my-4 md:mt-2 mb-3" />

                        {/* FedEx line */}
                        <div className="py-4 flex justify-center items-center gap-1 text-xs md:text-sm">
                          <img
                            src={fedExIcon}
                            alt="Fedex Icon"
                            className="h-50 w-auto md:h-50 object-contain"
                          />
                          <span className="text-slate-900 mr-1">
                            Express Delivery
                          </span>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* Benefits */}
                  <section className="w-full">
                    <div className="mx-auto max-w-3xl rounded-[10px] bg-[#EEF2FF] px-4 md:px-6 py-4 md:py-4 shadow-sm">
                      {/* Header row */}
                      <div className="flex items-center justify-between mb-4 md:mb-5">
                        <p className="text-sm md:text-base font-medium text-slate-600">
                          Your all–inclusive plan includes upgraded benefits:
                        </p>
                        <img
                          src={giftIcon}
                          alt="Gift Icon"
                          className="h-50 w-auto md:h-50 object-contain"
                        />
                      </div>

                      {/* Row 1 */}
                      <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff] first:border-t-0">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                            <img
                              src={includesIcon1}
                              alt="Video calls"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="text-xs md:text-sm text-slate-600">
                            <b>Private & Encrypted </b>- Your info stays
                            protected.
                          </span>
                        </div>
                        <div className="text-right text-xs md:text-sm">
                          <div className="text-slate-700 line-through">
                            $129.99
                          </div>
                          <div className="font-semibold text-slate-600">
                            INCLUDED
                          </div>
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                            <img
                              src={includesIcon2}
                              alt="Phone assistance"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="text-xs md:text-sm text-slate-600">
                            <b>Unlimited </b>Chats With Clinicians
                          </span>
                        </div>
                        <div className="text-right text-xs md:text-sm">
                          <div className="text-slate-700 line-through">
                            $69.99
                          </div>
                          <div className="font-semibold text-slate-600">
                            INCLUDED
                          </div>
                        </div>
                      </div>

                      {/* Row 3 */}
                      <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                            <img
                              src={includesIcon3}
                              alt="FMmeds agents"
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <span className="text-xs md:text-sm text-slate-600">
                            <b>100% U.S. </b>Based FMmeds Care Agents
                          </span>
                        </div>
                        <div className="text-right text-xs md:text-sm">
                          <div className="text-slate-700 line-through">
                            $49.99
                          </div>
                          <div className="font-semibold text-slate-600">
                            INCLUDED
                          </div>
                        </div>
                      </div>

                      {/* Row 4 */}
                      <div className="flex items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-[5px] overflow-hidden flex items-center justify-center">
                            <img
                              src={includesIcon4}
                              alt="Refills guaranteed"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <span className="text-xs md:text-sm text-slate-600">
                            On-Time Refills <b>Guaranteed</b>
                          </span>
                        </div>
                        <div className="text-right text-xs md:text-sm">
                          <div className="text-slate-700 line-through">
                            $69.99
                          </div>
                          <div className="font-semibold text-slate-600">
                            INCLUDED
                          </div>
                        </div>
                      </div>
                      {/* Row 5 */}
                      <div className="flex gap-4 items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
                        <div className="flex items-center">
                          <span className="text-xs md:text-sm text-slate-600">
                            All approved orders are processed within 24 hours.
                            Total estimated delivery time is 1-5 business days from prescription approval.
                          </span>
                        </div>
                        <div className="text-right text-xs md:text-sm">
                          <div className="text-slate-700 line-through">
                            $19.99
                          </div>
                          <div className="font-semibold text-slate-600">
                            INCLUDED
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </Card>
              </div>
            </div>

            <div className="md:invisible">{ContactInfo}</div>
          </div>
        </div>
      </div>
      <CheckoutFooter />
    </main>
  );
};

export default PlansB;
