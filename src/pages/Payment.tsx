import { useState, useEffect, useRef } from "react";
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
import fedExIcon from "../assets/fedex_icon.png";
import giftIcon from "../assets/gift_icon.png";
import priceTagIcon from "../assets/price_tag_icon.svg";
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
import StripeCheckout from "@/components/StripeCheckout";
import StripeCheckoutSetUpIntent from "@/components/StripeCheckoutSetUpIntent";
import CheckoutFooter from "./questions/checkout-footer";

declare let gtag: Function;

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { search } = useLocation();

  const { toast } = useToast();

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
    calculateFinalPrice,
    selectedFinalMedication,
    setSelectedFinalMedication,
    selectedPlanType,
    productDescription,
    getCurrentPlan,
  } = useProduct();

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
  const [couponCode, setCouponCode] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false);
  const [productData, setProductData] = useState(
    productDescription[selectedFinalMedication],
  );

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

    // reset order data
    localStorage.setItem("orderData", "");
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
  }, [selectedProductId, selectedPlan]);

  // Auto-select product when medicationProducts are loaded
  useEffect(() => {
    if (medicationProducts?.length > 0 && !selectedProductId) {
      // fixed selectedPlanType
      const product = getCurrentPlan();
      if (product) {
        setSelectedProductId(product.product_id);
        console.log("Auto-selected Product ID:", product.product_id);
        console.log("Auto-selected Plan:", selectedPlan);
        console.log("Product Details:", product);
      }
    }
  }, [medicationProducts]);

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

    if (!selectedPlanType) {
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
        setMemberPrice(response.data.m_price);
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

    // Card validation
    if (!cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (cardNumber.replace(/\s/g, "").length < 13) {
      newErrors.cardNumber = "Please enter a valid card number";
    }

    if (!expiry.trim()) {
      newErrors.expiry = "Expiry date is required";
    } else if (expiry.length < 5) {
      newErrors.expiry = "Please enter a valid expiry date (MM/YY)";
    }

    if (!cvc.trim()) {
      newErrors.cvc = "CVV is required";
    } else if (cvc.length < 3) {
      newErrors.cvc = "CVV must be at least 3 digits";
    }

    // Shipping address validation
    if (!addressLine1.trim()) {
      newErrors.addressLine1 = "Street address is required";
    }

    if (!city.trim()) {
      newErrors.city = "City is required";
    }

    if (!state) {
      newErrors.state = "State is required";
    }

    if (!zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (zipCode.length !== 5) {
      newErrors.zipCode = "ZIP code must be 5 digits";
    }

    // Billing address validation (if different billing address is selected)
    if (differentBilling) {
      if (!billingAddressLine1.trim()) {
        newErrors.billingAddressLine1 = "Billing street address is required";
      }

      if (!billingCity.trim()) {
        newErrors.billingCity = "Billing city is required";
      }

      if (!billingState) {
        newErrors.billingState = "Billing state is required";
      }

      if (!billingZipCode.trim()) {
        newErrors.billingZipCode = "Billing ZIP code is required";
      } else if (billingZipCode.length !== 5) {
        newErrors.billingZipCode = "Billing ZIP code must be 5 digits";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitOrder = async (planToSubmit?: string) => {
    setIsSubmitting(true);

    try {
      // Use the provided plan or fall back to selectedPlan
      const planType = planToSubmit || selectedPlanType;

      // Get the selected product
      const product = getProductByPlan(planType, selectedFinalMedication);

      if (!product) {
        throw new Error("Please select a product first");
      }

      // Detect card type from card number
      const cardNo = cardNumber.replace(/\s/g, "");
      let cardType = "visa"; // default
      if (cardNo.startsWith("4")) {
        cardType = "visa";
      } else if (cardNo.startsWith("5")) {
        cardType = "mastercard";
      } else if (cardNo.startsWith("3")) {
        cardType = "amex";
      }

      // Split expiry into month and year
      const [exMonth, exYear] = expiry.split("/");

      // Calculate final price with discount
      let subtotal =
        memberPrice && planType === "monthly"
          ? parseFloat(memberPrice)
          : parseFloat(product.price);

      let discount = 0;

      if (appliedCoupon) {
        if (
          appliedCoupon.discount_percent &&
          parseFloat(appliedCoupon.discount_percent) > 0
        ) {
          // Percentage discount
          discount =
            (subtotal * parseFloat(appliedCoupon.discount_percent)) / 100;
        } else if (
          appliedCoupon.discount_amount &&
          parseFloat(appliedCoupon.discount_amount) > 0
        ) {
          // Fixed amount discount
          discount = parseFloat(appliedCoupon.discount_amount);
        }
      }

      const finalPrice = Math.max(0, subtotal - discount); // Ensure total is not negative
      const originalPrice = parseFloat(product.price);

      // Prepare order data
      const orderData: any = {
        billingSameAsShipping: differentBilling ? "NO" : "YES",
        email: email,
        first_name: firstName,
        last_name: lastName,
        phone: phone.replace(/\D/g, ""),
        address: addressLine1,
        city_name: city,
        state_name: state,
        zip_code: zipCode,
        card_type: cardType,
        card_no: cardNo,
        ex_month: exMonth,
        ex_year: exYear,
        cvv_no: cvc,
        card_holder_name: cardHolderName || `${firstName} ${lastName}`,
        start_url: window.location.origin + "/?id=" + product.product_id,
        contact_details_id: "undefined",
        promo_codes: appliedCoupon ? appliedCoupon.data.code : null,
        campaign_id: null,
        product_id: [product.product_id],
        "product_price[]": [finalPrice],
        "original_price[]": [originalPrice],
        "gateway_id[]": [1],
        "billing_model_id[]": [3],
        "promoCodes[]": [appliedCoupon ? appliedCoupon.data.code : 0],
      };

      // Add address2 if provided
      if (addressLine2) {
        orderData.address2 = addressLine2;
      }

      // Add billing address only if different from shipping
      if (differentBilling) {
        orderData.billing_address = billingAddressLine1;
        if (billingAddressLine2) {
          orderData.billing_address2 = billingAddressLine2;
        }
        orderData.billing_city_name = billingCity;
        orderData.billing_state_name = billingState;
        orderData.billing_zip_code = billingZipCode;
      }

      console.log("Order Data:", orderData);

      gtag("event", "card_submitted");

      // Call API
      const response = await axios.post(
        "https://panel.whitelabelmd.com/wlmd_fmmeds/api/createOrder_test",
        orderData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Order Response:", response.data);

      // Handle both object and array responses
      const responseData = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

      if (responseData && responseData.status === 1) {
        const orderId = responseData.order_id;

        setOrderId(orderId);

        // GTM Tracking - Purchase Event
        trackPurchase(orderId, finalPrice, "USD", [
          {
            item_id: product.product_id,
            item_name: product.product_name || "Product",
            price: finalPrice,
            quantity: 1,
          },
        ]);

        gtag("event", "card_success");

        // Success - navigate to thank you page
        toast({
          title: "Payment Successful!",
          description: "Your order has been confirmed.",
        });

        navigate("/thank-you", { state: { email, orderId } });
      } else {
        gtag("event", "card_failed");

        throw new Error(responseData?.message || "Payment processing failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Payment Failed",
        description:
          error instanceof Error
            ? error.message
            : "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setShowSavingsModal(false);
    }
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
    // if (selectedPlan === "monthly") {
    //   setModalSelectedPlan(null);
    //   setShowSavingsModal(true);
    //   return;
    // }

    // Submit order for non-monthly plans
    await submitOrder();
  };

  const getPlanDetails = (plan: string) => {
    switch (plan) {
      case "3-month":
        return {
          price: "$299.97",
          perMonth: "$100/month",
          savings: "$150",
          discount: "33% OFF",
          regular: "$449.91",
        };
      case "6-month":
        return {
          price: "$549.97",
          perMonth: "$91.67/month",
          savings: "$350",
          discount: "39% OFF",
          regular: "$899.82",
        };
      default:
        return null;
    }
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const match = cleaned.match(/.{1,4}/g);
    return match ? match.join(" ") : cleaned;
  };

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  // GTM Tracking - Purchase Event
  const trackPurchase = (
    orderId: string | number,
    value: number,
    currency: string,
    items: Array<{
      item_id: string | number;
      item_name: string;
      price: number;
      quantity: number;
    }>,
  ) => {
    // Ensure dataLayer exists
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "purchase",
        ecommerce: {
          transaction_id: orderId.toString(),
          value: value,
          currency: currency,
          items: items,
        },
      });
      console.log("GTM Purchase Event Tracked:", {
        transaction_id: orderId,
        value: value,
        currency: currency,
        items: items,
      });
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

  return !productData ? (
    <></>
  ) : (
    <main role="main" id="main-content">
      <div className="min-h-screen w-full bg-white py-1 px-0 md:px-3 lg:px-4">
        {/* 3rd page - Checkout*/}
        {/* Top Menu */}
        <CheckOutHeader />
        <section className="w-full max-w-xl m-auto py-2 px-2 md:px-0 pt-4 pb-0">
          {/* Checkout Steps */}
          <div className="mx-auto mb-2 md:mb-3">
            <div className="flex items-center justify-between text-xs md:text-sm font-semibold">
              {/* Approval */}
              <div className="flex-1 text-center">
                <p className="text-green-700">Approval</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>

              {/* Shipping */}
              <div className="flex-1 text-center">
                <p className="text-green-700">Shipping</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>

              {/* Payment (inactive) */}
              <div className="flex-1 text-center">
                <p className="text-green-700">Payment</p>
                <div className="mt-1 h-[4px] bg-green-700" />
              </div>
            </div>
          </div>

          {/* Low stock banner */}
          <LowStockBanner/>
          {/* <LowStockBanner /> */}
        </section>
        {/* What's Included - Payment */}
        <div className="px-2 md:px-0">
          <Card className="max-w-xl m-auto px-2 p-4 md:pt-4 pb-2 md:pb-3 bg-secondary/50 rounded-sm border-2 border-primary/30 md:px-8">
            <section className="w-full">
              <div className="mx-auto md:px-0">
                {/* Top content */}
                <div className="flex flex-wrap md:flex-row items-start gap-3 lg:gap-3">
                  {/* Vial image */}
                  <div className="flex-shrink-0 flex justify-center md:justify-start">
                    <img
                      src={
                        selectedFinalMedication == "semaglutide"
                          ? semaglutideImage
                          : tirzepatideImage
                      }
                      alt="Tirzepatide Vial"
                      className="h-36 w-auto md:h-36 object-contain"
                    />
                  </div>

                  {/* Center text */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center justify-between">
                      <h2 className="flex text-xl md:text-xl font-bold text-slate-900">
                        {productData.name}
                      </h2>

                      {/* Price per day */}
                      <div className="flex-shrink-0 text-right">
                        <p className="text-xl font-bold text-slate-900 leading-none">
                          {/* ${calculateFinalPrice().subtotal} */} $
                          {getPricePerDay()}
                          <span className="text-[11px] md:text-xs text-slate-900 mt-1">
                            /day
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Center text */}
                    <div className="flex-1 text-left">
                      <p className="text-[11px] md:text-xs text-slate-500 leading-snug">
                        {/* {productData.description} */}
                        {productData.plans[selectedPlanType].shippingInterval}
                      </p>

                      {/* Top divider */}
                      <div className="h-px w-full bg-slate-200 my-2 md:my-2" />
                      {/* Line items */}
                      <div>
                        <div className="w-full flex items-center justify-between text-xs">
                          <span className="capitalize">
                            {selectedPlanType} Plan
                          </span>
                          <span className="text-slate-600">
                            ${calculateFinalPrice().subtotal}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span>Discount</span>
                          <span className="font-semibold text-green-700">
                            INCLUDED
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span>Online Clinician Visit</span>
                          <span className="text-slate-500">
                            <span className="line-through mr-1">$49.00</span>
                            <span className="font-semibold text-green-700">
                              INCLUDED
                            </span>
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span>Shipping 1-5 days from approval</span>
                          <span className="text-slate-500">
                            <span className="line-through mr-1">$19.99</span>
                            <span className="font-semibold text-green-700">
                              INCLUDED
                            </span>
                          </span>
                        </div>
                        {/* 
                        <div  className="flex items-center justify-start text-xs text-slate-500">
                          <p>This is a compounded medication. 
                            <br/>It is not FDA-approved. Prepared by Manifest Pharmacy</p>
                        </div> */}

                        {appliedCoupon && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold">Coupon activated</span>
                            <span className="font-bold text-green-700">
                              {appliedCoupon &&
                                appliedCoupon.discount_percent &&
                                parseFloat(appliedCoupon.discount_percent) >
                                  0 && <>-{appliedCoupon.discount_percent}%</>}
                              {appliedCoupon &&
                                appliedCoupon.discount_amount &&
                                parseFloat(appliedCoupon.discount_amount) >
                                  0 && <>-${appliedCoupon.discount_amount}</>}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* Povs Section */}
            <div className="space-y-1">
              <section className="w-full">
                <div className=" text-slate-800 text-sm md:text-sm">
                  {/* Middle divider */}
                  <div className="h-px w-full bg-slate-200 my-2 md:my-2" />

                  {/* Total Due */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl md:text-xl font-bold text-slate-900">
                        Total Due
                      </p>
                    </div>
                    <div className="text-right leading-1">
                      <p className="text-xl md:text-xl font-bold text-slate-900">
                        ${calculateFinalPrice().total}
                      </p>
                      {/* <p className="text-[11px] md:text-xs text-slate-500">
                            $7.21/day
                          </p> */}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </Card>
        </div>
        {/* Payment */}
        <div className="w-full max-w-xl m-auto px-2 md:px-0 pt-4">
          <div className="mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              &nbsp;Payment Details
            </h1>
            <p className="text-sm md:text-base text-slate-900">
              &nbsp;&nbsp;Secure checkout • SSL encrypted
            </p>
          </div>
          <Card className="p-4 md:p-4 border-2 md:border-2 border-y-2 border-x-2 md:border-x-2 border-primary/30 bg-secondary/50 rounded-xl md:rounded-xl">
            <div>
              {/* <StripeCheckout></StripeCheckout> */}
              <StripeCheckoutSetUpIntent></StripeCheckoutSetUpIntent>
            </div>
          </Card>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-700 pt-2 md:pt-3">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>

            <span className="font-medium">
              Secured by 256-bit SSL encryption
            </span>
          </div>

          {/* Terms */}
          <p className="text-xs text-slate-700 text-center leading-5 pt-2 px-2">
            <span className="font-semibold underline underline-offset-2">
              Your card will only be charged if a licensed provider approves
              your prescription.
            </span>
            <br />
            By completing checkout, you agree to our{" "}
            <a
              href="/termsofservice"
              className="font-semibold underline underline-offset-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
              target="_blank"
            >
              Terms
            </a>{" "}
            and authorize recurring payments according to your selected plan.
          </p>
        </div>
      </div>
      <CheckoutFooter />
    </main>
  );
};

export default Payment;
