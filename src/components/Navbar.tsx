import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react"; // Import hooks

export type NavbarProps = {
  Nav : React.ReactElement;
};

const Navbar = ({Nav}) => {
  const navigate = useNavigate();
  const { search } = useLocation();
  
  // State to track if user has scrolled
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to listen for scroll events
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      role="navigation"
      className={`sticky top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-100/50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-sm" : "bg-bg-[#EEF7FF]"
      }`}
    >
      <div className="container mx-auto px-3">
        {/* Dynamic Height Class:
            - Default: h-16 md:h-32
            - Scrolled: h-16 md:h-20 
        */}
        <div
          className={`flex items-center justify-between transition-all duration-300 ease-in-out ${
            isScrolled ? "h-16 md:h-20" : "h-16 md:h-32"
          }`}
        >
          {Nav}

          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                window.open("https://member.fmmeds.com/", "_blank")
              }
              className="text-xs md:text-sm px-2 md:px-4 text-gray-700 hover:bg-gray-300"
            >
              Sign In
            </Button>
            <Button
              variant="navbar"
              size="sm"
              onClick={() => navigate("/questionnaire" + search)}
              className="text-xs md:text-sm px-3 md:px-5 text-white font-semibold hover:from-[#2F3E78]/90 hover:to-[#5772DE]/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;