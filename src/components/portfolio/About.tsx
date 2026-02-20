import React from 'react';
import { Code2, Smartphone, Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../locales/translations';
import { motion, Variants, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';

const Counter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration: duration, ease: "easeOut" });
    }
  }, [isInView, count, value, duration]);

  return <motion.span ref={ref} className="inline-block">{rounded}</motion.span>;
};

const About: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].about;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const textVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section id="about" className="py-8 sm:py-12 md:py-20 lg:py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-center">
        {/* Left column: Services */}
        <motion.div
          className="relative space-y-8 sm:space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Vertical line with dots from mockup */}
          <div className="hidden sm:block absolute left-6 top-6 bottom-6 w-[1px] bg-white/10 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/40"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/40"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary/40"></div>
          </div>

          <div className="space-y-8 sm:space-y-16">
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05, x: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="flex items-center gap-4 sm:gap-10 group cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-background border border-border group-hover:border-primary/50 transition-colors duration-500 rounded-none flex-shrink-0">
                <Code2 className="text-white/60 group-hover:text-primary transition-colors" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white/80 group-hover:text-white transition-colors">
                {t.websiteDev}
              </h3>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05, x: 18 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="flex items-center gap-4 sm:gap-10 group translate-x-2 sm:translate-x-4 md:translate-x-8 cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-background border border-border group-hover:border-primary/50 transition-colors duration-500 rounded-none flex-shrink-0">
                <Smartphone className="text-white/60 group-hover:text-primary transition-colors" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white/80 group-hover:text-white transition-colors">
                {t.appDev}
              </h3>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05, x: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="flex items-center gap-4 sm:gap-10 group cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-background border border-border group-hover:border-primary/50 transition-colors duration-500 rounded-none flex-shrink-0">
                <Globe className="text-white/60 group-hover:text-primary transition-colors" size={20} />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-white/80 group-hover:text-white transition-colors">
                {t.hosting}
              </h3>
            </motion.div>
          </div>
        </motion.div>

        {/* Right column: About text + stats */}
        <motion.div
          className="space-y-8 sm:space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="space-y-4 sm:space-y-6">
            <motion.h2 variants={textVariants} className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
              {t.title}
            </motion.h2>
            <motion.p variants={textVariants} className="text-base sm:text-lg md:text-xl leading-relaxed text-secondary-foreground">
              {t.description}
            </motion.p>
          </div>

          <motion.div variants={textVariants} className="grid grid-cols-3 gap-4 sm:gap-8 md:gap-16 pt-4 sm:pt-8">
            <div className="space-y-1 sm:space-y-2">
              <p className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary">
                <Counter value={120} /> <span className="text-2xl sm:text-3xl inline-block">+</span>
              </p>
              <p className="text-xs sm:text-sm md:text-base font-medium text-foreground/40 uppercase tracking-widest leading-tight whitespace-pre-line">
                {t.completedProjects}
              </p>
            </div>
            <div className="space-y-1 sm:space-y-2">
              <p className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary">
                <Counter value={95} /> <span className="text-2xl sm:text-3xl inline-block">%</span>
              </p>
              <p className="text-xs sm:text-sm md:text-base font-medium text-foreground/40 uppercase tracking-widest leading-tight whitespace-pre-line">
                {t.clientSatisfaction}
              </p>
            </div>
            <div className="space-y-1 sm:space-y-2">
              <p className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-primary">
                <Counter value={2} /> <span className="text-2xl sm:text-3xl inline-block">+</span>
              </p>
              <p className="text-xs sm:text-sm md:text-base font-medium text-foreground/40 uppercase tracking-widest leading-tight whitespace-pre-line">
                {t.yearsExperience}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
