import { MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-block">
              <ClinicLogo variant="light" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-white/70 max-w-sm">
              {CLINIC_INFO.legalName} — Cuidados de medicina dentária em Coimbra com
              atenção, rigor clínico e comunicação clara.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-gold-300 tracking-wide mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm text-white/78">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#marcacao"
                  className="hover:text-gold-300 transition-colors"
                >
                  Pedido de Consulta
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-gold-300 tracking-wide mb-4">
              Contactos
            </p>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.streetAddress}
                  <br />
                  {CLINIC_INFO.postalCode} {CLINIC_INFO.city}, {CLINIC_INFO.country}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-300 shrink-0" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-gold-300 transition-colors tabular-nums font-medium"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/58">
          <p>
            © {currentYear} {CLINIC_INFO.legalName}. Demonstração comercial de website.
          </p>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-left sm:text-right text-white/70 hover:text-gold-300 underline underline-offset-4 transition-colors cursor-pointer"
          >
            Nota de demonstração e privacidade
          </button>
        </div>
      </div>
    </footer>
  );
}
