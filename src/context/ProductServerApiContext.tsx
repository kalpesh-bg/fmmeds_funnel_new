// create context and use hook for ProductServerApi
import React, { createContext, useContext } from 'react';

export type StripePlan = {
    "name": string,
    "merchant": string,
    "merchantId": string,
    "regularInstallment": {
        "amount": number,
        "period": "MONTH",
        "currency": "USD",
        "totalInstallments": number
    },
    "title": string,
    "subtitle": string,
    "_id": string,
    "productId": string
    shippingInterval?: string
    productName?: string
}

export type RefillOptionsResponse = {

    email: string,
    firstName: string,
    lastName: string,
    phone: string,
    shipping: any,
    billing: any,
    currentPlan: StripePlan,
    token: string
}

export type ISignupPayload = {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    billing: any;
    shipping: any;
    preSelectedPlanId?: string;
}


export type ProductServerApi = {
    getRefillOptions: (customerId: string) => Promise<RefillOptionsResponse>;
    // send event
    sendEvent: (eventId: number) => void;
    signup: (payload: ISignupPayload) => Promise<{token: string, redirect: string}>;
    getPlan: (planId: string) => Promise<StripePlan>;
    getPlans: (planIds: string[]) => Promise<StripePlan[]>;
    getCoupon: (couponCode: string, planId: string) => Promise<any>;
};

const ProductServerApiContext = createContext<ProductServerApi | undefined>(undefined);

// create a provider component
export const ProductServerApiProvider: React.FC<React.PropsWithChildren> = ({ children }) => {

    const apiServerEndpoint = import.meta.env.VITE_PRODUCT_SERVER_API;
    return (
        <ProductServerApiContext.Provider value={{
            getRefillOptions: async (paymentIntentId: string) => {
                const response = await fetch(`${apiServerEndpoint}/api/stripe/subscription/refill-options?paymentIntentId=${paymentIntentId}`)
                    .then(res => {
                        if (!res.ok) {
                            throw new Error("Failed to fetch refill options");
                        }
                        return res.json();
                    });
                return response;
            },
            sendEvent: (eventId: number) => {
                const apiServerEndpoint = import.meta.env.VITE_PRODUCT_SERVER_API;
                const currentToken = localStorage.getItem('token');

                fetch(`${apiServerEndpoint}/api/Event`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        ...(currentToken && { 'Authorization': `Bearer ${currentToken}` })
                    },
                    credentials: 'include',
                    referrerPolicy: 'unsafe-url',
                    body: JSON.stringify({ type: eventId })
                })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Failed to send event");
                        } else {
                            console.log(`Event ${eventId} sent successfully`);
                        }
                    })
                    .catch(error => {
                        console.error("Error sending event:", error);
                    });
            },
            signup: async (payload: ISignupPayload) => {
                const response = await fetch(`${apiServerEndpoint}/api/auth/signup`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    referrerPolicy: 'unsafe-url',
                    credentials: 'include',
                    body: JSON.stringify(payload)
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    console.error("Signup failed:", errorData);
                    throw errorData;
                }
                return response.json();
            },
            getPlan: async (planId: string) => {
                const response = await fetch(`${apiServerEndpoint}/api/plan/${planId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    referrerPolicy: 'unsafe-url',
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    console.error("Failed to fetch plan:", errorData);
                    throw errorData;
                }
                return response.json();
            },
            getPlans: async (planIds: string[]) => {
                const response = await fetch(`${apiServerEndpoint}/api/plan?q=${JSON.stringify({ _id: { $in: planIds } })}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    console.error("Failed to fetch plan:", errorData);
                    throw errorData;
                }
                return response.json();
            },
            getCoupon: async (couponCode: string, planId: string) => {
                const response = await fetch(`${apiServerEndpoint}/api/coupon/?code=${couponCode}&planId=${planId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    console.error("Failed to fetch coupon:", errorData);
                    throw errorData;
                }
                return response.json();
            }
        }}>
            {children}
        </ProductServerApiContext.Provider>
    );
};


export const useProductServerApi = () => {
    const context = useContext(ProductServerApiContext);
    if (!context) {
        throw new Error("useProductServerApi must be used within a ProductServerApiProvider");
    }
    return context;
};

