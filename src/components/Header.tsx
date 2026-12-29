import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-navy-100 shadow-[0_2px_18px_rgba(12,31,56,0.05)]'
            : 'bg-navy-950/35 backdrop-blur-sm border-b border-white/12'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[4.5rem] flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#inicio"
            aria-label={CLINIC_INFO.legalName}
            className="whitespace-nowrap shrink-0 focus-visible:rounded-sm"
          >
            <ClinicLogo variant={scrolled ? 'dark' : 'light'} compact />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[0.875rem] font-medium whitespace-nowrap shrink-0 transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                  scrolled
                    ? 'text-navy-800/85 hover:text-navy-950 after:bg-gold-500'
                    : 'text-white/90 hover:text-white after:bg-gold-300'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[0.8125rem] font-semibold tracking-wide whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 cursor-pointer ${
                scrolled
                  ? 'bg-navy-900 text-white hover:bg-navy-800'
                  : 'bg-gold-400 text-navy-950 hover:bg-gold-300'
              }`}
            >
              Marcar Consulta
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors cursor-pointer ${
                scrolled
                  ? 'text-navy-900 hover:bg-navy-50'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div
            className="absolute inset-0 bg-navy-950/65 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative ml-auto h-full w-full max-w-xs bg-navy-900 text-white flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/12">
                <ClinicLogo variant="light" compact />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3.5 text-base font-medium text-white/90 hover:text-gold-300 border-b border-white/10 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onBookClick();
                }}
                className="mt-8 w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold bg-gold-400 text-navy-950 hover:bg-gold-300 rounded-sm transition-colors cursor-pointer"
              >
                Marcar Consulta
              </button>
            </div>

            <div className="pt-6 border-t border-white/12 text-sm text-white/80 space-y-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-gold-300 font-medium tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <p className="text-xs leading-relaxed text-white/65">
                {CLINIC_INFO.streetAddress}
                <br />
                {CLINIC_INFO.postalCode} {CLINIC_INFO.city}, {CLINIC_INFO.country}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
