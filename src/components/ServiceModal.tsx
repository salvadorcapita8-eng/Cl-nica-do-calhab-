import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { DentalService } from '../data/clinicData';
import { SafeImage } from './SafeImage';

interface ServiceModalProps {
  service: DentalService | null;
  onClose: () => void;
  onBook: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBook }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="absolute inset-0 bg-navy-950/68 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl bg-white text-navy-900 shadow-2xl border border-navy-100 max-h-[90vh] overflow-y-auto">
        {service.image && (
          <div className="relative aspect-[16/8] overflow-hidden bg-navy-900">
            <SafeImage
              src={service.image}
              alt={service.imageAlt ?? service.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center bg-white/92 text-navy-900 hover:bg-navy-900 hover:text-white border border-navy-100 rounded-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-7 sm:p-9">
          <div className="flex items-center gap-2 text-xs text-navy-700/70">
            <span className="font-semibold text-gold-600 tabular-nums">
              {service.number}.
            </span>
            <span aria-hidden="true">·</span>
            <span>{service.categoryLabel}</span>
          </div>

          <h3
            id="service-modal-title"
            className="mt-2 font-display text-3xl font-semibold text-navy-900 leading-tight"
          >
            {service.title}
          </h3>

          <p className="mt-4 text-[0.95rem] leading-[1.72] text-navy-800/82">
            {service.fullDescription}
          </p>

          <div className="mt-7 pt-6 border-t border-navy-100">
            <p className="text-xs font-semibold tracking-wide text-navy-700/75 mb-4">
              Aspetos normalmente abordados nesta área
            </p>
            <ul className="space-y-2.5">
              {service.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-[0.9rem] text-navy-800/85"
                >
                  <Check className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-navy-100">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-navy-700 hover:text-navy-950 transition-colors cursor-pointer"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(service.title);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white hover:bg-navy-800 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              Solicitar avaliação
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
