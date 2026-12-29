import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DENTAL_SERVICES,
  SERVICE_CATEGORIES,
  type DentalService,
  type ServiceCategory,
} from '../data/clinicData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (service: DentalService) => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectService,
  onBookService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

  const filteredServices =
    activeCategory === 'todos'
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="servicos" className="py-24 sm:py-32 bg-surface border-y border-navy-100/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-navy-100">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-[0.8125rem] font-medium text-gold-600">
                Serviços e Tratamentos
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-tight text-navy-900">
              Áreas clínicas de medicina dentária.
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-navy-800/78">
              As soluções apresentadas correspondem às principais áreas de cuidado em
              medicina dentária, sujeitas sempre a avaliação clínica presencial na clínica.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="tablist"
            aria-label="Filtrar áreas de tratamento"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-[0.8125rem] font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-800/80 border-navy-100 hover:border-gold-400 hover:text-navy-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const hasImage = Boolean(service.image) && activeCategory === 'todos';
            const spanClass =
              hasImage && service.id === 'medicina-geral'
                ? 'lg:col-span-2'
                : 'lg:col-span-1';

            return (
              <article
                key={service.id}
                className={`${spanClass} group bg-white border border-navy-100/90 hover:border-gold-400/70 transition-colors duration-250 flex flex-col overflow-hidden`}
              >
                {service.image && (
                  <div
                    className={`relative overflow-hidden bg-navy-900/5 ${
                      hasImage && service.id === 'medicina-geral'
                        ? 'aspect-[16/9] lg:aspect-[21/9]'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-7 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-navy-700/65">
                    <span className="tabular-nums font-semibold text-gold-600">
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                  </div>

                  <h3 className="mt-3 font-display text-[1.75rem] leading-[1.18] font-semibold text-navy-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[0.9375rem] leading-[1.68] text-navy-800/78 flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-7 pt-5 border-t border-navy-100/80 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-navy-900 hover:text-gold-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Ver detalhes
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookService(service.title)}
                      className="text-[0.8125rem] font-medium text-gold-600 hover:text-navy-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Pedir avaliação
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-navy-700/65 max-w-3xl">
          Nota: A disponibilidade específica de cada ato clínico e o respetivo plano de
          tratamento devem ser confirmados diretamente junto da {` `}
          Clínica Dentária do Calhabé, Lda.
        </p>
      </div>
    </section>
  );
}
