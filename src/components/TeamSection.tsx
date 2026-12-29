import { CLINIC_IMAGES, CLINIC_INFO, TEAM_PILLARS } from '../data/clinicData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function TeamSection() {
  return (
    <section id="equipa" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Narrative */}
          <Reveal className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-[0.8125rem] font-medium text-gold-600">
                Equipa Clínica
              </span>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight text-navy-900">
              Acompanhamento dedicado e trabalho coordenado.
            </h2>

            <p className="mt-6 text-[0.98rem] leading-[1.75] text-navy-800/80">
              O cuidado prestado na {CLINIC_INFO.legalName} assenta numa atuação profissional
              comprometida com a saúde oral, a discrição clínica e a comunicação clara com
              cada paciente.
            </p>

            <div className="mt-9 space-y-6">
              {TEAM_PILLARS.map((pillar) => (
                <div key={pillar.title} className="pt-5 border-t border-navy-100">
                  <h3 className="text-[0.98rem] font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] leading-[1.65] text-navy-800/74">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-relaxed text-navy-700/70 bg-surface border border-navy-100 p-4">
              Nesta demonstração comercial não são apresentados nomes, fotografias
              individuais ou qualificações profissionais. Os perfis oficiais da equipa
              poderão ser adicionados aquando da validação final pela clínica.
            </p>
          </Reveal>

          {/* Editorial photograph */}
          <Reveal delayMs={100} className="lg:col-span-7 flex flex-col">
            <div className="relative overflow-hidden bg-surface flex-1 min-h-[320px] sm:min-h-[420px]">
              <SafeImage
                src={CLINIC_IMAGES.teamCollaboration}
                alt="Imagem ilustrativa de colaboração clínica entre profissionais de medicina dentária."
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="mt-3 text-xs text-navy-700/70">
              Imagem ilustrativa representativa da colaboração clínica multidisciplinar.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
