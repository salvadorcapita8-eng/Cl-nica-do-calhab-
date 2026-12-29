import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  PERIOD_OPTIONS,
} from '../data/clinicData';
import { Reveal } from './Reveal';

interface BookingFormSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  period: string;
  message: string;
  demoAcknowledged: boolean;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  demoAcknowledged?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  period: PERIOD_OPTIONS[2],
  message: '',
  demoAcknowledged: false,
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 3) {
    errors.name = 'Por favor, indique o seu nome completo (mínimo 3 caracteres).';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    errors.phone = 'Por favor, indique um número de telefone válido (mínimo 9 dígitos).';
  }

  if (values.email.trim().length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      errors.email = 'O endereço de email introduzido não parece válido.';
    }
  }

  if (!values.service) {
    errors.service = 'Selecione o motivo ou área de consulta pretendida.';
  }

  if (!values.demoAcknowledged) {
    errors.demoAcknowledged =
      'Confirme que compreende que este formulário ainda não envia dados automaticamente.';
  }

  return errors;
}

export function BookingFormSection({ preselectedService }: BookingFormSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedData(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({
        ...values,
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
      setCopiedSummary(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const summaryText = [
      `Pedido de consulta — ${CLINIC_INFO.legalName}`,
      `Nome: ${submittedData.name}`,
      `Telefone: ${submittedData.phone}`,
      submittedData.email ? `Email: ${submittedData.email}` : null,
      `Área pretendida: ${submittedData.service}`,
      `Período preferencial: ${submittedData.period}`,
      submittedData.message ? `Observações: ${submittedData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedData(null);
    setCopiedSummary(false);
  };

  return (
    <section id="marcacao" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left intro */}
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
              <span className="text-[0.8125rem] font-medium text-gold-600">
                Pedido de Consulta
              </span>
            </div>

            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-semibold tracking-tight text-navy-900">
              Prepare o seu pedido de marcação.
            </h2>

            <p className="mt-5 text-[0.98rem] leading-[1.72] text-navy-800/80">
              Preencha os dados abaixo para organizar o seu pedido de consulta. A validação
              confirma que todas as informações essenciais estão prontas antes de contactar
              a clínica.
            </p>

            {/* Clear honest demonstration notice */}
            <div className="mt-8 p-5 bg-gold-100/55 border border-gold-400/45 text-navy-900">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <div className="text-[0.875rem] leading-relaxed">
                  <p className="font-semibold text-navy-900">
                    Aviso de demonstração sem envio automático
                  </p>
                  <p className="mt-1.5 text-navy-800/85">
                    Este website encontra-se em modo de demonstração e ainda não possui
                    servidor ou serviço de email ligado. Os dados introduzidos são
                    validados apenas no seu navegador e{' '}
                    <strong className="font-semibold">não são enviados nem guardados</strong>.
                  </p>
                  <p className="mt-2 text-navy-800/85">
                    Para marcar efetivamente uma consulta, ligue para{' '}
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-2 tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right form or validated summary */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="bg-surface border border-navy-100 p-7 sm:p-10">
              {submittedData ? (
                <div className="space-y-7" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy-900">
                        Resumo validado com sucesso
                      </h3>
                      <p className="mt-2 text-[0.92rem] leading-relaxed text-navy-800/80">
                        Os dados abaixo foram validados localmente. Recordamos que{' '}
                        <strong className="font-semibold text-navy-900">
                          nenhum pedido foi enviado automaticamente
                        </strong>{' '}
                        por não existir ainda um servidor configurado.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-white border border-navy-100 divide-y divide-navy-100 text-sm">
                    <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-navy-700/70">Nome</dt>
                      <dd className="sm:col-span-2 font-medium text-navy-900">
                        {submittedData.name}
                      </dd>
                    </div>
                    <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-navy-700/70">Telefone</dt>
                      <dd className="sm:col-span-2 font-medium text-navy-900 tabular-nums">
                        {submittedData.phone}
                      </dd>
                    </div>
                    {submittedData.email && (
                      <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="text-navy-700/70">Email</dt>
                        <dd className="sm:col-span-2 font-medium text-navy-900">
                          {submittedData.email}
                        </dd>
                      </div>
                    )}
                    <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-navy-700/70">Área pretendida</dt>
                      <dd className="sm:col-span-2 font-medium text-navy-900">
                        {submittedData.service}
                      </dd>
                    </div>
                    <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="text-navy-700/70">Preferência</dt>
                      <dd className="sm:col-span-2 font-medium text-navy-900">
                        {submittedData.period}
                      </dd>
                    </div>
                    {submittedData.message && (
                      <div className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="text-navy-700/70">Observações</dt>
                        <dd className="sm:col-span-2 text-navy-800/85 whitespace-pre-wrap">
                          {submittedData.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white hover:bg-navy-800 text-sm font-semibold rounded-sm transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4" />
                      Ligar {CLINIC_INFO.phoneDisplay}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-white text-navy-900 border border-navy-200 hover:border-gold-500 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4 text-gold-600" />
                          Resumo copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar resumo
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-navy-700 hover:text-navy-950 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Novo pedido
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-navy-900 mb-2"
                      >
                        Nome completo <span className="text-gold-600">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        placeholder="Ex.: Nome e apelido"
                        className={`w-full px-4 py-3 bg-white border text-sm text-navy-900 placeholder:text-navy-700/40 rounded-sm transition-colors ${
                          errors.name
                            ? 'border-red-700 focus-visible:outline-red-700'
                            : 'border-navy-200 focus:border-navy-900'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="booking-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-navy-900 mb-2"
                      >
                        Telefone <span className="text-gold-600">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        placeholder="Ex.: +351 9XX XXX XXX"
                        className={`w-full px-4 py-3 bg-white border text-sm text-navy-900 placeholder:text-navy-700/40 rounded-sm transition-colors tabular-nums ${
                          errors.phone
                            ? 'border-red-700 focus-visible:outline-red-700'
                            : 'border-navy-200 focus:border-navy-900'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="booking-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-medium text-navy-900 mb-2"
                      >
                        Email <span className="text-navy-700/55 font-normal">(opcional)</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'booking-email-error' : undefined}
                        placeholder="nome@exemplo.pt"
                        className={`w-full px-4 py-3 bg-white border text-sm text-navy-900 placeholder:text-navy-700/40 rounded-sm transition-colors ${
                          errors.email
                            ? 'border-red-700 focus-visible:outline-red-700'
                            : 'border-navy-200 focus:border-navy-900'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="booking-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-medium text-navy-900 mb-2"
                      >
                        Área de consulta <span className="text-gold-600">*</span>
                      </label>
                      <select
                        id="booking-service"
                        value={values.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'booking-service-error' : undefined
                        }
                        className={`w-full px-4 py-3 bg-white border text-sm text-navy-900 rounded-sm transition-colors ${
                          errors.service
                            ? 'border-red-700 focus-visible:outline-red-700'
                            : 'border-navy-200 focus:border-navy-900'
                        }`}
                      >
                        <option value="">Selecione uma opção</option>
                        {DENTAL_SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Consulta de avaliação geral">
                          Consulta de avaliação geral
                        </option>
                        <option value="Outro motivo">Outro motivo</option>
                      </select>
                      {errors.service && (
                        <p
                          id="booking-service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-period"
                      className="block text-sm font-medium text-navy-900 mb-2"
                    >
                      Período preferencial
                    </label>
                    <select
                      id="booking-period"
                      value={values.period}
                      onChange={(e) => handleChange('period', e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-navy-200 focus:border-navy-900 text-sm text-navy-900 rounded-sm transition-colors"
                    >
                      {PERIOD_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-navy-900 mb-2"
                    >
                      Mensagem ou observações{' '}
                      <span className="text-navy-700/55 font-normal">(opcional)</span>
                    </label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Descreva brevemente o motivo do contacto ou disponibilidade."
                      className="w-full px-4 py-3 bg-white border border-navy-200 focus:border-navy-900 text-sm text-navy-900 placeholder:text-navy-700/40 rounded-sm transition-colors resize-y"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={values.demoAcknowledged}
                        onChange={(e) =>
                          handleChange('demoAcknowledged', e.target.checked)
                        }
                        aria-invalid={Boolean(errors.demoAcknowledged)}
                        className="mt-1 h-4 w-4 accent-[#0C1F38] shrink-0"
                      />
                      <span className="text-[0.84rem] leading-relaxed text-navy-800/85">
                        Compreendo que este formulário faz parte de uma demonstração sem
                        backend ativo e que os meus dados não serão enviados automaticamente.
                      </span>
                    </label>
                    {errors.demoAcknowledged && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.demoAcknowledged}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-7 py-3.5 bg-navy-900 text-white hover:bg-navy-800 text-sm font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Validar pedido de consulta
                    </button>

                    <span className="text-xs text-navy-700/65">
                      Campos assinalados com <span className="text-gold-600">*</span> são
                      obrigatórios.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
