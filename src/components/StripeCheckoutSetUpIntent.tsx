// CheckoutForm.js
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useStripe, useElements, PaymentElement, Elements, CardElement } from '@stripe/react-stripe-js';
import { loadStripe, StripeElementsOptions, StripePaymentElementOptions } from '@stripe/stripe-js';
import { Button } from './ui/button';
import secureCreditCard from "../assets/secure-credit-card.png";
import { useQuestionnaire } from '@/context/QuestionnaireContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProduct } from '@/context/ProductContext';
import { useProductServerApi } from '@/context/ProductServerApiContext';

declare let gtag: Function;

// const stripePromise = loadStripe('pk_test_51SP0DXPJZ4it8r6dwCatcyo3mfmfyHXtArtKQN0BQUyOdO04rzkbpJk69nlLGfkkFw18JFHtYUQ6css39wJWxSFV00WPhwQerD');
//@ts-ignore
const stripe = Stripe(import.meta.env.VITE_STRIPE_PK);

const CheckoutShimmerLoader = () => (<div className="mx-auto w-full rounded-md p-0 relative">
    <div className="flex animate-pulse space-x-4 absolute right-0 left-0">
        <div className="flex-1 space-y-6 py-1">

            <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-1 h-16 rounded bg-white shadow-sm border border-blue-100 shadow-blue-100">
                        <div className="col-span-1 w-10 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                        <div className="col-span-1 w-20 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                    </div>
                    <div className="col-span-1 h-16 rounded bg-white shadow-sm border border-blue-100 shadow-blue-100">
                        <div className="col-span-1 w-10 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                        <div className="col-span-1 w-20 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                    </div>
                </div>
                <div className="col-span-1 w-20 h-4 my-3 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                <div className="col-span-1 h-12 rounded bg-white shadow-sm border border-blue-100 shadow-blue-100">
                    <div className="col-span-1 w-20 h-5 my-3 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                </div>
                <div className="col-span-1 w-12 h-4 my-3 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-1 h-10 rounded bg-white shadow-sm border border-blue-100 shadow-blue-100">
                        <div className="col-span-1 w-12 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                    </div>
                    <div className="col-span-1 h-10 rounded bg-white shadow-sm border border-blue-100 shadow-blue-100">
                        <div className="col-span-1 w-12 h-5 my-2 rounded bg-gradient-to-r from-white via-blue-100 to-white"></div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</div>)

export const StripeCheckoutSetUpIntent = () => {

    const { search } = useLocation();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>();
    const [customerId, setCustomerId] = useState<string>();
    const [token, setToken] = useState<string>();
    const [resetKey, setResetKey] = useState(0);
    const [nextClientSecret, setNextClientSecret] = useState<string | null>(null);
    const elementsRef = useRef<any>(null);
    const paymentElementRef = useRef<any>(null);

    const {
        firstName,
        lastName,
        phone,
        email,
        state,
        addressLine1,
        city,
        zipCode,
        billingAddressLine1,
        billingCity,
        billingState,
        billingZipCode,
        addressLine2,
        billingAddressLine2,
    } = useQuestionnaire();

    const {
        getProductByPlan,
        selectedPlanType,
        selectedFinalMedication,
        productDescription,
        appliedCoupon,
        getCurrentPlan
    } = useProduct();

    const selectedPlanRef = useRef(selectedPlanType);
    const selectedFinalMedicationRef = useRef(selectedFinalMedication);
    const productDescriptionRef = useRef(productDescription);
    const appliedCouponRef = useRef(appliedCoupon);

    useEffect(() => {
        selectedPlanRef.current = selectedPlanType;
        selectedFinalMedicationRef.current = selectedFinalMedication;
        productDescriptionRef.current = productDescription;
        appliedCouponRef.current = appliedCoupon;
    }, [selectedPlanType, selectedFinalMedication, productDescription, appliedCoupon]);

    const productServerApi = useProductServerApi();

    const createSetupIntent = useCallback(() => {

        return fetch(`${import.meta.env.VITE_PRODUCT_SERVER_API}/api/stripe/subscription/create-setup-intent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Declare the body type
                ...((localStorage.getItem('token') || token) && { 'Authorization': `Bearer ${localStorage.getItem('token') || token}` }),
                'full-referer': window.location.href
            },
            body: JSON.stringify({
                "customer": {
                    "email": email,
                    "name": `${firstName} ${lastName}`,
                    "phone": phone,
                    "shipping": {
                        "address": {
                            "city": city,
                            "country": "US",
                            "line1": addressLine1,
                            "line2": addressLine2,
                            "postal_code": zipCode,
                            "state": state
                        }
                    },
                    "address": {
                        "city": billingCity || city,
                        "country": "US",
                        "line1": billingAddressLine1 || addressLine1,
                        "line2": billingAddressLine2 || addressLine2,
                        "postal_code": billingZipCode || zipCode,
                        "state": billingState || state
                    }
                }
            })
        });
    }, [email, firstName, lastName, city, addressLine1, zipCode, state, billingCity, billingAddressLine1, billingZipCode, billingState, token]);

    const handleFormSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        
        if (!stripe || !elementsRef.current) {
            return;
        }

        setIsSubmitting(true);

        // gtag event card_submitted
        if (typeof gtag === 'function') {
             gtag("event", "card_submitted");
        }

        const elements = elementsRef.current;

        const { setupIntent, error } = await stripe.confirmSetup({
            elements,
            confirmParams: {
                return_url: `${window.location.protocol}//${window.location.host}/thank-you${search}`,
                payment_method_data: {
                    billing_details: {
                        "email": email,
                        "name": `${firstName} ${lastName}`,
                        phone: phone,
                        address: {
                            "city": billingCity || city,
                            "country": "US",
                            "line1": billingAddressLine1 || addressLine1,
                            "postal_code": billingZipCode || zipCode,
                            "state": billingState || state
                        },
                    },
                },
            },
            redirect: 'if_required',
        });

        if (error) {
            const messageContainer = document.querySelector('#error-message');
            if(messageContainer) messageContainer.textContent = error.message || "An error occurred";
            setIsSubmitting(false);

            productServerApi.sendEvent(3);
            // gtag event card_failed
            if (typeof gtag === 'function') {
                gtag("event", "card_failed");
            }
        } else {
             // Success: Save to backend
             // Use refs to get latest values
             const currentPlanType = selectedPlanRef.current;
             const currentMedication = selectedFinalMedicationRef.current;
             const currentProductDesc = productDescriptionRef.current;
             const currentCoupon = appliedCouponRef.current;

             // const product = getProductByPlan(currentPlanType, currentMedication)
             
             const planData = getCurrentPlan();
            //  const priceId = planData.phases[0].items[0].price;

             const currentToken = localStorage.getItem('token') || token;

             await fetch(`${import.meta.env.VITE_PRODUCT_SERVER_API}/api/stripe/subscription/save-payment-method`, {
                 method: 'POST',
                 headers: {
                     'Content-Type': 'application/json',
                     'Authorization': `Bearer ${currentToken}`
                 },
                 body: JSON.stringify({
                    customerId: customerId, // Use state customerId
                    payment_method: setupIntent.payment_method,
                    planId: planData.planId ?? '',
                    // priceId: priceId,
                    code: currentCoupon?.data?.code
                 }),
               }).then(res => res.json()).then(data => {
                    if(data.success){
                        localStorage.removeItem("token");
                        // localStorage.removeItem("orderData");
                        
                        const paymentIntentId = data.paymentIntentId;
                        
                        const searchParams = new URLSearchParams(search);
                        if(paymentIntentId && typeof paymentIntentId === 'string') {
                            searchParams.set('payment_intent', paymentIntentId);
                        }
                        
                        navigate(`/thank-you?${searchParams.toString()}`);
                    } else {

                         const messageContainer = document.querySelector('#error-message');
                         if(messageContainer) messageContainer.textContent = "Failed to save subscription. Resetting payment form...";
                         setIsSubmitting(false);
                         setClientSecret(undefined);
                         
                         // If backend returns a new clientSecret (e.g. for retry), use it.
                         if (data.clientSecret) {
                             setNextClientSecret(data.clientSecret);
                         } else {
                             setNextClientSecret(null);
                         }

                         setTimeout(() => {
                             setResetKey(prev => prev + 1);
                         }, 1500);
                    }
               }).catch(err => {
                    console.error(err);
                    const messageContainer = document.querySelector('#error-message');
                    if(messageContainer) messageContainer.textContent = "An error occurred. Resetting payment form...";
                    setIsSubmitting(false);
                    setClientSecret(undefined);
                    setNextClientSecret(null);
                    setTimeout(() => {
                        setResetKey(prev => prev + 1);
                    }, 1500);
               });
        }
    };

    useEffect(() => {
        let isMounted = true;
        
        // Cleanup function to unmount previous element
        if (paymentElementRef.current) {
            try {
                 paymentElementRef.current.unmount();
            } catch (e) {
                console.warn("Failed to unmount payment element", e);
            }
            paymentElementRef.current = null;
        }
        elementsRef.current = null;

        const initializeStripe = async () => {
             let currentClientSecret = nextClientSecret;
             let currentToken = token;
             
             if (!currentClientSecret) {
                try {
                    const res = await createSetupIntent().then(r => r.json());
                    if (!isMounted) return;

                    if(res.customerId){
                        setCustomerId(res.customerId);
                    }
                    
                    if (res.token) {
                        setToken(res.token);
                        currentToken = res.token;
                        localStorage.setItem('token', res.token);
                    }
                    currentClientSecret = res.clientSecret;
                } catch (err) {
                    console.error("Error creating setup intent", err);
                    return;
                }
             } else {
                 // Reset nextClientSecret so it's not reused if we reset again without one
                 setNextClientSecret(null);
             }

             if (!currentClientSecret || !isMounted) return;

             const options: StripeElementsOptions = {
                clientSecret: currentClientSecret,
                loader: 'always',
                // Fully customizable with appearance API.
                appearance: {/*...*/ },
            };

            // Set up Stripe.js and Elements to use in the payment form, passing the client secret obtained in step 5
            const elements = stripe.elements(options);
            elementsRef.current = elements;

            const paymentElementOptions: StripePaymentElementOptions = {
                fields: {
                    billingDetails: 'never'
                },
                layout: "tabs",
            };

            // Create and mount the Payment Element
            const paymentElement = elements.create('payment', paymentElementOptions);
            paymentElementRef.current = paymentElement;
            paymentElement.mount('#payment-element');

            // wait for ready
            paymentElement.on('ready', (event) => {
                console.log('Payment Element is ready!');
                setClientSecret(currentClientSecret);
            });
        };

        initializeStripe();

            return () => {
                isMounted = false;
                if (paymentElementRef.current) {
                    try {
                        paymentElementRef.current.unmount();
                    } catch (e) {
                        // ignore
                    }
                }
            };
    }, [resetKey])

    return (<div >
        <form id="payment-form" onSubmit={handleFormSubmit}>
            <div style={{ minHeight: '250px' }} >

                {!clientSecret && <CheckoutShimmerLoader></CheckoutShimmerLoader>}
                <div id="payment-element" >
                </div>

            </div>
            <img
                className="mt-4 mb-4 block m-auto"
                src={secureCreditCard}
                alt="Secure Credit Card"
            />
            {/* Submit Button */}
            <div className="pt-0">
                <Button
                    id="submit"
                    variant="checkout"
                    size="lg"
                    disabled={!clientSecret || isSubmitting}
                >
                    {/* Shine Effect */}
                    <span className="absolute inset-0 pointer-events-none animate-shine bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]"></span>

                    {isSubmitting ? "Processing..." : "Complete Secure Checkout"}
                </Button>
            </div>
            {/* <button >Subscribe</button> */}
            <div className="text-red-500 text-sm mt-2 text-center" id="error-message">
            </div>
        </form>
    </div>
    )
}

export default StripeCheckoutSetUpIntent;