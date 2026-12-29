export const CLINIC_INFO = {
  legalName: 'Clínica Dentária do Calhabé, Lda.',
  shortName: 'Clínica do Calhabé',
  phoneDisplay: '+351 239 403 823',
  phoneHref: 'tel:+351239403823',
  streetAddress: 'Rua do Brasil 338',
  postalCode: '3030-243',
  city: 'Coimbra',
  country: 'Portugal',
  fullAddress: 'Rua do Brasil 338, 3030-243 Coimbra, Portugal',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+do+Brasil+338,+3030-243+Coimbra,+Portugal',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rua+do+Brasil+338,+3030-243+Coimbra,+Portugal&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const CLINIC_IMAGES = {
  heroReception: '/src/assets/images/hero_dental_clinic_1798541380469.jpg',
  waitingLounge: '/src/assets/images/clinic_interior_lounge_1798541380646.jpg',
  treatmentSuite: '/src/assets/images/dental_treatment_suite_1798541381416.jpg',
  aestheticsMacro: '/src/assets/images/dental_aesthetics_macro_1798541381300.jpg',
  teamCollaboration: '/src/assets/images/dental_team_collaboration_1798541381579.jpg',
} as const;

export type ServiceCategory = 'todos' | 'prevencao' | 'reabilitacao' | 'estetica';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  image?: string;
  imageAlt?: string;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todas as áreas' },
  { id: 'prevencao', label: 'Prevenção e saúde' },
  { id: 'reabilitacao', label: 'Reabilitação oral' },
  { id: 'estetica', label: 'Estética e alinhamento' },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'medicina-geral',
    number: '01',
    title: 'Medicina Dentária Geral',
    category: 'prevencao',
    categoryLabel: 'Prevenção e saúde',
    shortDescription:
      'Avaliação clínica completa, diagnóstico cuidado e tratamentos conservadores orientados para a preservação dos dentes naturais.',
    fullDescription:
      'A consulta de avaliação permite compreender o estado global da saúde oral e definir um plano de acompanhamento claro e adequado a cada paciente, privilegiando intervenções conservadoras.',
    focusAreas: [
      'Consulta de diagnóstico e observação clínica',
      'Restaurações dentárias diretas',
      'Acompanhamento de sensibilidade e desgaste',
      'Orientação para manutenção a longo prazo',
    ],
    image: CLINIC_IMAGES.treatmentSuite,
    imageAlt: 'Sala de tratamento dentário moderna, luminosa e equipada em tons de branco e azul-marinho.',
  },
  {
    id: 'higiene-prevencao',
    number: '02',
    title: 'Higiene Oral e Prevenção',
    category: 'prevencao',
    categoryLabel: 'Prevenção e saúde',
    shortDescription:
      'Consultas periódicas de manutenção destinadas a prevenir problemas gengivais, cáries e acumulação de placa bacteriana.',
    fullDescription:
      'A prevenção regular constitui a base de uma saúde oral estável. Durante a consulta são realizados os cuidados de higiene adequados e partilhadas recomendações práticas ajustadas ao dia a dia.',
    focusAreas: [
      'Remoção de tártaro e placa bacteriana',
      'Avaliação da saúde das gengivas',
      'Aconselhamento de escovagem e higiene interdentária',
      'Planeamento de revisões periódicas',
    ],
  },
  {
    id: 'implantologia-protese',
    number: '03',
    title: 'Implantologia e Prótese',
    category: 'reabilitacao',
    categoryLabel: 'Reabilitação oral',
    shortDescription:
      'Soluções de reabilitação oral planeadas para restituir a função mastigatória, o conforto e a harmonia do sorriso.',
    fullDescription:
      'Quando existe perda dentária ou necessidade de substituição de peças danificadas, cada caso é analisado individualmente para estudar as opções protéticas mais ajustadas do ponto de vista funcional e estético.',
    focusAreas: [
      'Estudo clínico de reabilitação oral',
      'Prótese fixa e removível',
      'Avaliação para colocação de implantes',
      'Controlo e acompanhamento pós-tratamento',
    ],
  },
  {
    id: 'estetica-dentaria',
    number: '04',
    title: 'Estética Dentária',
    category: 'estetica',
    categoryLabel: 'Estética e alinhamento',
    shortDescription:
      'Abordagens discretas e equilibradas que respeitam a naturalidade da cor, da forma e das proporções dentárias.',
    fullDescription:
      'Os cuidados estéticos procuram valorizar o sorriso de forma natural e conservadora, mediante avaliação prévia da integridade do esmalte e da saúde periodontal.',
    focusAreas: [
      'Avaliação de cor e tonalidade dentária',
      'Branqueamento sob supervisão clínica',
      'Harmonização de pequenas alterações de forma',
      'Planeamento estético personalizado',
    ],
    image: CLINIC_IMAGES.aestheticsMacro,
    imageAlt: 'Escala de tonalidades dentárias em cerâmica e instrumentos de diagnóstico sobre bandeja branca com detalhe dourado.',
  },
  {
    id: 'ortodontia',
    number: '05',
    title: 'Ortodontia',
    category: 'estetica',
    categoryLabel: 'Estética e alinhamento',
    shortDescription:
      'Avaliação do alinhamento dentário e da oclusão, visando o equilíbrio funcional e a facilidade de higienização.',
    fullDescription:
      'O estudo ortodôntico analisa a relação entre os dentes e as estruturas de suporte, orientando opções de correção adequadas a diferentes idades e necessidades clínicas.',
    focusAreas: [
      'Análise de alinhamento e mordida',
      'Orientação de opções ortodônticas',
      'Consultas regulares de controlo',
      'Acompanhamento em fase de contenção',
    ],
  },
  {
    id: 'endodontia-cirurgia',
    number: '06',
    title: 'Endodontia e Cirurgia Oral',
    category: 'reabilitacao',
    categoryLabel: 'Reabilitação oral',
    shortDescription:
      'Cuidados dedicados ao alívio da dor, tratamento da polpa dentária e pequenas intervenções cirúrgicas em ambiente controlado.',
    fullDescription:
      'Situações de inflamação, infeção ou necessidade de extração são conduzidas com rigor técnico, explicação prévia de cada etapa e atenção ao conforto do paciente.',
    focusAreas: [
      'Avaliação de dor ou urgência dentária',
      'Tratamento endodôntico conservador',
      'Pequenas cirurgias e extrações simples',
      'Recomendações claras de recuperação',
    ],
  },
];

export interface ClinicDifferentiator {
  number: string;
  title: string;
  description: string;
}

export const CLINIC_DIFFERENTIATORS: ClinicDifferentiator[] = [
  {
    number: '01',
    title: 'Atendimento próximo e humano',
    description:
      'Cada consulta é conduzida com tempo para ouvir preocupações, esclarecer dúvidas e respeitar o ritmo de quem procura a clínica.',
  },
  {
    number: '02',
    title: 'Avaliação rigorosa e transparente',
    description:
      'As opções de tratamento são explicadas em linguagem acessível, permitindo decisões informadas sobre cada etapa do plano clínico.',
  },
  {
    number: '03',
    title: 'Ambiente calmo e acolhedor',
    description:
      'Um espaço pensado para transmitir serenidade, ordem e conforto desde a receção até à sala de tratamento.',
  },
  {
    number: '04',
    title: 'Localização acessível no Calhabé',
    description:
      'Situada na Rua do Brasil 338, em Coimbra, facilitando o acesso de moradores, famílias e profissionais da cidade.',
  },
  {
    number: '05',
    title: 'Foco na prevenção contínua',
    description:
      'Valorização de hábitos de higiene e acompanhamentos periódicos para preservar a saúde oral de forma sustentável.',
  },
  {
    number: '06',
    title: 'Comunicação clara e direta',
    description:
      'Contacto telefónico direto com a clínica para esclarecimento de questões, confirmação de horários e agendamento.',
  },
];

export const TEAM_PILLARS = [
  {
    title: 'Trabalho coordenado',
    description:
      'Articulação entre diferentes áreas da medicina dentária para assegurar coerência no diagnóstico e na sequência de tratamentos.',
  },
  {
    title: 'Rigor clínico e segurança',
    description:
      'Cumprimento cuidadoso dos procedimentos de higienização, esterilização e acompanhamento em cada atendimento.',
  },
  {
    title: 'Respeito pelo paciente',
    description:
      'Relação pautada pela discrição, pela escuta ativa e pela explicação transparente de cada recomendação clínica.',
  },
];

export const NAV_LINKS = [
  { href: '#clinica', label: 'A Clínica' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#equipa', label: 'Equipa' },
  { href: '#contactos', label: 'Contactos' },
] as const;

export const PERIOD_OPTIONS = [
  'Manhã',
  'Tarde',
  'Sem preferência (a confirmar por telefone)',
] as const;
