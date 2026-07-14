import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation, useNavigate } from "react-router-dom";
import semaglutideBottleDesktop from "@/assets/semaglutide-fmmeds-bottle-mobile.webp";
import semaglutideBottleMobile from "@/assets/semaglutide-fmmeds-bottle-mobile.webp";
import trizepatideBottleDesktop from "@/assets/tirzepatide-fmmeds-bottle-mobile.webp";
import trizepatideBottleMobile from "@/assets/tirzepatide-fmmeds-bottle-mobile.webp";
import { useProduct } from "@/context/ProductContext";
import { motion } from "framer-motion";

const ProductCard = ({
  title,
  price,
  subtitle,
  // disclaimer,
  imageDesktop,
  imageMobile,
  onClick,
  bgColorTop = "from-[#CAE3FD]",
  bgColorBottom = "to-[#d8eDff]",
  badge, // New Prop
}) => {
  // Determine Badge Colors based on the text
  const isAdvanced = badge === "Advanced Option";
  const badgeStyles = isAdvanced
    ? "bg-[#EDE9FE] border-[#DDD6FE] text-[#7246B5]" // Purple Theme
    : "bg-[#D1FAE5] border-[#A7F3D0] text-[#23886D]"; // Green Theme

  return (
    <Card
      onClick={onClick}
      className="group relative overflow-visible min-h-[440px] md:min-h-[500px] rounded-[2.5rem] border-none transition-all duration-300 hover:scale-[1.01] cursor-pointer mt-12 md:mt-28"
    >
      {/* --- ADDED: Floating Badge ---
      {badge && (
        <div
          className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-30 rounded-full px-5 py-1 text-sm font-semibold shadow-sm min-w-[151px] text-center border whitespace-nowrap ${badgeStyles}`}
        >
          {badge}
        </div>
      )} */}

      <div
        className={`absolute inset-0 bg-gradient-to-b ${bgColorTop} ${bgColorBottom} from-55% to-20% z-0 rounded-[2.5rem]`}
      ></div>
      <div className="relative z-10 flex flex-col items-center justify-end p-6 md:p-8 h-full">
        <div className="absolute top-[32px] md:-top-[235px] left-0 right-0 flex justify-center items-end h-112 md:h-[490px] pointer-events-none">
          <img
            src={imageMobile}
            alt={`${title} Bottle`}
            className="w-auto h-full max-h-[200px] md:max-h-[480px] object-contain drop-shadow-2xl md:hidden transform group-hover:scale-105 transition-transform duration-500"
          />
          <img
            src={imageDesktop}
            alt={`${title} Bottle`}
            className="hidden md:block w-auto h-full max-h-[220px] object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="w-full text-center mt-0 md:mt-64 space-y-1 pt-72 md:pt-6">
          <p className="text-primary font-bold text-sm md:text-base tracking-wide">
            Starting at ${price} <br />
            {/* <span className="text-xs text-slate-900 font-light">
              Per membership period
            </span> */}
          </p>
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            {title}
          </h3>
          <p className="text-[11px] md:text-sm text-slate-900 font-medium pb-2 md:pb-6 max-w-sm mx-auto">
            {subtitle}
          </p>
          <Button variant="hero" type="button" className="w-full max-w-[400px]">
            Get Started
          </Button>
        </div>
      </div>
    </Card>
  );
};

export function TirzepatideCard(props: { onClick: () => void }) {
  const { getTirzepatidePrice } = useProduct();

  return (
    <ProductCard
      title="Tirzepatide"
      price={getTirzepatidePrice() || "Loading..."}
      subtitle="Weight Management Membership"
      imageDesktop={trizepatideBottleDesktop}
      imageMobile={trizepatideBottleMobile}
      onClick={props.onClick}
      bgColorTop="from-[#CAE3FD]"
      bgColorBottom="to-[#d8eDff]"
      badge="Advanced Option" // Pass Badge Prop
    />
  );
}

export function SemaglutideCard(props: { onClick: () => void }) {
  const { getSemaglutidePrice } = useProduct();

  return (
    <ProductCard
      title="Semaglutide"
      price={getSemaglutidePrice() || "Loading..."}
      subtitle="Weight Management Membership"
      imageDesktop={semaglutideBottleDesktop}
      imageMobile={semaglutideBottleMobile}
      onClick={props.onClick}
      bgColorTop="from-[#CAE3FD]"
      bgColorBottom="to-[#d8eDff]"
      badge="Best Value" // Pass Badge Prop
    />
  );
}

const PricingSection = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  return (
    <section id="pricing" className="py-2 md:py-12 scroll-mt-[50px]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto px-4 md:px-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 md:gap-50 mb-0 max-w-7xl mx-auto">
          <div className="w-full md:w-64 flex-1 text-left">
            <h2 className="text-2xl md:text-3xl font-extrabold text-secondary-foreground">
              Compounded GLP-1 Medications. <br />
              Transparent <span className="text-primary">Pricing.</span>
            </h2>
          </div>

          <div className="w-full md:w-64 flex-1 text-left text-sm md:text-base">
            <p className="text-secondary-foreground font-normal mb-1">
              If prescribed by your licensed healthcare provider,
              <span className="font-bold text-primary">
                {" "}
                compounded GLP-1 medications with Vitamin B12{" "}
              </span>
              are prepared by Manifest Pharmacy, a licensed compounding
              pharmacy, and delivered to your door.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto mt-5 md:mt-0">
          <SemaglutideCard
            onClick={() => navigate("/questionnaire" + search)}
          />
          <TirzepatideCard
            onClick={() => navigate("/questionnaire" + search)}
          />
        </div>
      </motion.div>
      <div className="container mx-auto px-4 md:px-8 mt-6 md:mt-6 max-w-5xl text-xs md:text-sm text-secondary-foreground text-center bg-white/60 rounded-none md:rounded-lg p-4">
        <p>
          FMmeds does not manufacture medications and ships all medications
          from a licensed pharmacy. Actual product appearance and labeling of
          the medication you receive may differ from website images.{" "}
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
