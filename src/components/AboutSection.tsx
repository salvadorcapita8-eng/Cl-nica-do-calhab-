import { ArrowRight } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinicData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="clinica" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left editorial photography */}
          <Reveal className="lg:col-span-6 flex flex-col">
            <div className="relative overflow-hidden bg-surface flex-1 min-h-[340px] sm:min-h-[420px]">
              <SafeImage
                src={CLINIC_IMAGES.waitingLounge}
                alt="Espaço de acolhimento sereno em tons claros, madeira natural e apontamentos em azul-marinho e dourado."
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-navy-700/70">
              Imagem ilustrativa da atmosfera de acolhimento pretendida para o espaço clínico.
            </p>
          </Reveal>

          {/* Right narrative */}
          <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-[0.8125rem] font-medium text-gold-600">
                A Clínica
              </span>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-semibold tracking-tight text-navy-900">
              Um espaço de cuidado oral orientado para a tranquilidade em Coimbra.
            </h2>

            <p className="mt-6 text-[0.98rem] leading-[1.78] text-navy-800/82 max-w-[60ch]">
              Localizada na {CLINIC_INFO.streetAddress}, na zona do Calhabé, a{' '}
              <strong className="font-semibold text-navy-900">
                {CLINIC_INFO.legalName}
              </strong>{' '}
              apresenta uma abordagem centrada no bem-estar do paciente, na clareza clínica e
              no acompanhamento contínuo da saúde oral.
            </p>

            <p className="mt-4 text-[0.98rem] leading-[1.78] text-navy-800/82 max-w-[60ch]">
              Acreditamos que uma consulta de medicina dentária deve começar por uma conversa
              cuidada: compreender cada necessidade, explicar as opções disponíveis com
              transparência e planear cada passo de forma serena e informada.
            </p>

            <div className="mt-10 pt-8 border-t border-navy-100 grid grid-cols-1 sm:grid-cols-3 gap-7">
              <div>
                <p className="font-display text-xl font-semibold text-navy-900">
                  Escuta atenta
                </p>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-navy-800/72">
                  Tempo dedicado para ouvir dúvidas e preocupações antes de qualquer decisão.
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-navy-900">
                  Clareza clínica
                </p>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-navy-800/72">
                  Explicação objetiva das opções de prevenção e tratamento adequadas.
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-navy-900">
                  Proximidade
                </p>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-navy-800/72">
                  Presença no Calhabé com acesso direto através de contacto telefónico.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#servicos"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
              >
                Explorar áreas de tratamento
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
