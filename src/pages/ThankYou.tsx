import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Mail, FileText, UserCheck } from "lucide-react";
import fmmeds_logo from "@/assets/gettrim-logo.png";
import check_mark from "@/assets/check-mark-thank-you.svg";
import doctor from "@/assets/doctor-icon.svg";
import email_icon from "@/assets/email-icon.svg";
import shipping from "@/assets/shipping-icon.svg";
import { useQuestionnaire } from "@/context/QuestionnaireContext";
import { useProduct } from "@/context/ProductContext";
import { capitalizeFirstLetter, reverseStateMap, stateMap } from "@/lib/utils";
import CheckoutFooter from "./questions/checkout-footer";

declare let gtag: Function;

export type OrderData = {
  amount: number;
  date: string;
  email: string;
  orderId: string;
  productName: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: {
    /**
       * City/District/Suburb/Town/Village.
       */
    city: string | null;

    /**
     * 2-letter country code.
     */
    country: string | null;

    /**
     * Address line 1 (Street address/PO Box/Company name).
     */
    line1: string | null;

    /**
     * Address line 2 (Apartment/Suite/Unit/Building).
     */
    line2: string | null;

    /**
     * ZIP or postal code.
     */
    postal_code: string | null;

    /**
     * State/County/Province/Region.
     */
    state: string | null;
  };

};

const ThankYou = () => {
  const ONBOARDING_URL = "/onboarding.html";
  const REDIRECT_SECONDS = 15;
  // const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  const location = useLocation();
  const [searchParams] = useSearchParams();

  const { selectedFinalMedication } = useProduct();

  const [orderData, setOrderData] = useState<OrderData>(
    JSON.parse(localStorage.getItem("orderData") || "null"),
  );

  // redirect effect - starts the countdown only after orderData exists
  // useEffect(() => {
  //   if (!orderData) return;

  //   setSecondsLeft(15);

  //   const intervalId = window.setInterval(() => {
  //     setSecondsLeft((s) => Math.max(0, s - 1));
  //   }, 1000);

  //   const timeoutId = window.setTimeout(() => {
  //     window.location.assign("/onboarding.html"); // ✅ hard navigation
  //   }, 15000);

  //   return () => {
  //     window.clearInterval(intervalId);
  //     window.clearTimeout(timeoutId);
  //   };
  // }, [orderData]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const orderDate = new Date();
  const options: any = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const validatePaymentStatus = () => {
    const paymentIntentId = searchParams.get("payment_intent");
    const currentToken = searchParams.get('token') || localStorage.getItem('token');
    return fetch(
      `${import.meta.env.VITE_PRODUCT_SERVER_API}/api/stripe/subscription/payment-intent-status?paymentIntentId=${paymentIntentId}&origin=${encodeURIComponent(window.location.href)}`,
      {
        method: "GET",
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentToken}`
        },
        credentials: 'include',
        referrerPolicy: 'unsafe-url',
      }
    )
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        return res;
      });
  };

  useEffect(() => {
    // only if not fetched yet
    validatePaymentStatus()
      .then((res) => {
        if (res.orderId) {
          /**
             * store product data in local storage to avoid re-sending the request each time
             */
          localStorage.setItem('orderData', JSON.stringify(res));
          // update state
          setOrderData(res);

          gtag("event", "card_success", {
            transaction_id: searchParams.get('payment_intent'),
          });

        }
      });

  }, []);

  return (
    <main
      id="main-content"
      role="main"
      className="min-h-screen bg-white py-6 md:py-4 px-0 md:px-4 relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-xl relative z-10 px-0 md:px-4">
        {/* Logo */}
        <div className="flex justify-center mb-4 md:mb-4 px-4 md:px-0">
          <img
            src={fmmeds_logo}
            alt="fmmeds Logo"
            className="h-7 md:h-7 object-contain"
          />
        </div>

        {/* Thank You Card */}
        {orderData ? (
          <div className="min-h-screen flex flex-col items-center pt-1 pb-16">
            {/* Card */}
            <main className="relative mt-8 w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200">
              {/* Floating Image Badge */}
              <div className="absolute left-1/2 -top-8 -translate-x-1/2">
                <img
                  src={check_mark}
                  alt="Order Success"
                  className="w-13 h-13 object-contain"
                />
              </div>

              {/* Top gradient header */}
              <div className="rounded-t-3xl bg-gradient-to-r from-[#062088] to-[#2B35C5] px-8 pt-12 pb-8 text-center text-white">
                <h1 className="text-2xl md:text-3xl font-bold">
                  Thank you for your order!
                </h1>
                <p className="mt-2 text-sm md:text-base text-blue-100">
                  Your order has been received
                </p>

                {/* Order number pill */}
                <div className="rounded-full bg-white px-4 py-1 mt-2 inline-flex items-center justify-center">
                  <span className="mr-2 text-xs md:text-sm text-gray-900">
                    Order Number:
                  </span>
                  <span className="text-base md:text-md font-semibold text-[#062088] shadow-sm">
                    #{orderData.orderId}
                  </span>
                </div>

                <p className="mt-2 text-[11px] md:text-sm text-blue-100">
                  An email confirmation has been sent to{" "}
                  <span className="font-medium">{orderData.email}</span>
                </p>
              </div>

              {/* Order details */}
              <section className="px-8 py-6 text-xs md:text-sm text-slate-700">
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Date</span>
                  <span>
                    {new Date(orderData.date).toLocaleDateString(
                      "default",
                      options,
                    )}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">E-mail</span>
                  <span>{orderData.email}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Total</span>
                  <span>${orderData.amount}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Purchased plan</span>
                  <span>{orderData.productName}</span>
                </div>
              </section>

              <div className="mt-4 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const url = `https://www.fm-meds.com/onboarding.html?usState=${orderData.address.state} (${stateMap[orderData.address.state]})&fullName[first]=${orderData.firstName}&fullName[last]=${orderData.lastName}&dob[day]=&dob[month]=&dob[year]=&email=${orderData.email}&phoneNumber=${orderData.phone}&sex=&height_fi_feet=&height_fi_inches=&weight_lbs=&goal_weight=&address[city]=${orderData.address.city}&address[postal]=${orderData.address.postal_code}&address[addr_line1]=${orderData.address.line1},${orderData.address.line2}&med=${capitalizeFirstLetter(orderData.productName).slice(0, 1)}`;

                    window.location.assign(url);
                  }}
                  className="
                                max-w-[550px] px-6 py-5
                                relative overflow-hidden
                                inline-flex items-center justify-center
                                rounded-[2vw] md:rounded-[0.7vw] 
                                text-sm md:text-base font-semibold text-white
                                bg-gradient-to-r from-[#367AF5] to-[#58AAFF]
                                hover:from-from-[#367AF5] to-[#58AAFF]
                                shadow-md
                                transition-all "
                >
                  Continue to Onboarding
                  {/* continuous glossy shine */}
                  <span className="absolute inset-0 pointer-events-none animate-shine bg-[linear-gradient(110deg,transparent_35%,rgba(255,255,255,0.5)_50%,transparent_65%)] bg-[length:200%_100%]"></span>
                </button>

                {/* <p className="text-xs text-slate-500">
                  Redirecting automatically in{" "}
                  <span className="font-semibold">{secondsLeft}s</span>…
                </p> */}
              </div>

              {/* Next Steps */}
              <section className="px-8 pb-6 mt-5">
                <h2 className="mb-4 text-center text-sm md:text-2xl font-extrabold text-[#062088]">
                  Next Steps
                </h2>

                <div className="space-y-3 text-xs md:text-sm text-slate-700">
                  {/* Step 1 */}
                  <div className="step-card step-delay-1  min-h-24 flex items-center gap-5 rounded-2xl border border-[#d5d9f0] bg-[#f7f8ff] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[0.8vw] bg-gradient-to-r from-[#062088] to-[#2B35C5] text-white text-lg font-extrabold">
                      1
                    </div>
                    <div className="flex items-center justify-between gap-4 flex-1">
                      <div>
                        <p className="font-semibold text-slate-900">
                          Complete your medical intake
                        </p>
                        <p className="mt-1 text-[11px] md:text-xs text-slate-600">
                          Log in to your member portal and complete your medical
                          intake form.
                        </p>
                      </div>
                      <img
                        src={email_icon}
                        alt="Medical Intake"
                        className="h-6 w-6 md:h-7 md:w-7 flex-shrink-0"
                      />
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="step-card step-delay-2 min-h-24 flex items-center gap-5 rounded-2xl border border-[#d5d9f0] bg-[#f7f8ff] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[0.8vw] bg-gradient-to-r from-[#062088] to-[#2B35C5] text-white text-lg font-extrabold">
                      2
                    </div>
                    <div className="flex items-center justify-between gap-4 flex-1">
                      <div>
                        <p className="font-semibold text-slate-900">
                          Doctor review &amp; approval
                        </p>
                        <p className="mt-1 text-[11px] md:text-xs text-slate-600">
                          A physician licensed in your state will review your
                          medical intake and issue the prescription if eligible.
                        </p>
                      </div>
                      <img
                        src={doctor}
                        alt="Doctor Review"
                        className="h-6 w-6 md:h-7 md:w-7 flex-shrink-0"
                      />
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="step-card step-delay-3 min-h-24 flex items-center gap-5 rounded-2xl border border-[#d5d9f0] bg-[#f7f8ff] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[0.8vw] bg-gradient-to-r from-[#062088] to-[#2B35C5] text-white text-lg font-extrabold">
                      3
                    </div>
                    <div className="flex items-center justify-between gap-4 flex-1">
                      <div>
                        <p className="font-semibold text-slate-900">
                          Shipping &amp; tracking
                        </p>
                        <p className="mt-1 text-[11px] md:text-xs text-slate-600">
                          Shipment will be sent within one day of approval, and
                          we&apos;ll share tracking information once it&apos;s
                          on the way.
                        </p>
                      </div>
                      <img
                        src={shipping}
                        alt="Shipping and Tracking"
                        className="h-6 w-6 md:h-7 md:w-7 flex-shrink-0"
                      />
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="mt-6 h-px w-full bg-slate-200"></div>

                {/* Footer */}
                <div className="mt-4 pb-2 text-center text-[11px] md:text-xs text-slate-500">
                  <p>
                    <span className="font-bold">Questions?</span> Our support
                    team is here to help.
                  </p>
                  <p>Contact us at support@fmmeds.com</p>
                </div>
                {/* Animations for steps */}
                <style>{`
    @keyframes stepFadeUp {
      0% {
        opacity: 0;
        transform: translateY(12px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .step-card {
      opacity: 0;
      animation-name: stepFadeUp;
      animation-duration: 0.6s;
      animation-timing-function: ease-out;
      animation-fill-mode: forwards;
    }

    .step-delay-1 {
      animation-delay: 0.1s;
    }

    .step-delay-2 {
      animation-delay: 0.25s;
    }

    .step-delay-3 {
      animation-delay: 0.4s;
    }

    .step-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(15, 23, 42, 0.12);
      transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
    }
  `}</style>
              </section>
            </main>
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <div className="py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-500 border-t-transparent"></div>
            </div>
          </div>
        )}
      </div>
      <CheckoutFooter />
    </main>
  );
};

export default ThankYou;
