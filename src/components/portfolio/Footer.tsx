import React from 'react';
import { SiGmail, SiGithub, SiFacebook, SiWhatsapp } from 'react-icons/si';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../locales/translations';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].footer;

  const socialLinks = [
    {
      name: 'Gmail',
      icon: SiGmail,
      href: 'mailto:fresneljeanclaudecossou64@gmail.com',
      color: '#EA4335',
      hoverColor: 'hover:bg-[#EA4335]/10 hover:border-[#EA4335]/40'
    },
    {
      name: 'GitHub',
      icon: SiGithub,
      href: 'https://github.com/Fresnel11',
      color: theme === 'dark' ? '#ffffff' : '#000000',
      hoverColor: 'hover:bg-foreground/10 hover:border-foreground/40'
    },
    {
      name: 'Facebook',
      icon: SiFacebook,
      href: 'https://www.facebook.com/fresnel.cossou.501/',
      color: '#1877F2',
      hoverColor: 'hover:bg-[#1877F2]/10 hover:border-[#1877F2]/40'
    },
    {
      name: 'WhatsApp',
      icon: SiWhatsapp,
      href: 'https://wa.me/2290141182306',
      color: '#25D366',
      hoverColor: 'hover:bg-[#25D366]/10 hover:border-[#25D366]/40'
    }
  ];

  return (
    <footer className="py-16 sm:py-24 border-t border-border/10">
      <div className="container mx-auto px-4 sm:px-6 text-center space-y-8 sm:space-y-12">
        <div className="space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-foreground px-4">
            {t.title}
          </h2>
          <p className="text-sm md:text-base font-medium text-foreground/40 max-w-md mx-auto leading-relaxed px-4">
            {t.description}
          </p>
        </div>

        <div className="flex justify-center items-center gap-4 sm:gap-8">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-foreground/5 border border-foreground/10 transition-all duration-300 group ${social.hoverColor}`}
              title={social.name}
            >
              <social.icon
                size={20}
                className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform"
                style={{ color: social.color }}
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
