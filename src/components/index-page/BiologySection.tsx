import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import torsoImage from "@/assets/torso-image.webp";

interface BiologySectionProps {
  imageSwap: string;
  alt: string;
}

const BiologySection: React.FC<BiologySectionProps> = ({
  imageSwap,
  alt,
}: BiologySectionProps) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-8 md:py-24 overflow-hidden"
    >
      <div className="container max-w-6xl mx-auto px-4 md:px-4 py-4 md:py-12">
        <div className="flex flex-col-reverse lg:flex-row-reverse items-center gap-10 lg:gap-32">
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="flex gap-4 md:gap-6 w-full items-start">
              <div className="w-1/2 md:w-72 h-64 md:h-96 rounded-3xl overflow-hidden">
                <motion.img
                  src={torsoImage}
                  alt="Smiling woman flexing both arms"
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
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-2xl md:text-3xl font-extrabold text-secondary-foreground leading-tight mb-6">
              It’s not willpower.
              <br />
              It’s <span className="text-primary">biology.</span>
            </h2>
            {/* <p className="text-sm md:text-base text-secondary-foreground mb-6 leading-relaxed">
              Many factors contribute to weight, including genetics, metabolism,
              diet, activity level, and medical conditions.
              <span className="text-primary font-semibold">
                {" "}
                GLP-1 medications work by affecting appetite signaling and
                gastric emptying.
              </span>{" "}
              Individual responses to treatment vary. A licensed healthcare
              provider will evaluate whether GLP-1 therapy is appropriate for
              your specific health profile.
            </p> */}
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

export default BiologySection;
