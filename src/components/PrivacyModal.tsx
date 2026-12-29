import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="absolute inset-0 bg-navy-950/68 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-white text-navy-900 border border-navy-100 shadow-2xl p-7 sm:p-9 max-h-[88vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center text-navy-800 hover:bg-navy-50 rounded-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3
          id="privacy-modal-title"
          className="font-display text-3xl font-semibold text-navy-900 pr-8"
        >
          Nota de demonstração e privacidade
        </h3>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-navy-800/82">
          <p>
            Esta página constitui uma demonstração comercial preparada para apresentação à{' '}
            <strong className="font-semibold text-navy-900">
              {CLINIC_INFO.legalName}
            </strong>
            .
          </p>
          <p>
            Os únicos dados institucionais confirmados apresentados neste website são a
            denominação comercial, a morada ({CLINIC_INFO.fullAddress}) e o número de
            telefone ({CLINIC_INFO.phoneDisplay}). Não foram incluídos emails, horários de
            funcionamento, nomes de médicos, testemunhos ou credenciais fictícias.
          </p>
          <p>
            O formulário de pedido de consulta funciona exclusivamente no navegador para
            efeitos de validação. Nenhum dado pessoal é recolhido, armazenado em servidor
            ou enviado automaticamente nesta versão de demonstração.
          </p>
          <p>
            Antes de uma publicação oficial, a entidade deverá rever os conteúdos clínicos,
            inserir os horários e equipa oficiais, adicionar a política de privacidade e
            litígios de consumo aplicáveis em Portugal e ligar o formulário a um serviço
            de receção autorizado.
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-navy-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-navy-900 text-white hover:bg-navy-800 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
