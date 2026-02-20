import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Button } from '../ui/button';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../locales/translations';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].hero;

  // Split intro to keep the prefix static
  const introPrefix = language === 'fr' ? 'Je suis ' : "I'm ";

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-16 sm:pt-24 pb-4 sm:pb-8 md:pb-12 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-6 sm:space-y-8 animate-fade-in">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-foreground/80">{t.greeting}<span className="text-primary font-bold ml-1">.</span></h2>
            <div className="relative inline-block">
              <span className="text-lg sm:text-xl font-medium tracking-wide text-foreground/60">
                {introPrefix}
                <TypeAnimation
                  sequence={[
                    'Fresnel',
                    2000,
                    'Jean Claude',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-primary font-bold"
                />
              </span>
              <div className="absolute -bottom-2 left-0 w-20 sm:w-24 h-[1px] bg-primary/60"></div>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold leading-tight tracking-tight text-foreground">
              {t.title}
            </h1>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button asChild size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold bg-primary hover:bg-primary/90 text-white">
              <a href="#contacts">{t.projectButton}</a>
            </Button>
            {/* <Button variant="outline" size="lg" className="rounded-none h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold border-white text-white hover:bg-white/10 transition-colors">
              {t.resumeButton}
            </Button> */}
          </div>
        </div>

        <div className="relative flex justify-center items-center mt-8 md:mt-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px]">
            {/* Background elements with rotation */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/50 animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border-2 border-primary/30 animate-spin-reverse"></div>

            {/* Main image container */}
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="relative w-[90%] h-[90%] rounded-full overflow-hidden border-4 border-primary/40 animate-pulse-glow">
                <img
                  src="/1760376395190.jpg"
                  alt="Fresnel Jean Claude"
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            {/* Accent elements - floating chevrons */}
            <div className="absolute top-1/4 -left-4 sm:-left-8 text-primary/60 text-3xl sm:text-5xl font-mono font-bold animate-float-chevron">&lt;</div>
            <div className="absolute bottom-1/4 -right-4 sm:-right-8 text-primary/60 text-3xl sm:text-5xl font-mono font-bold animate-float-chevron" style={{ animationDelay: '2s' }}>&gt;</div>
          </div>
        </div>
      </div>

      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[40%] h-[60%] bg-primary/5 blur-[120px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-blue-500/5 blur-[100px] rounded-full -z-10 -translate-x-1/2 translate-y-1/2"></div>
    </section>
  );
};

export default Hero;
