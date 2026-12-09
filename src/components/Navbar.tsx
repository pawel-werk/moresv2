import React, { useState, useEffect } from 'react';
import { MenuIcon, XIcon } from './Icons';
import { Logo, LogoFallback } from './Logo';
import { scrollToSection } from '../utils/scrollToSection';

const links = [
  { name: 'Oferta', href: '#oferta' },
  { name: 'Produkcja', href: '#produkcja' },
  { name: 'Realizacje', href: '#realizacje' },
  { name: 'Katalog', href: '#/katalog' },
  { name: 'Usługi CNC', href: '#/cnc' },
  { name: 'Kontakt', href: '#kontakt' },
];

// Mapowanie ID sekcji na stronie głównej do linków w navbarze
const sectionMap: { id: string; href: string }[] = [
  { id: 'oferta', href: '#oferta' },
  { id: 'produkcja', href: '#produkcja' },
  { id: 'realizacje', href: '#realizacje' },
  { id: 'catalog-teaser', href: '#/katalog' },
  { id: 'katalog', href: '#/katalog' },
  { id: 'catalog', href: '#/katalog' },
  { id: 'kontakt', href: '#kontakt' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const updateActiveState = () => {
      setIsScrolled(window.scrollY > 20);

      const currentHash = window.location.hash;

      // 1. Sprawdź czy jesteśmy na podstronie (#/katalog, #/cnc)
      if (currentHash.startsWith('#/katalog')) {
        setActiveHref('#/katalog');
        return;
      }
      if (currentHash.startsWith('#/cnc')) {
        setActiveHref('#/cnc');
        return;
      }

      // 2. Jeśli jesteśmy na stronie głównej, sprawdź aktualną sekcję (Scroll Spy)
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (isAtBottom && document.getElementById('kontakt')) {
        setActiveHref('#kontakt');
        return;
      }

      // Offset uwzględniający wysokość sticky navbara + zapas
      const scrollOffset = 160;
      let currentSection = '';
      let closestTop = -Infinity;

      for (const { id, href } of sectionMap) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= scrollOffset && rect.top > closestTop) {
            closestTop = rect.top;
            currentSection = href;
          }
        }
      }

      setActiveHref(currentSection);
    };

    updateActiveState();
    window.addEventListener('scroll', updateActiveState, { passive: true });
    window.addEventListener('hashchange', updateActiveState);

    return () => {
      window.removeEventListener('scroll', updateActiveState);
      window.removeEventListener('hashchange', updateActiveState);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Obsługa kliknięcia w logo
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const currentHash = window.location.hash;
    if (currentHash === '' || currentHash === '#' || currentHash === '#/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveHref('');
    }
    setIsOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setActiveHref(href);

    if (href.startsWith('#/')) {
      setIsOpen(false);
      return;
    }

    e.preventDefault();
    setIsOpen(false);
    scrollToSection(href);
  };

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-500 ${
        isScrolled ? 'bg-surface/90 backdrop-blur-md hairline-dark-b' : 'bg-night border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 md:h-20 transition-all">
        
        <a 
          href="#/" 
          onClick={handleLogoClick}
          className="inline-block group outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
          aria-label="Strona główna"
        >
          <div className="flex items-center gap-2 transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] origin-left">
            <Logo className="h-5 md:h-6" variant="light" />
            <LogoFallback variant="light" />
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[15px] font-normal transition-colors relative group py-1 cursor-pointer ${
                  isActive ? 'text-ivory' : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {link.name}
                <span 
                  className={`absolute left-0 bottom-0 w-full h-[1px] bg-copper transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-1.5 group-hover:translate-y-0 group-hover:opacity-100'
                  }`}
                ></span>
              </a>
            );
          })}
          <a 
            href="#kontakt" 
            onClick={(e) => handleNavClick(e, '#kontakt')}
            className="ml-4 bg-[linear-gradient(135deg,var(--color-copper),var(--color-gold))] text-night px-6 py-2.5 text-[15px] font-medium hover:brightness-110 hover:shadow-[0_0_15px_rgba(184,107,62,0.3)] transition-all rounded-sm cursor-pointer"
          >
            Zapytaj o wycenę
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-ivory hover:text-copper transition-colors"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-label="Otwórz menu"
        >
          <MenuIcon className="w-6 h-6" aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-night w-full h-[100dvh] flex flex-col pt-24 px-6">
          <button
            className="absolute top-6 right-6 p-3 text-ivory hover:text-copper transition-colors"
            onClick={() => setIsOpen(false)}
            aria-label="Zamknij menu"
          >
            <XIcon className="w-8 h-8" aria-hidden="true" />
          </button>
          <div className="flex flex-col gap-6 mt-12 font-sans">
            <a 
              href="#/" 
              onClick={handleLogoClick} 
              className={`text-2xl font-light transition-colors ${
                activeHref === '' ? 'text-copper' : 'text-ivory hover:text-copper'
              }`}
            >
              Strona główna
            </a>
            {links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-2xl font-light transition-colors cursor-pointer ${
                    isActive ? 'text-copper' : 'text-ivory/70 hover:text-copper'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a 
              href="#kontakt" 
              onClick={(e) => handleNavClick(e, '#kontakt')}
              className="mt-8 bg-[linear-gradient(135deg,var(--color-copper),var(--color-gold))] text-center text-night px-6 py-4 text-lg font-medium hover:brightness-110 transition-all rounded-sm cursor-pointer"
            >
              Zapytaj o wycenę
            </a>
          </div>
        </div>
      )}
    </header>
  );
};