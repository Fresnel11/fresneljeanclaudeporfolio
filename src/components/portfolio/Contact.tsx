import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../locales/translations';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <section id="contacts" className="py-16 sm:py-24 md:py-48 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-start">
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-8 sm:w-12 h-[1px] bg-primary"></div>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/60">{t.sectionTitle}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight whitespace-pre-line">
                {t.title}
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="space-y-8 sm:space-y-12">
              <div className="space-y-2 group relative">
                <label className={`text-sm font-medium transition-colors duration-300 ${focusedField === 'name' ? 'text-primary' : 'text-white/70'}`}>
                  {t.nameLabel}
                </label>
                <div className="relative">
                  <Input
                    placeholder={t.namePlaceholder}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-transparent !border-0 !border-b border-border/60 rounded-none px-0 h-10 sm:h-12 !ring-0 !ring-offset-0 !outline-none focus-visible:!ring-0 focus-visible:!ring-offset-0 focus-visible:!outline-none transition-all placeholder:text-white/30 text-base shadow-none"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary origin-center pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="space-y-2 group relative">
                <label className={`text-sm font-medium transition-colors duration-300 ${focusedField === 'email' ? 'text-primary' : 'text-white/70'}`}>
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <Input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-transparent !border-0 !border-b border-border/60 rounded-none px-0 h-10 sm:h-12 !ring-0 !ring-offset-0 !outline-none focus-visible:!ring-0 focus-visible:!ring-offset-0 focus-visible:!outline-none transition-all placeholder:text-white/30 text-base shadow-none"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary origin-center pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="space-y-2 group relative">
                <label className={`text-sm font-medium transition-colors duration-300 ${focusedField === 'message' ? 'text-primary' : 'text-white/70'}`}>
                  {t.messageLabel}
                </label>
                <div className="relative">
                  <Textarea
                    placeholder={t.messagePlaceholder}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-transparent !border-0 !border-b border-border/60 rounded-none px-0 min-h-[100px] sm:min-h-[120px] !ring-0 !ring-offset-0 !outline-none focus-visible:!ring-0 focus-visible:!ring-offset-0 focus-visible:!outline-none transition-all resize-none placeholder:text-white/30 text-base shadow-none"
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary origin-center pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="pt-4 sm:pt-8">
                <Button size="lg" className="rounded-none h-12 sm:h-14 px-8 sm:px-12 text-sm sm:text-base font-semibold bg-primary hover:bg-primary/90 text-white transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 w-full sm:w-auto">
                  {t.submitButton}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


