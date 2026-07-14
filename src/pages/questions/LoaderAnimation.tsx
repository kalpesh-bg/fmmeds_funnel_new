import { useQuestionnaire } from "@/context/QuestionnaireContext";
import React, { FC, useCallback, useEffect, useState } from "react";
// Removed useNavigate, useLocation imports as they are handled in parent

import slide1 from "@/assets/loader-slide-1.webp";
import slide2 from "@/assets/loader-slide-2.webp";
import slide3 from "@/assets/loader-slide-3.webp";
import slide4 from "@/assets/loader-slide-4.webp";
import slide5 from "@/assets/loader-slide-5.webp";
import QuestionnaireLogo from "./QuestionnaireLogo";

export type LoaderProps = {
    percent: number
}

export const Loader: FC<LoaderProps> = (props) => {
    return <>
        <p className="mb-2 text-md">Checking if you qualify...</p>
        <div className="mb-6" style={{ borderRadius: '100px', overflow: 'hidden', textAlign: 'left', width: '600px', maxWidth: '90%', height: '12px', background: 'white' }} >
            <div style={{ width: props.percent + '%', transition: 'width 0.1s linear', borderRadius: '100px', height: '100%', background: '#1A53BA' }} ></div>
        </div>
    </>
}

// 1. Add props interface
interface Q17Props {
    onComplete: () => void;
}

// 2. Accept props in component
export const LoaderAnimation: FC<Q17Props> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [slide, setSlide] = useState(0);

    useEffect(() => {
        const intervalTime = 50;
        const TOTAL_TIME_MS = 4500; // <-- only knob you change

        // Baseline was ~7500ms
        const BASELINE_TIME_MS = 7500;
        const SPEED_MULTIPLIER = BASELINE_TIME_MS / TOTAL_TIME_MS;

        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) return 100;

                let increment: number;

                // Stage 1: Fast Start (0% - 25%)
                if (prev < 25) {
                    increment = Math.random() * 0.6 + 0.4;
                }
                // Stage 2: Steady Middle (25% - 50%)
                else if (prev < 50) {
                    increment = Math.random() * 0.5 + 0.2;
                }
                // Stage 3: The Slow Crawl (50% - 75%)
                else if (prev < 75) {
                    increment = Math.random() * 0.3 + 0.2;
                }
                // Stage 4: The Slow Crawl (75% - 100%)
                else {
                    increment = Math.random() * 0.3 + 0.2;
                }

                increment *= SPEED_MULTIPLIER;

                const next = prev + increment;
                return next >= 100 ? 100 : next;
            });
        }, intervalTime);

        return () => clearInterval(timer);
    }, []);


    useEffect(() => {
        if (progress >= 100) {
            onComplete();
            return;
        }
        setSlide(Math.min(Math.floor(progress / 25), 4));
    }, [progress, onComplete]);

    type SlideProps = {
        src: string,
        title: JSX.Element,
        alt: string;
        disclaimer: string;
        ai_disc: string;
       

    }

    const Slide: FC<SlideProps> = ({ src, title, alt, disclaimer, ai_disc }) => {
        return <div
            key={slide}
            className="container mx-auto px-4 md:px-8"
        >
            <h1 className="text-xl font-bold mb-7">{title}</h1>
            <img width={'524px'} src={src} alt={alt} />
            <p className="text-xs text-slate-900 text-justify py-4 max-w-lg m-auto">{disclaimer}</p>
            <p className="text-xs text-slate-900 text-justify pb-4 max-w-lg m-auto">{ai_disc}</p>
        </div>
    }

    const getSlide = useCallback(() => {
        switch (slide) {
            case 0:
                return <Slide 
                        src={slide1} 
                        title={<><span className="text-primary">On-Time Refills</span> Guaranteed</>}
                        alt="FMmeds delivery box being handed to a customer at their front door"
                        disclaimer=""
                        ai_disc=""
                        ></Slide>
            case 1:
                return <Slide 
                        src={slide2} 
                        title={<><span className="text-primary">Always On</span> Assistance via Phone</>}
                        alt="Healthcare staff talking in a clinic hallway, representing medical support"
                        disclaimer=""
                        ai_disc=""
                        ></Slide>
            case 2:
                return <Slide 
                        src={slide3} 
                        title={<>Michael R., 36</>}
                        alt='Before and after comparison of Michael R. showing weight loss. Text shown: "Lost 35 lbs"'
                        disclaimer='*Results may vary and are not guaranteed. Michael R. lost 35 lbs over 6 months. This individual followed a provider-directed treatment plan that included medication and diet and exercise. Individual results depend on starting weight, adherence to the treatment plan, diet, exercise, and other factors. A prescription is never guaranteed as part of your membership.'
                        ai_disc="Part of the images shown are AI-generated and are for illustrative purposes only. They do not represent real individuals or actual patient results. Individual results may vary."
                        ></Slide>
            case 3:
                return <Slide 
                        src={slide4} 
                        title={<>Emily J., 32</>}
                        alt='Before and after comparison of Emily J. showing weight loss. Text shown: "Lost 28 lbs"'
                        disclaimer="*Results may vary and are not guaranteed. Emily J. lost 28 lbs over 6 months. This individual followed a provider-directed treatment plan that included medication and diet and exercise. Individual results depend on starting weight, adherence to the treatment plan, diet, exercise, and other factors. A prescription is never guaranteed as part of your membership."
                        ai_disc="Part of the images shown are AI-generated and are for illustrative purposes only. They do not represent real individuals or actual patient results. Individual results may vary."
                        ></Slide>
            default:
                return null;
        }
    }, [slide]);

    return <main className="min-h-screen text-center bg-[#EBF3FF]" role="main" id="main-content">
        <div className="pb-3 pt-7" >
            <QuestionnaireLogo></QuestionnaireLogo>
        </div>
        <center className="mt-5">
            <Loader percent={progress}></Loader>
            {getSlide()}
        </center>
    </main>
}