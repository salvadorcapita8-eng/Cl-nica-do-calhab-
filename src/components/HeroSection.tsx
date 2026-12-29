import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] flex flex-col justify-between bg-navy-950 text-white overflow-hidden"
    >
      {/* Background photographic canvas */}
      <div className="absolute inset-0">
        <SafeImage
          src={CLINIC_IMAGES.heroReception}
          alt="Receção luminosa da clínica com mármore branco, detalhes em azul-marinho e iluminação dourada."
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured scrim ensuring crisp WCAG contrast over architectural daylight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/76 to-navy-950/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-navy-950/35"
        />
      </div>

      {/* Main editorial content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pt-40 sm:pb-20 my-auto">
        <div className="max-w-2xl">
          <div className="hero-stagger flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
            <span className="text-[0.8125rem] font-medium tracking-wide text-gold-300">
              Coimbra · Rua do Brasil 338
            </span>
          </div>

          <h1 className="hero-stagger-delay-1 font-display text-[clamp(2.65rem,5.4vw,4.65rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-white">
            Cuidados de medicina dentária com serenidade e rigor.
          </h1>

          <p className="hero-stagger-delay-2 mt-6 text-[1.02rem] sm:text-[1.1rem] leading-[1.7] text-white/82 max-w-xl">
            Na {CLINIC_INFO.legalName}, cada atendimento começa pela escuta atenta,
            pela clareza no diagnóstico e pelo respeito pelo conforto de quem nos visita
            em Coimbra.
          </p>

          <div className="hero-stagger-delay-3 mt-10 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gold-400 text-navy-950 hover:bg-gold-300 text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pedir marcação de consulta
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 px-1 py-2 text-sm font-medium text-white/92 hover:text-gold-300 border-b border-white/35 hover:border-gold-300 transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4 text-gold-300" />
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Quiet bottom information strip (verified facts only, no fake KPIs) */}
      <div className="relative z-10 border-t border-white/15 bg-navy-950/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-white/60">Morada</p>
              <p className="text-white/92 font-medium mt-0.5">
                {CLINIC_INFO.streetAddress}, {CLINIC_INFO.postalCode} {CLINIC_INFO.city}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 md:border-l md:border-white/12 md:pl-8">
            <Phone className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-white/60">Telefone direto</p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-white/92 hover:text-gold-300 font-medium mt-0.5 inline-block tabular-nums transition-colors"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between md:border-l md:border-white/12 md:pl-8">
            <div>
              <p className="text-xs text-white/60">Horário de atendimento</p>
              <p className="text-white/85 mt-0.5">A confirmar por contacto telefónico</p>
            </div>
            <a
              href="#clinica"
              className="hidden sm:inline-flex items-center text-xs font-medium text-gold-300 hover:text-white transition-colors whitespace-nowrap shrink-0 ml-4"
            >
              Conhecer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
