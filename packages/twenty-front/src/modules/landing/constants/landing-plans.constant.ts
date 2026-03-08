export type LandingPlanDisplay = {
  planKey: string;
  name: string;
  description: string;
  priceDisplay: string;
  interval?: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
};

export const LANDING_PLANS: LandingPlanDisplay[] = [
  {
    planKey: 'PRO',
    name: 'Pro',
    description: 'Para times que precisam de CRM completo e integrações.',
    priceDisplay: 'Sob consulta',
    interval: 'mensal',
    features: [
      'CRM completo',
      'Pipelines e oportunidades',
      'Integrações (API, Webhooks)',
      'Suporte por email',
    ],
    ctaLabel: 'Começar com Pro',
    highlighted: true,
  },
  {
    planKey: 'ENTERPRISE',
    name: 'Enterprise',
    description: 'Para empresas com necessidades avançadas e SLA dedicado.',
    priceDisplay: 'Sob consulta',
    interval: 'mensal',
    features: [
      'Tudo do Pro',
      'SSO e segurança avançada',
      'Gestão de workspaces (Control Center)',
      'SLA e suporte prioritário',
    ],
    ctaLabel: 'Falar com vendas',
    highlighted: false,
  },
];
