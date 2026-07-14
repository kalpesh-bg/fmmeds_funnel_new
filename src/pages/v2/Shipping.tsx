import CheckOutHeader from "@/components/CheckOutHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import LowStockBanner from "@/components/LowStockBanner";
import { useQuestionnaire } from "@/context/QuestionnaireContext";
import { Checkbox } from "@radix-ui/react-checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import PromoTopBar from "@/components/PromoTopBar";
import CheckoutFooter from "../questions/checkout-footer";
import fedExIcon from "../../assets/fedex_icon.svg";
import { useProductServerApi } from "@/context/ProductServerApiContext";
import { useToast } from "@/hooks/use-toast";
import { useProduct } from "@/context/ProductContext";

const Shipping = () => {
  // Refs for Google Maps Autocomplete
  const shippingAddressRef = useRef<HTMLInputElement>(null);
  const billingAddressRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [statesList, setStatesList] = useState<
    Array<{ name: string; state_code: string }>
  >([]);
  const [checkingMemberPrice, setCheckingMemberPrice] = useState(false);
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false);

  // Store autocomplete instances to prevent duplicates
  const shippingAutocompleteRef = useRef<any>(null);
  const billingAutocompleteRef = useRef<any>(null);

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
    ...questionnaire
  } = useQuestionnaire();

  const {getCurrentPlan, appliedCoupon} = useProduct();

  const navigate = useNavigate();
  const { search } = useLocation();
  const productServerApi = useProductServerApi();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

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

  useEffect(() => {
    fetchStates();
  }, []);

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

  // Re-initialize autocomplete when billing address section is toggled
  useEffect(() => {
    if (isGoogleMapsLoaded) {
      const timer = setTimeout(() => {
        initializeAutocomplete();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [differentBilling, isGoogleMapsLoaded]);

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

  const handleSubmit = () => {

    if(!validateForm()) return;
    
    // signup user using server api hook and then navigate to payment page
    setIsLoading(true);

    productServerApi.signup({
      email,
      firstName,
      lastName,
      phone,
      preSelectedPlanId: getCurrentPlan().planId,
      shipping: {
        "address": {
          "city": city,
          "country": "US",
          "line1": addressLine1,
          "line2": addressLine2,
          "postal_code": zipCode,
          "state": state
        }
      },
      billing: {
        "address": {
          "city": billingCity || city,
          "country": "US",
          "line1": billingAddressLine1 || addressLine1,
          "line2": billingAddressLine2 || addressLine2,
          "postal_code": billingZipCode || zipCode,
          "state": billingState || state
        }
      }
    }).then(({ token, redirect }) => {
      localStorage.setItem("token", token);
      (window as any).location = `${redirect}&${search.replace("?", "")}&${appliedCoupon?.data?.code ? `coupon=${appliedCoupon.data.code}` : ""}`;
    }).catch((err) => {
      console.error("Signup failed:", err);
      toast({
          title: "Signup failed",
          description: err.message || "Signup failed. Please try again.",
          variant: "destructive",
        });
    }).finally(() => {
      setIsLoading(false);
    });

  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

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

  return (
    <>
      {/* Second page - Shipping*/}
      <CheckOutHeader />

      <main
        id="main-content"
        role="main"
        className="max-w-xl m-auto py-2 px-2 md:px-2 py-4"
      >
        <section className="w-full">
          {/* Checkout Steps */}
          <div className="mx-auto mb-2 md:mb-3">
            <div className="flex items-center justify-between text-xs md:text-sm font-semibold">
              {/* Approval */}
              <div className="flex-1 text-center">
                <p className="text-[#008F5C]">Approval</p>
                <div className="mt-1 h-[4px] bg-[#008F5C]" />
              </div>

              {/* Shipping */}
              <div className="flex-1 text-center">
                <p className="text-[#008F5C]">Shipping</p>
                <div className="mt-1 h-[4px] bg-[#008F5C]" />
              </div>

              {/* Payment (inactive) */}
              <div className="flex-1 text-center">
                <p className="text-slate-700">Payment</p>
                <div className="mt-1 h-[4px] bg-slate-200" />
              </div>
            </div>
          </div>

          {/* Low stock banner */}
          <LowStockBanner />
        </section>

        <h3 className="text-3xl font-bold text-slate-900 ms-2">
          Shipping Address
        </h3>
        <Card className="mt-4 p-4 md:p-4 border-2 md:border-2 border-y-2 border-x-2 md:border-x-2 border-primary/30 bg-secondary/50 rounded-xl md:rounded-xl">
          <div className="pt-2 space-y-1">
            <div>
              <Label
                htmlFor="addressLine1"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                Street Address
              </Label>
              <Input
                ref={shippingAddressRef}
                id="addressLine1"
                placeholder="Enter your address"
                value={addressLine1}
                onChange={(e) => {
                  setAddressLine1(e.target.value);
                  if (errors.addressLine1) {
                    setErrors((prev) => ({ ...prev, addressLine1: "" }));
                  }
                }}
                className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.addressLine1 ? "border-red-500" : ""
                  }`}
              />
              {errors.addressLine1 && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.addressLine1}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="addressLine2"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                Apartment, Suite, etc. (Optional)
              </Label>
              <Input
                id="addressLine2"
                placeholder="Apt 4B"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                className="h-14 text-base focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="city"
                  className="text-base font-medium mb-1 block text-slate-900 ms-2"
                >
                  City
                </Label>
                <Input
                  id="city"
                  placeholder="New York"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city) {
                      setErrors((prev) => ({ ...prev, city: "" }));
                    }
                  }}
                  className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.city ? "border-red-500" : ""
                    }`}
                />
                {errors.city && (
                  <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="state"
                  className="text-base font-medium mb-1 block text-slate-900 ms-2"
                >
                  State
                </Label>
                <Select
                  value={state}
                  onValueChange={(value) => {
                    setState(value);
                    if (errors.state) {
                      setErrors((prev) => ({ ...prev, state: "" }));
                    }
                  }}
                >
                  <SelectTrigger
                    className={`h-14 text-base ${errors.state ? "border-red-500" : ""
                      }`}
                  >
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {statesList.map((usState) => (
                      <SelectItem
                        key={usState.state_code}
                        value={usState.state_code}
                        className="text-base py-2"
                      >
                        {usState.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.state && (
                  <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                )}
              </div>
            </div>

            <div>
              <Label
                htmlFor="zipCode"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                ZIP Code
              </Label>
              <Input
                id="zipCode"
                placeholder="10001"
                value={zipCode}
                onChange={(e) => {
                  setZipCode(e.target.value.replace(/\D/g, ""));
                  if (errors.zipCode) {
                    setErrors((prev) => ({ ...prev, zipCode: "" }));
                  }
                }}
                maxLength={5}
                className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.zipCode ? "border-red-500" : ""
                  }`}
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>
              )}
            </div>
          </div>
          {/* Different Billing Address Checkbox */}
          <div className="pt-4 flex items-center space-x-3">
            <Checkbox
              id="differentBilling"
              checked={differentBilling}
              onCheckedChange={(checked) =>
                setDifferentBilling(checked as boolean)
              }
              className="h-0 w-0"
            />
            <Label
              htmlFor="differentBilling"
              className="text-base font-medium cursor-pointer text-slate-600"
            >
              Use different billing address
            </Label>
          </div>
        </Card>


        {/* Billing Address (conditional) */}
        {differentBilling && (
          <div className="pt-2 mt-4 p-4 md:p-4 border-2 md:border-2 border-y-2 border-x-2 md:border-x-2 border-primary/30 bg-secondary/50 rounded-xl md:rounded-xl">
            <h3 className="text-base font-extrabold pt-1 text-slate-900 ms-2">
              Billing Address
            </h3>

            <div>
              <Label
                htmlFor="billingAddressLine1"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                Street Address
              </Label>
              <Input
                ref={billingAddressRef}
                id="billingAddressLine1"
                placeholder="Enter your address"
                value={billingAddressLine1}
                onChange={(e) => {
                  setBillingAddressLine1(e.target.value);
                  if (errors.billingAddressLine1) {
                    setErrors((prev) => ({
                      ...prev,
                      billingAddressLine1: "",
                    }));
                  }
                }}
                className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.billingAddressLine1 ? "border-red-500" : ""
                  }`}
              />
              {errors.billingAddressLine1 && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.billingAddressLine1}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="billingAddressLine2"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                Apartment, Suite, etc. (Optional)
              </Label>
              <Input
                id="billingAddressLine2"
                placeholder="Apt 4B"
                value={billingAddressLine2}
                onChange={(e) => setBillingAddressLine2(e.target.value)}
                className="h-14 text-base focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="billingCity"
                  className="text-base font-medium mb-1 block text-slate-900 ms-2"
                >
                  City
                </Label>
                <Input
                  id="billingCity"
                  placeholder="New York"
                  value={billingCity}
                  onChange={(e) => {
                    setBillingCity(e.target.value);
                    if (errors.billingCity) {
                      setErrors((prev) => ({
                        ...prev,
                        billingCity: "",
                      }));
                    }
                  }}
                  className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.billingCity ? "border-red-500" : ""
                    }`}
                />
                {errors.billingCity && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.billingCity}
                  </p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="billingState"
                  className="text-base font-medium mb-1 block text-slate-900 ms-2"
                >
                  State
                </Label>
                <Select
                  value={billingState}
                  onValueChange={(value) => {
                    setBillingState(value);
                    if (errors.billingState) {
                      setErrors((prev) => ({
                        ...prev,
                        billingState: "",
                      }));
                    }
                  }}
                >
                  <SelectTrigger
                    className={`h-14 text-base ${errors.billingState ? "border-red-500" : ""
                      }`}
                  >
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[300px]">
                    {statesList.map((usState) => (
                      <SelectItem
                        key={usState.state_code}
                        value={usState.state_code}
                        className="text-base py-2"
                      >
                        {usState.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.billingState && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.billingState}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label
                htmlFor="billingZipCode"
                className="text-base font-medium mb-1 block text-slate-900 ms-2"
              >
                ZIP Code
              </Label>
              <Input
                id="billingZipCode"
                placeholder="10001"
                value={billingZipCode}
                onChange={(e) => {
                  setBillingZipCode(e.target.value.replace(/\D/g, ""));
                  if (errors.billingZipCode) {
                    setErrors((prev) => ({
                      ...prev,
                      billingZipCode: "",
                    }));
                  }
                }}
                maxLength={5}
                className={`h-14 text-base focus:ring-2 focus:ring-primary/20 ${errors.billingZipCode ? "border-red-500" : ""
                  }`}
              />
              {errors.billingZipCode && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.billingZipCode}
                </p>
              )}
            </div>
          </div>
        )}
        {/* Delivery */}
        <div className="py-4">
          {/* FedEx line */}
          <div className="pb-2 flex justify-center items-center gap-1 text-xs md:text-sm">
            <img
              src={fedExIcon}
              alt="Fedex Icon"
              className="h-50 w-auto md:h-50 object-contain"
            />
            <span className="text-slate-900 mr-1">Express Delivery</span>
          </div>
          {/* estimated delivery */}
          <div>
            <p className="text-center gap-1 text-xs md:text-sm">
              All approved orders are processed within 24 hours. Total estimated
              delivery time is 1-5 business days from prescription
              approval.{" "}
            </p>

          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            variant="checkoutShipping"
            type="button"
            size="lg"
            disabled={isLoading}
            onClick={handleSubmit}
          >
            {/* continuous glossy shine */}
            <span
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none animate-shine
                                    bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)]
                                    bg-[length:200%_100%]"
            ></span>
            {isLoading ? 'Processing...' : 'Continue to Checkout →'}
          </Button>
        </div>
      </main>
      <CheckoutFooter />
    </>
  );
};

export default Shipping;
