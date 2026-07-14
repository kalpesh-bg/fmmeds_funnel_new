import CheckOutHeader from "@/components/CheckOutHeader";
import LowStockBanner from "@/components/LowStockBanner";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import semaglutideImage from "@/assets/semaglutide-fmmeds-bottle-noShadow.png";
import tirzepatideImage from "@/assets/trizepatide-fmmeds-bottle-noShadow.png";
import StripeCheckoutSetUpIntent from "@/components/v2/StripeCheckoutSetUpIntent";
import { useProduct } from "@/context/ProductContext";
import CheckoutFooter from "../questions/checkout-footer";
import {
  StripePlan,
  useProductServerApi,
} from "@/context/ProductServerApiContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import priceTagIcon from "@/assets/coupon-icon.svg";

import giftIcon from "@/assets/gift_icon.png";

import includesIcon1 from "@/assets/includes_icon_1.png";
import includesIcon2 from "@/assets/includes_icon_2.png";
import includesIcon3 from "@/assets/includes_icon_3.png";
import includesIcon4 from "@/assets/includes_icon_4.png";

import fedExIcon from "@/assets/fedex_icon.svg";

const Payment = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const productServerApi = useProductServerApi();

  const { toast } = useToast();

  const {
    getPricePerDay,
    appliedCoupon,
    setAppliedCoupon,
    calculateFinalPrice,
    selectedFinalMedication,
    setSelectedFinalMedication,
    selectedPlanType,
    setSelectedPlanType,
    productDescription,
    getCurrentPlan,
    setCurrentPlan,
    getTotalSavings,
    checkCouponCode
  } = useProduct();

  const [productData, setProductData] = useState<StripePlan>(null);
  // const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [showCoupon, setShowCoupon] = useState(!!appliedCoupon);
  const [couponCode, setCouponCode] = useState(appliedCoupon?.data?.code || "");
  const [checkingCoupon, setCheckingCoupon] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );

  // const [productData, setProductData] = useState(
  //   productDescription[selectedFinalMedication],
  // );

  // Refs for Google Maps Autocomplete

  // Store autocomplete instances to prevent duplicates

  // Helper function to convert full state name to state code

  // Populate form fields from questionnaire data
  // useEffect(() => {
  //   // State will be set in another useEffect after statesList loads

  //   if (!selectedFinalMedication) {
  //     navigate("/questionnaire" + search);
  //   } else {
  //     setProductData(productDescription[selectedFinalMedication]);
  //   }
  // }, [selectedFinalMedication]);

  // Scroll to top when component mounts and fetch states
  useEffect(() => {
    window.scrollTo(0, 0);

    if (window.location.host == "localhost:8080") {
      (window as any).nav = navigate;
    }

    // reset order data
    localStorage.setItem("orderData", "");

    // get plan by planId query param
    const planId = new URLSearchParams(search).get("planId");
    if (planId) {
      productServerApi.getPlan(planId).then((plan) => {

        const planEntry: any = [
          ...Object.entries(productDescription.semaglutide.plans),
          ...Object.entries(productDescription.tirzepatide.plans),
        ].find(([k, p]: any) => p.planId === plan._id);
        const [planKey, pricingPlan] = planEntry ?? [];
        if (pricingPlan) {
          setCurrentPlan(pricingPlan);
          setSelectedPlanType(planKey);
          setSelectedFinalMedication(plan.productName == 'Semaglutide' ? 'semaglutide' : 'tirzepatide');
        }
        // Do something with the fetched plan
        setProductData(plan);
      });
    }

    // get coupon code from query param
    const couponCodeParam = new URLSearchParams(search).get("coupon");
    if (couponCodeParam) {
      // get coupon from api and validate
      productServerApi
        .getCoupon(couponCodeParam, planId)
        .then((coupon) => {
          setAppliedCoupon({
            data: {
              code: coupon.id,
            },
            discount_amount: coupon.amount_off / 100,
          });
        })
        .catch((err) => {
          console.error("Failed to fetch coupon:", err);
        });
    }
  }, []);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code");
      return;
    }

    setCheckingCoupon(true);
    setCouponError("");

    const result = await checkCouponCode(couponCode);

    if (result.success) {
      toast({
        title: "Coupon Applied!",
        description: `Your coupon has been successfully applied.`,
      });
    } else {
      setCouponError(result.message || "Invalid coupon code");
    }

    setCheckingCoupon(false);
  };

  // Parse address components from Google Places

  // Clean address to get only street address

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

  //Date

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
          <LowStockBanner />
          {/* <LowStockBanner /> */}
        </section>
        {/* What's Included - Payment */}
        <div className="px-2 md:px-0">
          <Card className="max-w-xl m-auto px-2 p-4 md:pt-4 pb-2 md:pb-4 bg-secondary/50 rounded-sm border-2 border-primary/30 md:px-8">
            <section className="w-full">
              <div className="mx-auto md:px-0">
                {/* Top content */}
                <div className="flex flex-wrap md:flex-row items-center gap-5 lg:gap-5">
                  {/* Vial image */}
                  <div className="flex-shrink-0 flex justify-center md:justify-start">
                    <img
                      src={
                        productData.name.includes("semaglutide")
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
                        {productData.productName}
                      </h2>

                      {/* Price per day */}
                      <div className="flex-shrink-0 text-right">
                        <p className="text-xl font-bold text-slate-900 leading-none">
                          {/* ${calculateFinalPrice().subtotal} */} $
                          {(
                            productData.regularInstallment.amount /
                            productData.regularInstallment.totalInstallments /
                            30
                          ).toFixed(2)}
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
                        {productData.shippingInterval}
                      </p>

                      {/* Top divider */}
                      <div className="h-px w-full bg-slate-200 my-2 md:my-2" />
                      {/* Line items */}

                      <div className="flex flex-col gap-1">
                        <div className="w-full flex items-center justify-between text-xs">
                          <span className="capitalize">
                            {productData.title}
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
            {getTotalSavings(selectedPlanType) > 0 && <div className="mt-3 rounded-[6px] border border-primary bg-sky-50 px-4 py-2 flex items-center justify-between text-[11px] md:text-xs text-primary">
              <div className="flex items-center gap-2 green-700">
                <img
                  src={priceTagIcon}
                  alt="Price Tag Icon"
                  className="h-4 w-auto md:h-4 object-contain"
                />
                <span>
                  You saved{" "}
                  <span className="font-semibold text-primary">
                    ${getTotalSavings(selectedPlanType)} on your order
                  </span>
                </span>
              </div>
            </div> }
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

                  {showCoupon ? (
                    <div className="mt-2">
                      {
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <Input
                              placeholder="Enter coupon code"
                              value={couponCode}
                              onChange={(e) => {
                                setCouponCode(e.target.value.toUpperCase());
                                setCouponError("");
                              }}
                              className="h-10 text-base flex-1"
                              disabled={
                                appliedCoupon || checkingCoupon || !showCoupon
                              }
                            />
                            <Button
                              onClick={handleApplyCoupon}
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
                        className="flex flex-row gap-1 items-center mt-1"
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

      {/* Benefits and Fedex */}
      <div className="w-full max-w-xl m-auto px-2 md:px-0 pt-4">
        {/* Benefits */}
        <section className="w-full mt-4">
          <div className="mx-auto max-w-xl rounded-[10px] bg-[#E5E8F8] px-4 md:px-6 py-4 md:py-4 shadow-sm">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4 md:mb-5">
              <p className="text-sm md:text-base font-medium text-slate-600">
                Your all-inclusive plan includes upgraded benefits:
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
                  <b>Private & Encrypted </b>- Your info stays protected.
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$129.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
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
                <div className="text-slate-700 line-through">$69.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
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
                <div className="text-slate-700 line-through">$49.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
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
                <div className="text-slate-700 line-through">$69.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>
            {/* Row 5 */}
            <div className="flex gap-4 items-center justify-between pb-2 pt-3 border-t border-[#d3d8ff]">
              <div className="flex items-center">
                <span className="text-xs md:text-sm text-slate-600">
                  All approved orders are processed within 24 hours. Total
                  estimated delivery time is 1-5 business days from prescription
                  approval.
                </span>
              </div>
              <div className="text-right text-xs md:text-sm">
                <div className="text-slate-700 line-through">$19.99</div>
                <div className="font-semibold text-green-700">INCLUDED</div>
              </div>
            </div>
          </div>
        </section>
        {/* FedEx line */}
        <div className="py-4 flex justify-center items-center gap-1 text-xs md:text-sm">
          <img
            src={fedExIcon}
            alt="Fedex Icon"
            className="h-50 w-auto md:h-50 object-contain"
          />
          <span className="text-slate-900 mr-1">Express Delivery</span>
        </div>
      </div>
      <CheckoutFooter />
    </main>
  );
};

export default Payment;
