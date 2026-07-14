import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import doctorImage from "@/assets/unlimited-support-1.webp";

interface UnlimitedSupportProps {
  imageSwap: string;
  alt: string;
}

const UnlimitedSupport: React.FC<UnlimitedSupportProps> = ({
  imageSwap,
  alt,
}: UnlimitedSupportProps) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-16 md:py-24 overflow-hidden"
    >
      <div className="container max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-12">
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="flex gap-4 md:gap-6 w-full items-start">
              <div className="w-1/2 md:w-72 h-64 md:h-96 rounded-3xl overflow-hidden">
                <motion.img
                  src={doctorImage}
                  alt="Smiling female physician with stethoscope"
                  className="w-full h-full object-cover cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <div className="w-1/2 md:w-72 h-64 md:h-96 rounded-3xl overflow-hidden mt-12">
                <motion.img
                  src={imageSwap}
                  alt={alt}
                  className="w-full h-full object-cover cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 text-left lg:pl-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-secondary-foreground leading-tight mb-6">
              <span className="text-primary">Unlimited </span>membership support
            </h2>
            <p className="text-base text-secondary-foreground mb-6 md:mb-8 leading-relaxed">
              FMmeds members have access to customer support by email at
              support@fmmeds.com or by phone at (888) 996-8639. For clinical
              questions, your licensed healthcare provider is available through
              the member portal. Support response times may vary
            </p>
            <Button
              variant="hero"
              type="button"
              onClick={() => navigate("/questionnaire" + search)}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default UnlimitedSupport;
