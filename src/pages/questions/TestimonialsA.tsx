import React from "react";
import { Star, Check } from "lucide-react";

// Big Imgs Imports
import Img3 from "@/assets/testimonial-3.webp";
import Img4 from "@/assets/testimonial-4.webp";

// Small Imgs Imports
import TSmall3 from "@/assets/testimonial-3.png";
import TSmall4 from "@/assets/testimonial-4.png";


const TestimonialsSection = () => {

  const bottomRowReviews = [
        {
      type: "image",
      src: Img3,
      alt: "Happy customer",
    },
    {
      type: "review",
      name: "Matias D.",
      title: "Everything was correct and according to…",
      review: "Everything was correct and according to what I expected.",
      stars: 5,
      avatar: TSmall3,
    },

    {
      type: "image",
      src: Img4,
      alt: "Happy customer",
    },
    {
      type: "review",
      name: "Gaby T.",
      title: "Great experience!",
      review:
        "The website is clean and intuitive, making the entire ordering process seamless. The customer support is top tier; I received an immediate, caring, and knowledgeable response when I reached out. The product quality has been outstanding, everything arrived discreetly packaged, securely sealed, and well before the estimated delivery date.",
      stars: 5,
      avatar: TSmall4,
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

        {/* Row 2: Right Scrolling */}
        <Marquee direction="right">
          {bottomRowReviews.map((item, idx) =>
            item.type === "review" ? (
              <ReviewCard
                key={`btm-${idx}`}
                item={item}
                renderStars={renderStars}
              />
            ) : (
              <ImageCard key={`btm-img-${idx}`} src={item.src} alt={item.alt} />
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
