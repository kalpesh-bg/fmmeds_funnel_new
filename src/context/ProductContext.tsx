/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useQuestionnaire } from './QuestionnaireContext';

import prodProducts from '../assets/products.json' with { type: 'json' };
import stagingProducts from '../assets/products.staging.json' with { type: 'json' };
import { useLocalStorageState } from './UseLocalStorageProvider';
import { useProductServerApi } from './ProductServerApiContext';

const productDescription = (import.meta.env.MODE.indexOf('staging') !== -1 || import.meta.env.MODE === 'development') ? stagingProducts : prodProducts;

interface ProductContextType {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    semaglutideProducts: any[];
    tirzepatideProducts: any[];
    setSemaglutideProducts: (products: any[]) => void;
    setTirzepatideProducts: (products: any[]) => void;
    loadingProducts: boolean;
    setLoadingProducts: (loading: boolean) => void;
    fetchSemaglutideProducts: () => Promise<void>;
    fetchTirzepatideProducts: () => Promise<void>;
    getProductByPlan: (planType: string, medicationType: string) => any;
    getSemaglutidePrice: () => string;
    getTirzepatidePrice: () => string;
    getTotalSavings: (selectedPlanType: string) => number;
    getPricePerDay: () => string;
    appliedCoupon: any;
    setAppliedCoupon: (coupon: any) => void;
    clearAppliedCoupon: () => void;
    checkCouponCode: (couponCode: string) => Promise<{ success: boolean; message?: string }>;
    calculateFinalPrice: (memberPrice?: string | null) => {
        subtotal: string;
        discount: string;
        total: string;
    };
    selectedPlanType: string;
    setSelectedPlanType: (value: string) => void;
    selectedFinalMedication: string;
    setSelectedFinalMedication: (value: string) => void;
    productDescription: any
    currentPlan: any;
    setCurrentPlan: (plan: any) => void;
    getCurrentPlan: () => any;
    changeCurrentPlan: boolean;
    setChangeCurrentPlan: (value: boolean) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {

    const productServerApi = useProductServerApi();
    
    const [semaglutideProducts, setSemaglutideProducts] = useState<any[]>([]);
    const [tirzepatideProducts, setTirzepatideProducts] = useState<any[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
    const [selectedFinalMedication, setSelectedFinalMedication] = useLocalStorageState("selectedFinalMedication", "tirzepatide");
    const [selectedPlanType, setSelectedPlanType] = useState("12-month");
    const [currentPlan, setCurrentPlan] = useState<any>(null);
    const [changeCurrentPlan, setChangeCurrentPlan] = useState(false);
    // const { selectedFinalMedication, selectedPlanType } = useQuestionnaire();

    const clearAppliedCoupon = () => {
        setAppliedCoupon(null);
    };

    const getPlans = useCallback(() => {

        setLoadingProducts(true);

        // map all plan ids from productDescription keys
        const allPlanIds = [...Object.keys(productDescription['semaglutide']?.plans).map((planType) => productDescription['semaglutide']?.plans[planType].planId),
        ...Object.keys(productDescription['tirzepatide']?.plans).map((planType) => productDescription['tirzepatide']?.plans[planType].planId)];

        // fetch all plans
        productServerApi.getPlans(allPlanIds)
            .then((plans) => {
                // map plans to productDescription
                plans.forEach((plan) => {
                    Object.keys(productDescription).forEach((medicationType) => {
                        Object.keys(productDescription[medicationType].plans).forEach((planType) => {
                            if (productDescription[medicationType].plans[planType].planId === plan._id) {
                                productDescription[medicationType].plans[planType].price = plan.regularInstallment.amount;
                            }
                        });
                    });
                });
            })
            .catch((error) => {
                console.error("Error fetching plans:", error);
            }).finally(() => {
                setLoadingProducts(false)
            });

    }, [productDescription]);

    useEffect(() => {
        getPlans();
    }, [getPlans]);

    const fetchSemaglutideProducts = async () => {
        setLoadingProducts(true);
        try {
            const response = await axios.get(
                "https://panel.whitelabelmd.com/wlmd_fmmeds/api/get_all_sema"
            );
            if (response.data.status === 1) {
                setSemaglutideProducts(response.data.data);
                console.log("Semaglutide Products:", response.data.data);
            }
        } catch (error) {
            console.error("Error fetching semaglutide products:", error);
        } finally {
            setLoadingProducts(false);
        }
    };

    const fetchTirzepatideProducts = async () => {
        setLoadingProducts(true);
        try {
            const response = await axios.get(
                "https://panel.whitelabelmd.com/wlmd_fmmeds/api/get_all_tirz"
            );
            if (response.data.status === 1) {
                setTirzepatideProducts(response.data.data);
                console.log("Tirzepatide Products:", response.data.data);
            }
        } catch (error) {
            console.error("Error fetching tirzepatide products:", error);
        } finally {
            setLoadingProducts(false);
        }
    };

    // Helper function to get product by plan type
    const getProductByPlan = (planType: string, medicationType: string) => {
        return productDescription[medicationType].plans[planType];

        const products = medicationType === "tirzepatide" ? tirzepatideProducts : semaglutideProducts;

        if (!products || products.length === 0) {
            return null;
        }

        // Find product based on plan type
        const product = products.find((p) => {
            const productName = p.product_name.toLowerCase();
            const sku = p.sku.toLowerCase();

            switch (planType) {
                case "monthly":
                    // Monthly products typically have CR1 in SKU and don't mention months in the name
                    return (
                        (sku.includes("cr1") && !productName.includes("1 month")) ||
                        (sku.includes("-cr1") && !productName.includes("1-"))
                    );

                case "3-month":
                    // 3 month products
                    return productName.includes("3 month") || sku.includes("3-");

                case "6-month":
                    // 6 month products
                    return (
                        productName.includes("6 month") ||
                        sku.includes("6m") ||
                        sku.includes("-6")
                    );
                case "12-month":
                    // 6 month products
                    return (
                        productName.includes("12 month") ||
                        sku.includes("12m") ||
                        sku.includes("-12")
                    );

                default:
                    return false;
            }
        });

        product.price = productDescription[medicationType].plans[planType].price; // Override price with description data
        return product || null;
    };

    const getCurrentPlan = useCallback(() => {
        if (!currentPlan || changeCurrentPlan) {
            return getProductByPlan(selectedPlanType, selectedFinalMedication);
        }
        else
            return currentPlan;
    }, [currentPlan, selectedPlanType, selectedFinalMedication, getProductByPlan]);

    const checkCouponCode = useCallback(async (couponCode: string): Promise<{ success: boolean; message?: string }> => {
        const product = getCurrentPlan();
        if (!product) {
            return { success: false, message: 'Product not found' };
        }

        try {
            // get coupon from api and validate
            return await productServerApi
                .getCoupon(couponCode.trim(), product.planId)
                .then((coupon) => {
                    setAppliedCoupon({
                        data: {
                            code: coupon.code,
                        },
                        discount_amount: coupon.amountOff,
                    });
                    return { success: true, message: 'Coupon applied successfully.' };
                })

        } catch (e) {
            setAppliedCoupon(null);
            return { success: false, message: e.message || 'Failed to apply coupon. Please try again.' };
        }
    }, [getCurrentPlan]);

    const getPricePerDay = useCallback(() => {
        const selectedProduct = getCurrentPlan();
        const pricePerDay = (selectedProduct?.price / selectedProduct.monthPeriod / 30).toFixed(2).replace(/\.00$/, '');
        return pricePerDay;
    }, [selectedPlanType, selectedFinalMedication, semaglutideProducts, tirzepatideProducts, currentPlan, changeCurrentPlan]);

    const getTotalSavings = useCallback((selectedPlanType: string) => {
        const selectedProduct = getProductByPlan(selectedPlanType, selectedFinalMedication);
        const productData = productDescription[selectedFinalMedication];
        const monthPlan3MonthPricing =
            parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
            (parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
                productData.plans["monthly"].firstMonthDiscount) *
            2;
        const monthPlan6MonthPricing =
            parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
            (parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
                productData.plans["monthly"].firstMonthDiscount) *
            5;
        const monthPlan12MonthPricing =
            parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
            (parseFloat(getProductByPlan("monthly", selectedFinalMedication)?.price) +
                productData.plans["monthly"].firstMonthDiscount) *
            11;

        switch (selectedPlanType) {
            case "monthly":
                return productData.plans["monthly"].firstMonthDiscount;
            case "3-month":
                return monthPlan3MonthPricing - parseFloat(selectedProduct.price);
            case "6-month":
                return monthPlan6MonthPricing - parseFloat(selectedProduct.price);
            case "12-month":
                return monthPlan12MonthPricing - parseFloat(selectedProduct.price);
            default:
                return 0;
        }

    }, [selectedFinalMedication, selectedPlanType, semaglutideProducts, tirzepatideProducts, getCurrentPlan]);

    const getSemaglutidePrice = useCallback(() => (parseFloat(getProductByPlan("12-month", "semaglutide")?.price) / 12).toFixed(2).replace(/\.00$/, ''), [loadingProducts, semaglutideProducts]);
    const getTirzepatidePrice = useCallback(() => (parseFloat(getProductByPlan("12-month", "tirzepatide")?.price) / 12).toFixed(2).replace(/\.00$/, ''), [loadingProducts, tirzepatideProducts]);

    // Helper function to calculate final price with discount
    const calculateFinalPrice = useCallback((memberPrice?: string | null): {
        subtotal: string;
        discount: string;
        total: string;
    } => {
        const product = getCurrentPlan();//getProductByPlan(selectedPlanType, selectedFinalMedication);
        if (!product) return { subtotal: "0.00", discount: "0.00", total: "0.00" };

        let subtotal =
            memberPrice && selectedPlanType === "monthly"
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

        const total = Math.max(0, subtotal - discount); // Ensure total is not negative

        return {
            subtotal: subtotal.toFixed(2),
            discount: discount.toFixed(2),
            total: total.toFixed(2),
        };
    }, [selectedPlanType, selectedFinalMedication, appliedCoupon, getProductByPlan]);

    const value = {
        semaglutideProducts,
        setSemaglutideProducts,
        tirzepatideProducts,
        setTirzepatideProducts,
        loadingProducts,
        setLoadingProducts,
        fetchSemaglutideProducts,
        fetchTirzepatideProducts,
        getProductByPlan,
        getSemaglutidePrice,
        getTirzepatidePrice,
        getTotalSavings,
        getPricePerDay,
        appliedCoupon,
        setAppliedCoupon,
        clearAppliedCoupon,
        calculateFinalPrice,
        selectedFinalMedication,
        setSelectedFinalMedication,
        selectedPlanType,
        setSelectedPlanType,
        productDescription,
        currentPlan,
        setCurrentPlan,
        getCurrentPlan,
        changeCurrentPlan,
        setChangeCurrentPlan,
        checkCouponCode
    };

    useEffect(() => {
        console.log('xxxx');

        // fetchSemaglutideProducts();
        // fetchTirzepatideProducts();
    }, []);

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProduct = () => {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error('useProduct must be used within a ProductProvider');
    }
    return context;
};
