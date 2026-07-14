// import logo1 from '@/assets/forbes-icon.svg';
// import logo2 from '@/assets/vogue-icon.svg';
// import logo3 from '@/assets/webdm-icon.svg';
// import logo4 from '@/assets/fast-company-icon.svg';
// import logo5 from '@/assets/fortune-logo.svg';
// import logo6 from '@/assets/yahoo-icon.svg';
// import logo7 from '@/assets/bloomberg-icon.svg';
import logo8 from '@/assets/intouch-icon.svg';
import logo9 from '@/assets/healthline-icon.svg';
import logo10 from '@/assets/the-new-york-times-icon.svg';
import logo11 from '@/assets/gq-icon.svg';
import logo12 from '@/assets/cnn-icon.svg';

const logos = [
  // { src: logo1, alt: 'Forbes' },
  // { src: logo2, alt: 'Vogue' },
  // { src: logo3, alt: 'WebDM' },
  // { src: logo4, alt: 'Fast Company' },
  // { src: logo5, alt: 'Fortune' },
  // { src: logo6, alt: 'Yahoo' },
  // { src: logo7, alt: 'Bloomberg' },
  { src: logo8, alt: 'InTouch' },
  { src: logo9, alt: 'Healthline' },
  { src: logo10, alt: 'NYT' },
  { src: logo11, alt: 'GQ' },
  { src: logo12, alt: 'CNN' },
];

const PressCarousel = () => {
  return (
    <div className="w-full py-12 md:pt-32 md:pb-20">
      <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <ul className="flex items-center justify-center md:justify-start gap-10 [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
          {logos.map((logo, index) => (
            <li key={index}>
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="h-6 md:h-8 w-auto object-contain opacity-100" 
              />
            </li>
          ))}
        </ul>

        <ul className="flex items-center justify-center md:justify-start gap-10 [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll" aria-hidden="true">
          {logos.map((logo, index) => (
            <li key={index}>
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="h-6 md:h-8 w-auto object-contain opacity-100" 
              />
            </li>
          ))}
        </ul>
        
      </div>
    </div>
  );
};

export default PressCarousel;