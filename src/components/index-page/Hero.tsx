import React, { useState, useEffect } from "react";
import GuaranteeRotator from "./heroRotator";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useLocation } from "react-router-dom";

import img1 from "@/assets/hero-img-1.webp";
import img2 from "@/assets/hero-img-2.webp";
import img3 from "@/assets/hero-img-3.webp";
import img4 from "@/assets/hero-img-4.webp";
import img5 from "@/assets/hero-img-5.webp";
import img6 from "@/assets/hero-img-6.webp";
import img7 from "@/assets/hero-img-7.webp";
import img8 from "@/assets/hero-img-8.webp";
import img1m from "@/assets/hero-img-1-m.webp";
import img2m from "@/assets/hero-img-2-m.webp";
import img3m from "@/assets/hero-img-3-m.webp";
import img4m from "@/assets/hero-img-4-m.webp";
import img5m from "@/assets/hero-img-5-m.webp";

export type HeroCollageSectionProps = {
  heroTitle: React.ReactElement;
};

const ANIM_SETTINGS = {
  initialZoom: 1.25,
  maxZoom: 1.1,
  zoomSpeed: "1.5s",
};

type ImgCardProps = {
  src: string;
  alt: string;
  className?: string;
};

function ImgCard({ src, alt, className = "" }: ImgCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const currentScale = isHovered
    ? ANIM_SETTINGS.maxZoom
    : isLoaded
      ? 1
      : ANIM_SETTINGS.initialZoom;

  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/60",
        className,
      ].join(" ")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover will-change-transform"
        style={{
          transform: `scale(${currentScale})`,
          transition: `transform ${ANIM_SETTINGS.zoomSpeed} cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
        }}
      />
    </div>
  );
}

export default function HeroCollageSection({ heroTitle }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-0 md:px-4 py-4">
        <div className="mx-auto max-w-6xl px-4 md:px-0 text-center">
          <p className="text-xs md:text-base font-semibold text-gray-700 mb-2">
            Join our growing weight management community
          </p>
          {heroTitle}
          <div className="flex items-center mt-10 justify-center gap-2 text-sm font-semibold text-slate-700">
            <GuaranteeRotator />
          </div>

          <Button
            variant="hero"
            size="sm"
            onClick={() => navigate("/questionnaire" + search)}
            className="text-lg md:text-xl mt-11 md:mt-12 px-16 py-6 md:px-20 py-6 text-white font-semibold hover:from-[#2F3E78]/90 hover:to-[#5772DE]/90"
          >
            Get Started
          </Button>
        </div>

        {/* Collage */}
        <section className="w-full">
          <div className="mx-auto max-w-7xl pt-14 md:pt-10">
            {/* Mobile: stacked */}
            <div className="grid gap-4 sm:hidden">
              <div className="grid grid-cols-6 gap-3  grid-rows-[repeat(3,83px)] items-end">
                <ImgCard
                  src={img1m}
                  alt="Patient"
                  className="col-span-2 row-start-1 row-span-3 h-[272px] rounded-tl-none rounded-br-2xl rounded-tr-2xl rounded-bl-none"
                />
                <ImgCard
                  src={img2m}
                  alt="Patient"
                  className="col-span-2 row-start-1 row-span-3 h-[180px]"
                />
                <ImgCard
                  src={img3m}
                  alt="Patient"
                  className="col-span-2 row-start-1 row-span-3 h-[272px] rounded-tl-2xl rounded-br-none rounded-tr-none rounded-bl-2xl"
                />
              </div>
              <div className="grid grid-cols-6 gap-3  grid-rows-[repeat(3,90px)] items-start">
                <ImgCard
                  src={img4m}
                  alt="Patient"
                  className="col-span-4 row-start-1 row-span-3 h-[272px] rounded-tl-none rounded-br-2xl rounded-tr-2xl rounded-bl-none"
                />
                <ImgCard
                  src={img5m}
                  alt="Patient"
                  className="col-span-2 row-start-1 row-span-3 h-[180px] rounded-tl-2xl rounded-br-none rounded-tr-none rounded-bl-2xl"
                />
              </div>
              <div className="rounded-2xl bg-[#2a46d8] px-6 py-6 mx-4">
                <a href={"/questionnaire" + search}>
                  <p className="flex text-xl font-extrabold text-white text-center items-center justify-center h-12">
                    Your Journey Starts Here
                  </p>
                </a>
              </div>
            </div>

            {/* Desktop exact collage */}
            <div className="hidden sm:grid grid-cols-24 grid-rows-[repeat(5,120px)] gap-4 items-end mt-[-8%]">
              <ImgCard
                src={img1}
                alt="Patient"
                className="col-span-2 row-start-1 row-span-3 h-[460px]"
              />

              <ImgCard
                src={img2}
                alt="Patient"
                className="col-span-2 row-start-1 row-span-3 h-[223px]"
              />

              <ImgCard
                src={img3}
                alt="Patient"
                className="col-span-2 col-start-5 row-start-3 row-span-2 h-[320px]"
              />

              <ImgCard
                src={img4}
                alt="Patient"
                className="col-span-2 col-start-7 row-start-3 row-span-1 h-[150px]"
              />

              <ImgCard
                src={img5}
                alt="Patient"
                className="col-span-4 row-start-4 row-span-2 h-[255px]"
              />

              <ImgCard
                src={img6}
                alt="Patient"
                className="col-span-2 col-start-5 row-start-5 row-span-1 h-[120px]"
              />

              <ImgCard
                src={img7}
                alt="Patient"
                className="col-span-4 col-start-7 row-start-4 row-span-2 h-[255px]"
              />

              <div className="col-span-7 md:col-span-8 row-start-6 h-[215px]">
                <Link to={"/questionnaire" + search}>
                  <div className="h-full rounded-2xl bg-gradient-to-b from-[#2535a0] to-[#457ef5] px-10 flex items-center shadow-[0_12px_35px_rgba(0,0,0,0.25)]">
                    <p className="text-3xl md:text-5xl font-extrabold text-white">
                      Your Journey Starts{" "}
                      <span className="text-white">Here.</span>
                    </p>
                  </div>
                </Link>
              </div>

              <ImgCard
                src={img8}
                alt="Patient"
                className="col-span-3 md:col-span-2 col-start-8 md:col-start-9 row-start-6 h-[215px]"
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
