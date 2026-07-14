import React from "react";
import { Star, Check } from "lucide-react";

// Big Imgs Imports
import Img1 from "@/assets/testimonial-1.webp";
import Img2 from "@/assets/testimonial-2.webp";

// Small Imgs Imports
import TSmall1 from "@/assets/testimonial-1.png";
import TSmall2 from "@/assets/testimonial-2.png";

const TestimonialsSection = () => {

  const topRowReviews = [
    {
      type: "review",
      name: "Liz S.",
      title: "FMmeds exceeded my expectations",
      review:
        "After years of failed diets and weight loss attempts, FMmeds has been a game-changer. The team is so kind and responsive, and the process has been smooth from start to finish. I'm feeling better, eating better, and I'm super motivated to continue this journey.",
      stars: 5,
      avatar: TSmall1,
    },
    {
      type: "image",
      src: Img2,
      alt: "Happy customer",
    },
    {
      type: "review",
      name: "Amy S.",
      title: "Supportive, effective, and truly life-changing",
      review:
        "FMmeds has been absolutely incredible! The setup was quick and easy, the communication has been great, and I feel like I have real support throughout this journey. I'm feeling confident and excited about my progress. Highly recommend for anyone looking for real change.",
      stars: 5,
      avatar: TSmall2,
    },
    {
      type: "image",
      src: Img1,
      alt: "Happy customer",
    }
  ];

  const renderStars = (count) => (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={16} className="fill-[#00B67A] text-[#00B67A]" />
      ))}
    </div>
  );

  return (
    <section className="py-8 md:py-20 overflow-hidden font-sans w-full">
      <div
        className="space-y-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* Row 1: Left Scrolling */}
        <Marquee direction="left">
          {topRowReviews.map((item, idx) =>
            item.type === "review" ? (
              <ReviewCard
                key={`top-${idx}`}
                item={item}
                renderStars={renderStars}
              />
            ) : (
              <ImageCard key={`top-img-${idx}`} src={item.src} alt={item.alt} />
            )
          )}
        </Marquee>
      </div>

      <style>{`
        .marquee-track{
          display: inline-flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          transform: translate3d(0,0,0);
        }
        .marquee-group{
          display: inline-flex;
          gap: 1.5rem; /* matches gap-6 */
        }

        @keyframes marquee-left {
          0%   { transform: translate3d(0,0,0); }
          100% { transform: translate3d(-50%,0,0); }
        }
        @keyframes marquee-right {
          0%   { transform: translate3d(-50%,0,0); }
          100% { transform: translate3d(0,0,0); }
        }

        .is-left  { animation: marquee-left 40s linear infinite; }
        .is-right { animation: marquee-right 40s linear infinite; }

        .group:hover .is-left,
        .group:hover .is-right {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

const Marquee = ({ children, direction = "left" }) => {
  const items = React.Children.toArray(children);

  return (
    <div className="relative w-full group overflow-hidden">
      <div
        className={`marquee-track ${
          direction === "left" ? "is-left" : "is-right"
        }`}
        aria-hidden="true"
      >
        {/* Group A */}
        <div className="marquee-group">
          {items.map((child, i) => (
            <div key={`a-${i}`} className="shrink-0">
              {child}
            </div>
          ))}
        </div>

        {/* Group B (duplicate of A) */}
        <div className="marquee-group mx-7">
          {items.map((child, i) => (
            <div key={`b-${i}`} className="shrink-0">
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ReviewCard = ({ item, renderStars }) => (
  <div className="w-[350px] md:w-[400px] h-[250px] bg-[#CCDDEB] rounded-3xl p-8 flex flex-col justify-between transition-transform hover:scale-[1.02]">
    <div>
      {/* Header: Name, Avatar, Stars */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          <img
            src={item.avatar}
            alt={item.name}
            className="w-10 h-10 rounded-full object-cover bg-gray-300"
          />
          <span className="font-bold text-gray-900">{item.name}</span>
        </div>
        {renderStars(item.stars)}
      </div>

      {/* Review Content */}
      <h3 className="font-bold text-gray-900 text-base mb-1">{item.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
        "{item.review}"
      </p>
    </div>
  </div>
);

const ImageCard = ({ src, alt }) => (
  <div className="w-[350px] md:w-[450px] h-[250px] rounded-3xl overflow-hidden relative">
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
    />
  </div>
);

export default TestimonialsSection;
