import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { translations } from '../../locales/translations';
import { Button } from '../ui/button';
import { Languages, Menu, X, Sun, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = translations[language];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="#" className="text-lg sm:text-2xl font-bold tracking-tight">
          Fresnel Jean Claude
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.home}</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.about}</a>
          <a href="#projects" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.projects}</a>
          <a href="#contacts" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.contacts}</a>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            {language === 'fr' ? 'EN' : 'FR'}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full w-9 h-9"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border/40">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2">{t.nav.home}</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2">{t.nav.about}</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2">{t.nav.projects}</a>
            <a href="#contacts" onClick={() => setIsMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2">{t.nav.contacts}</a>
            <div className="flex items-center justify-between py-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="gap-2 justify-start px-0 hover:bg-transparent"
              >
                <Languages className="h-4 w-4" />
                {language === 'fr' ? 'Anglais' : 'Français'}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="gap-2 px-0 hover:bg-transparent"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4" /> <span>Mode Clair</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" /> <span>Mode Sombre</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
