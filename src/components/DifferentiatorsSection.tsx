import { CLINIC_DIFFERENTIATORS } from '../data/clinicData';
import { Reveal } from './Reveal';

export function DifferentiatorsSection() {
  return (
    <section id="diferenciais" className="py-24 sm:py-32 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-2xl pb-14 border-b border-white/15">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold-400" aria-hidden="true" />
            <span className="text-[0.8125rem] font-medium text-gold-300">
              Diferenciais
            </span>
          </div>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-tight text-white">
            Princípios que orientam cada consulta.
          </h2>
          <p className="mt-4 text-[0.98rem] leading-[1.72] text-white/76">
            Mais do que realizar tratamentos, procuramos assegurar uma experiência serena,
            informada e respeitadora em todos os momentos do acompanhamento.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-0">
          {CLINIC_DIFFERENTIATORS.map((item, idx) => (
            <Reveal
              key={item.number}
              delayMs={idx * 45}
              className="py-9 border-b border-white/12 flex flex-col"
            >
              <span className="font-display text-2xl font-semibold text-gold-300 tabular-nums">
                {item.number}.
              </span>
              <h3 className="mt-4 text-[1.1rem] font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.925rem] leading-[1.72] text-white/72">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
