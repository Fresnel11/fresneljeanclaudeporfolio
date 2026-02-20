import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { useLanguage } from '../../contexts/LanguageContext';
import { translations } from '../../locales/translations';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../../config/emailjs';
import { CheckCircle2, XCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString(language === 'fr' ? 'fr-FR' : 'en-US'),
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-12">
              <div className="space-y-2 group relative">
                <label className={`text-sm font-medium transition-colors duration-300 ${focusedField === 'name' ? 'text-primary' : 'text-white/70'}`}>
                  {t.nameLabel}
                </label>
                <div className="relative">
                  <Input
                    placeholder={t.namePlaceholder}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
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
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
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
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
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
                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="rounded-none h-12 sm:h-14 px-8 sm:px-12 text-sm sm:text-base font-semibold bg-primary hover:bg-primary/90 text-white transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (language === 'fr' ? 'Envoi...' : 'Sending...') : t.submitButton}
                </Button>
                
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4"
                    >
                      <Alert className="border-green-500/50 bg-green-500/10">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <AlertTitle className="text-green-500">
                          {language === 'fr' ? 'Succès !' : 'Success!'}
                        </AlertTitle>
                        <AlertDescription className="text-green-400">
                          {language === 'fr' ? 'Votre message a été envoyé avec succès. Je vous répondrai bientôt !' : 'Your message has been sent successfully. I will reply soon!'}
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-4"
                    >
                      <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>
                          {language === 'fr' ? 'Erreur' : 'Error'}
                        </AlertTitle>
                        <AlertDescription>
                          {language === 'fr' ? 'Une erreur s\'est produite lors de l\'envoi. Veuillez réessayer.' : 'An error occurred while sending. Please try again.'}
                        </AlertDescription>
                      </Alert>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


