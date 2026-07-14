import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import QuestionnaireLogo from "./QuestionnaireLogo";
import QuestionsFooter from "./questions-footer";
import PromoTopBar from "@/components/PromoTopBar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QuestionnaireStepProps, useQuestionnaire } from "@/context/QuestionnaireContext";
import { useCallback, useState, useEffect } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { getCookie } from "@/lib/utils";

export const Details = ({ onNext }: QuestionnaireStepProps) => {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const US_STATES = [
        "Alabama",
        "Alaska",
        "Arizona",
        "Arkansas",
        "California",
        "Colorado",
        "Connecticut",
        "Delaware",
        "Florida",
        "Georgia",
        "Hawaii",
        "Idaho",
        "Illinois",
        "Indiana",
        "Iowa",
        "Kansas",
        "Kentucky",
        "Louisiana",
        "Maine",
        "Maryland",
        "Massachusetts",
        "Michigan",
        "Minnesota",
        "Mississippi",
        "Missouri",
        "Montana",
        "Nebraska",
        "Nevada",
        "New Hampshire",
        "New Jersey",
        "New Mexico",
        "New York",
        "North Carolina",
        "North Dakota",
        "Ohio",
        "Oklahoma",
        "Oregon",
        "Pennsylvania",
        "Rhode Island",
        "South Carolina",
        "South Dakota",
        "Tennessee",
        "Texas",
        "Utah",
        "Vermont",
        "Virginia",
        "Washington",
        "West Virginia",
        "Wisconsin",
        "Wyoming",
    ];
    const {
        agreedToTerms,
        setAgreedToTerms,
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
        step,
        setStep,

    } = useQuestionnaire();

    // --- PASTE THIS CODE HERE ---
    useEffect(() => {
        // 1. Set Checkboxes to marked (true) by default
        // We check if it is explicitly false/undefined before setting to avoid overwriting user changes if they navigate back.
        if (!emailConsent) {
            setEmailConsent(true);
        }
        if (!smsTermsConsent) {
            setSmsTermsConsent(true);
        }

        // 2. Set RadioGroup to "Yes" by default
        if (!smsConsent) {
            setSmsConsent("yes");
        }
    }, [setEmailConsent, setSmsTermsConsent, setSmsConsent]);
    // ----------------------------

    const formatPhoneNumber = (value: string) => {
        const phoneNumber = value.replace(/\D/g, "");
        if (phoneNumber.length <= 3) return phoneNumber;
        if (phoneNumber.length <= 6)
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
        return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(
            3,
            6
        )}-${phoneNumber.slice(6, 10)}`;
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        setPhone(formatted);
        if (errors.phone) {
            setErrors((prev) => ({ ...prev, phone: "" }));
        }
    };

    const getCampaignParams = useCallback(() => {
        const params = new URLSearchParams(location.search);
        const gclid = params.get("gclid") ?? "";
        const fbclid = params.get("fbclid") ?? "";
        const msclkid = params.get("msclkid") ?? "";
        const sscid = params.get("sscid") ?? "";
        const nb_cid = params.get("nb_cid") ?? "";
        const utm_source = params.get("utm_source") ?? "";
        const utm_term = params.get("utm_term") ?? "";
        const utm_medium = params.get("utm_medium") ?? "";
        const utm_campaign = params.get("utm_campaign") ?? "";
        const utm_content = params.get("utm_content") ?? "";
        return {
            gclid,
            fbclid,
            msclkid,
            sscid,
            nb_cid,
            utm_source,
            utm_term,
            utm_medium,
            utm_campaign,
            utm_content,
        };
    }, [location]);

    const sendLead = useCallback(
        async (extraParams?: any) => {
            try {
                // Prepare data for GHL webhook
                const dob =
                    dobYear && dobMonth && dobDay
                        ? `${dobYear}-${dobMonth}-${dobDay}`
                        : "";
                
                await axios.post(
                    "https://n8n.whitelabelmd.com/webhook/f7e33dc8-c81c-4879-b36b-eafe07e02c65",
                    {
                        state: state,
                        first_name: firstName,
                        last_name: lastName,
                        email: email,
                        email_consent: emailConsent ? "yes" : "no",
                        phone: phone,
                        sms_consent: smsConsent,
                        dob: dob,
                        gender: gender.charAt(0).toUpperCase() + gender.slice(1),
                        weight_current: weight,
                        weight_goal: goalWeight,
                        taking_weight_loss_meds: currentlyTakesMedication,
                        // add campaign params to lead
                        ...getCampaignParams(),
                        ...extraParams,
                        site_id: "211",
                        rtclickid: getCookie('rtkclickid-store') || "",
                    },
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );
            } catch (err) {
                console.error("Error sending data to GHL:", err);
            }
        },
        [
            getCampaignParams,
            firstName,
            lastName,
            email,
            emailConsent,
            phone,
            smsConsent,
            gender,
            weight,
            goalWeight,
            currentlyTakesMedication,
        ]
    );

    const handleStep2Continue = () => {
        // Validate all required fields
        // Validate all required fields and provide inline errors
        const newErrors: Record<string, string> = {};
        if (!state) newErrors.state = "Please select your state.";
        if (!firstName) newErrors.firstName = "Please enter your first name.";
        if (!lastName) newErrors.lastName = "Please enter your last name.";
        if (!gender) newErrors.gender = "Please select your gender.";
        if (!email) newErrors.email = "Please enter your email address";
        if (!emailConsent)
            newErrors.emailConsent =
                "Please confirm you agree to receive emails before continuing.";
        if (!phone) newErrors.phone = "Please enter your phone number.";
        if (!smsConsent)
            newErrors.smsConsent = "Please agree to the phone terms to continue.";
        if (!smsTermsConsent)
            newErrors.smsTermsConsent =
                "Please agree to the Terms and Conditions before proceeding.";

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        // clear errors and proceed
        setErrors({});

        // send lead
        try {
            sendLead();
        } catch (e) { }

        // setStep(12);
        onNext();
    };

    return (
        <div>
            <PromoTopBar />
            <main
                id="main-content"
                role="main"
                className={`min-h-screen bg-[#EBF3FF] px-4 step-${step}`}>
                <div className="mx-auto max-w-xl px-0 md:px-4">
                    <QuestionnaireLogo />

                    {/* Progress Bar Track */}
                    <div className="flex items-center justify-center w-full bg-blue-50 pb-3 md:pb-4">
                        <div className="w-full max-w-xl h-2 md:h-3 bg-white rounded-full">
                            <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: "66%" }}
                            ></div>
                        </div>
                    </div>

                    {/* Header */}
                    <div className="text-center mb-4 md:mb-4 mt-4">
                        <h1 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-4 text-slate-900">
                            Let's start with the Basics
                        </h1>
                    </div>

                    {/* Form */}
                    <div className="m-auto max-w-xl space-y-5 md:space-y-7">
                        {/* State */}
                        <div className="space-y-1 md:space-y-1">
                            <Label
                                htmlFor="state"
                                className="text-sm md:text-base font-semibold"
                            >
                                State
                            </Label>
                            <Select
                                value={state}
                                onValueChange={(value) => {
                                    setState(value);
                                    if (errors.state)
                                        setErrors((prev) => ({ ...prev, state: "" }));
                                }}
                            >
                                <SelectTrigger
                                    id="state"
                                    className={`h-12 md:h-14 text-sm md:text-base ${errors.state
                                        ? "[&[id=state]]:!border-2 [&[id=state]]:!border-red-500"
                                        : ""
                                        }`}
                                >
                                    <SelectValue placeholder="Select your state..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {US_STATES.map((stateName) => (
                                        <SelectItem
                                            key={stateName}
                                            value={stateName}
                                            className="text-base md:text-lg py-2 md:py-3"
                                        >
                                            {stateName}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.state && (
                                <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                            )}
                        </div>

                        {/* Name Section */}
                        <div className="space-y-4 md:space-y-5">
                            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                                <div className="space-y-1 md:space-y-1">
                                    <Label
                                        htmlFor="firstName"
                                        className="text-sm md:text-base font-medium"
                                    >
                                        First Name
                                    </Label>
                                    <Input
                                        id="firstName"
                                        value={firstName}
                                        onChange={(e) => {
                                            setFirstName(e.target.value);
                                            if (errors.firstName)
                                                setErrors((prev) => ({ ...prev, firstName: "" }));
                                        }}
                                        placeholder="First Name"
                                        className={`h-12 md:h-14 bg-white text-base md:text-base ${errors.firstName ? "border-2 !border-red-500" : ""
                                            }`}
                                    />
                                    {errors.firstName && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.firstName}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-1 md:space-y-1">
                                    <Label
                                        htmlFor="lastName"
                                        className="text-sm md:text-base font-medium"
                                    >
                                        Last Name
                                    </Label>
                                    <Input
                                        id="lastName"
                                        value={lastName}
                                        onChange={(e) => {
                                            setLastName(e.target.value);
                                            if (errors.lastName)
                                                setErrors((prev) => ({ ...prev, lastName: "" }));
                                        }}
                                        placeholder="Last Name"
                                        className={`h-12 md:h-14 text-base md:text-base ${errors.lastName ? "border-2 !border-red-500" : ""
                                            }`}
                                    />
                                    {errors.lastName && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.lastName}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Gender */}
                        <div className="space-y-3 md:space-y-3">
                            <Label className="text-sm md:text-base font-semibold text-slate-900">
                                What was your gender at birth?
                            </Label>
                            <RadioGroup
                                value={gender}
                                onValueChange={(value) => {
                                    setGender(value);
                                    if (errors.gender)
                                        setErrors((prev) => ({ ...prev, gender: "" }));
                                }}
                                className="space-y-2 md:space-y-3"
                            >
                                {/* Option 1: Male */}
                                <Label
                                    htmlFor="male"
                                    className="flex items-center space-x-3 p-3 md:p-4 border-2 rounded-xl hover:border-primary/30 transition-all cursor-pointer bg-white"
                                >
                                    <RadioGroupItem
                                        value="male"
                                        id="male"
                                        className="h-3 w-3"
                                    />
                                    <span className="font-medium text-sm md:text-base flex-1">
                                        Male
                                    </span>
                                </Label>

                                {/* Option 2: Female */}
                                <Label
                                    htmlFor="female"
                                    className="flex items-center space-x-3 p-3 md:p-4 border-2 rounded-xl hover:bg-secondary/50 hover:border-primary/30 transition-all cursor-pointer bg-white"
                                >
                                    <RadioGroupItem
                                        value="female"
                                        id="female"
                                        className="h-3 w-3"
                                    />
                                    <span className="font-medium text-sm md:text-base flex-1">
                                        Female
                                    </span>
                                </Label>
                            </RadioGroup>
                            {errors.gender && (
                                <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                            )}
                        </div>

                        {/* Email */}
                        <hr />
                        <div className="space-y-3 md:space-y-4">
                            <div className="space-y-2 md:space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="text-base md:text-base font-semibold text-slate-900"
                                >
                                    Please enter your email
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email)
                                            setErrors((prev) => ({ ...prev, email: "" }));
                                    }}
                                    placeholder="Enter your email"
                                    className={`h-12 md:h-14 text-base md:text-base ${errors.email ? "border-2 !border-red-500" : ""
                                        }`}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                            <label
                                htmlFor="emailConsent"
                                className="flex items-start gap-3 md:gap-4 p-3 rounded-lg cursor-pointer
                                bg-secondary/20 
                                hover:bg-slate-50 transition"
                            >
                                <Checkbox
                                    id="emailConsent"
                                    checked={emailConsent}
                                    onCheckedChange={(checked) => {
                                        setEmailConsent(checked as boolean);
                                        if (errors.emailConsent) {
                                            setErrors((prev) => ({ ...prev, emailConsent: "" }));
                                        }
                                    }}
                                    className={`
                          w-5 h-5 mt-0.5 border-gray-400 rounded transition-colors
                          data-[state=checked]:bg-primary data-[state=checked]:border-primary
                        `}
                                />

                                <span className="text-xxs text-slate-700 leading-snug select-none">
                                    I agree to receive doctor correspondence, transactional
                                    and/or marketing messaging from FMmeds to the email
                                    address that I provided above.
                                </span>
                            </label>

                            {errors.emailConsent && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.emailConsent}
                                </p>
                            )}
                        </div>

                        {/* Phone */}
                        <div className="space-y-3 md:space-y-4">
                            <div className="space-y-2 md:space-y-2">
                                <Label
                                    htmlFor="phone"
                                    className="text-sm md:text-base font-semibold text-slate-900"
                                >
                                    Please enter your mobile number
                                </Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    value={phone}
                                    onChange={handlePhoneChange}
                                    placeholder="(000) 000-0000"
                                    maxLength={14}
                                    className={`h-12 md:h-14 text-base md:text-base ${errors.phone ? "border-2 !border-red-500" : ""
                                        }`}
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-3 md:space-y-3">
                                <Label className="text-sm md:text-base font-semibold text-slate-900">
                                    Can we send you text messages about your prescription?
                                    <br />
                                    <span className="text-xs text-slate-700 font-normal">
                                        (including tracking information and refill information)
                                    </span>
                                </Label>

                                <RadioGroup
                                    value={smsConsent}
                                    onValueChange={(value) => {
                                        setSmsConsent(value);
                                        if (errors.smsConsent)
                                            setErrors((prev) => ({ ...prev, smsConsent: "" }));
                                    }}
                                    className="space-y-2 md:space-y-3"
                                >
                                    {/* Option: Yes */}
                                    <Label
                                        htmlFor="sms-yes"
                                        className={`flex items-center space-x-3 p-3 md:p-4 border-2 rounded-xl hover:bg-secondary/50 hover:border-primary/30 transition-all cursor-pointer bg-white ${errors.smsConsent ? "border-red-500" : ""
                                            }`}
                                    >
                                        <RadioGroupItem
                                            value="yes"
                                            id="sms-yes"
                                            className="h-3 w-3"
                                        />
                                        <span className="font-medium text-sm md:text-base flex-1">
                                            Yes
                                        </span>
                                    </Label>

                                    {/* Option: No */}
                                    <Label
                                        htmlFor="sms-no"
                                        className={`flex items-center space-x-3 p-3 md:p-4 border-2 rounded-xl hover:bg-secondary/50 hover:border-primary/30 transition-all cursor-pointer bg-white ${errors.smsConsent ? "border-red-500" : ""
                                            }`}
                                    >
                                        <RadioGroupItem
                                            value="no"
                                            id="sms-no"
                                            className="h-3 w-3"
                                        />
                                        <span className="font-medium text-sm md:text-base flex-1">
                                            No
                                        </span>
                                    </Label>
                                </RadioGroup>
                                {errors.smsConsent && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.smsConsent}
                                    </p>
                                )}
                            </div>
                        </div>
                        <hr />
                        <label
                            htmlFor="smsTerms"
                            className="flex items-start gap-3 md:gap-4 p-3 rounded-lg cursor-pointer
                            hover:bg-slate-50 transition"
                        >
                            <Checkbox
                                id="smsTerms"
                                checked={smsTermsConsent}
                                onCheckedChange={(checked) => {
                                    setSmsTermsConsent(checked as boolean);
                                    if (errors.smsTermsConsent) {
                                        setErrors((prev) => ({ ...prev, smsTermsConsent: "" }));
                                    }
                                }}
                                className={`
                      w-5 h-5 mt-0.5 border-gray-400 rounded transition-colors
                      data-[state=checked]:bg-primary data-[state=checked]:border-primary
                    `}
                            />

                            <span className="text-xxs text-slate-700 leading-snug select-none text-justify">
                                By checking this box, I also consent by electronic signature
                                to receive phone calls and/or SMS text messages at the phone
                                number(s) below, including my wireless number if provided. I
                                understand these calls may be generated using an automated
                                technology, pre-recorded voices and that data rates may
                                apply. I understand that my consent is not required to buy
                                goods/services and I may opt out at any time to avoid
                                receiving calls or SMS text messages.
                            </span>
                        </label>

                        {errors.smsTermsConsent && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.smsTermsConsent}
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="max-w-xl m-auto">
                        <Button
                            variant="questionnarieNext"
                            size="lg"
                            onClick={handleStep2Continue}
                        >
                            Next →
                        </Button>
                    </div>
                </div>
            </main>
            <QuestionsFooter />
        </div>
    );
}