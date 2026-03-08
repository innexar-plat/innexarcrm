import { styled } from '@linaria/react';
import { Trans } from '@lingui/react/macro';
import { themeCssVariables } from 'twenty-ui/theme-constants';

const StyledSection = styled.section`
  background-color: ${themeCssVariables.background.secondary};
  padding: ${themeCssVariables.spacing[8]} ${themeCssVariables.spacing[4]};
`;

const StyledSectionTitle = styled.h2`
  color: ${themeCssVariables.font.color.primary};
  font-size: 1.75rem;
  font-weight: 600;
  margin: 0 0 ${themeCssVariables.spacing[6]};
  text-align: center;
`;

const StyledGrid = styled.div`
  display: grid;
  gap: ${themeCssVariables.spacing[6]};
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  margin: 0 auto;
  max-width: 900px;
`;

const StyledCard = styled.div`
  background-color: ${themeCssVariables.background.primary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.md};
  padding: ${themeCssVariables.spacing[4]};
`;

const StyledCardTitle = styled.h3`
  color: ${themeCssVariables.font.color.primary};
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0 0 ${themeCssVariables.spacing[2]};
`;

const StyledCardDescription = styled.p`
  color: ${themeCssVariables.font.color.secondary};
  font-size: 0.9375rem;
  line-height: 1.5;
  margin: 0;
`;

const FEATURES = [
  {
    titleKey: 'landing.features.crm.title',
    titleDefault: 'CRM completo',
    descriptionKey: 'landing.features.crm.description',
    descriptionDefault:
      'Contatos, empresas, oportunidades e tarefas em um único workspace.',
  },
  {
    titleKey: 'landing.features.pipelines.title',
    titleDefault: 'Pipelines e views',
    descriptionKey: 'landing.features.pipelines.description',
    descriptionDefault:
      'Visualize e filtre dados com views personalizáveis e pipelines de vendas.',
  },
  {
    titleKey: 'landing.features.integrations.title',
    titleDefault: 'Integrações',
    descriptionKey: 'landing.features.integrations.description',
    descriptionDefault:
      'API, Webhooks e extensões para conectar suas ferramentas.',
  },
];

export const LandingFeatures = () => {
  return (
    <StyledSection>
      <StyledSectionTitle>
        <Trans id="landing.features.title">Tudo que você precisa</Trans>
      </StyledSectionTitle>
      <StyledGrid>
        {FEATURES.map((feature) => (
          <StyledCard key={feature.titleKey}>
            <StyledCardTitle>
              <Trans id={feature.titleKey}>{feature.titleDefault}</Trans>
            </StyledCardTitle>
            <StyledCardDescription>
              <Trans id={feature.descriptionKey}>
                {feature.descriptionDefault}
              </Trans>
            </StyledCardDescription>
          </StyledCard>
        ))}
      </StyledGrid>
    </StyledSection>
  );
};
