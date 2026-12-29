import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Reveal } from './Reveal';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contactos"
      className="py-24 sm:py-32 bg-surface border-t border-navy-100/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
            <span className="text-[0.8125rem] font-medium text-gold-600">
              Contactos e Localização
            </span>
          </div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-tight text-navy-900">
            Visite-nos no Calhabé, em Coimbra.
          </h2>
          <p className="mt-4 text-[0.98rem] leading-[1.7] text-navy-800/78">
            Para marcações, confirmação de disponibilidade ou esclarecimentos, o contacto
            direto é efetuado através do telefone da clínica.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact details panel */}
          <Reveal className="lg:col-span-5 bg-white border border-navy-100 p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold text-gold-600 tracking-wide">
                  Entidade
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-navy-900 leading-snug">
                  {CLINIC_INFO.legalName}
                </p>
              </div>

              <div className="pt-6 border-t border-navy-100 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-navy-700/70">Morada</p>
                  <p className="mt-1.5 text-[0.975rem] leading-relaxed text-navy-900 font-medium">
                    {CLINIC_INFO.streetAddress}
                    <br />
                    {CLINIC_INFO.postalCode} {CLINIC_INFO.city}, {CLINIC_INFO.country}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600 hover:text-navy-900 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Morada copiada
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar morada
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-navy-100 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-navy-700/70">Telefone</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-1.5 inline-block text-xl font-semibold text-navy-900 hover:text-gold-600 transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-navy-700/65">
                    Chamada para a rede fixa nacional.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-navy-100 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-navy-700/70">
                    Horário e correio eletrónico
                  </p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-navy-800/78">
                    Por confirmar diretamente junto da clínica através do número{' '}
                    <span className="tabular-nums font-medium text-navy-900">
                      {CLINIC_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-navy-900 text-white hover:bg-navy-800 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                Ligar agora
              </a>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-navy-900 border border-navy-200 hover:border-gold-500 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                Ver direções
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          {/* Map embed */}
          <Reveal
            delayMs={90}
            className="lg:col-span-7 bg-white border border-navy-100 flex flex-col overflow-hidden min-h-[380px] sm:min-h-[460px]"
          >
            <div className="relative flex-1 bg-navy-50">
              <iframe
                title={`Mapa de localização da ${CLINIC_INFO.legalName}`}
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
              />
            </div>
            <div className="px-6 py-4 bg-white border-t border-navy-100 flex flex-wrap items-center justify-between gap-3 text-xs text-navy-700/75">
              <span>{CLINIC_INFO.fullAddress}</span>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-900 hover:text-gold-600 transition-colors inline-flex items-center gap-1"
              >
                Abrir no Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
