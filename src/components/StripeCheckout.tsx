// CheckoutForm.js
import React, { useState, useEffect, useCallback } from 'react';
import { useStripe, useElements, PaymentElement, Elements, CardElement } from '@stripe/react-stripe-js';
import { loadStripe, StripeElementsOptions, StripePaymentElementOptions } from '@stripe/stripe-js';
import { Button } from './ui/button';
import secureCreditCard from "../assets/secure-credit-card.png";
import { useQuestionnaire } from '@/context/QuestionnaireContext';
import { useLocation } from 'react-router-dom';
import { useProduct } from '@/context/ProductContext';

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

export const StripeCheckout = () => {

    const { search } = useLocation();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [clientSecret, setClientSecret] = useState<string>();
    // 1. Fetch the client secret from your backend server
    // useEffect(() => {
    //     fetch('/create-subscription-session', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //     })
    //         .then((res) => res.json())
    //         .then((data) => setClientSecret(data.clientSecret));
    // }, []);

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
        selectedPlanType,
        selectedFinalMedication,
        setSelectedFinalMedication,
        productDescription
    } = useProduct();

    const getSecretClient = useCallback(() => {

        const planData = productDescription[selectedFinalMedication].plans[selectedPlanType];

        const subscriptionPlanPhases = JSON.parse(JSON.stringify(planData.phases));
        // if coupon applied, apply it to the first phase
        if (appliedCoupon && appliedCoupon.data?.code) {

            subscriptionPlanPhases[0].discounts = [
                {
                    coupon: appliedCoupon.data.code
                }
            ]
        }

        return fetch(`${import.meta.env.VITE_PRODUCT_SERVER_API}/api/stripe/subscription/create-session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' // Declare the body type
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
                },
                "phases": subscriptionPlanPhases
            })
        });
    }, [appliedCoupon])

    useEffect(() => {

        getSecretClient()
            .then((res) => res.json())
            .then((res: any) => {

                const options: StripeElementsOptions = {
                    clientSecret: res.clientSecret,
                    loader: 'always',
                    // Fully customizable with appearance API.
                    appearance: {/*...*/ },
                };

                // Set up Stripe.js and Elements to use in the payment form, passing the client secret obtained in step 5
                const elements = stripe.elements(options);

                const paymentElementOptions: StripePaymentElementOptions = {
                    fields: {
                        billingDetails: 'never'
                    },
                    layout: "tabs",
                };

                // Create and mount the Payment Element
                const paymentElement = elements.create('payment', paymentElementOptions);
                paymentElement.mount('#payment-element');

                // wait for ready
                paymentElement.on('ready', (event) => {
                    console.log('Payment Element is ready!');
                    setClientSecret(res.clientSecret);
                });

                const form = document.getElementById('payment-form');

                form.addEventListener('submit', async (event) => {
                    event.preventDefault();
                    setIsSubmitting(true);

                    // gtag event card_submitted
                    gtag("event", "card_submitted");
                    
                    const { error } = await stripe.confirmPayment({
                        //`Elements` instance that was used to create the Payment Element
                        elements,

                        confirmParams: {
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
                            return_url: `${window.location.protocol}//${window.location.host}/thank-you${search}`,
                        }
                    });

                    if (error) {
                        // This point is reached only if there's an immediate error when
                        // confirming the payment. Show an error to your customer (for example, payment
                        // details incomplete)
                        const messageContainer = document.querySelector('#error-message');
                        messageContainer.textContent = error.message;
                    } else {
                        // Your customer redirects to your `return_url`. For some payment
                        // methods, such as iDEAL, your customer redirects to an intermediate
                        // site first to authorize the payment, and then redirects to the `return_url`.
                    }

                    setIsSubmitting(false);
                });
            })


    }, [])

    return (<div >
        <form id="payment-form">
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

export default StripeCheckout;