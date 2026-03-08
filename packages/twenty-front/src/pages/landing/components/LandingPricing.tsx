import { styled } from '@linaria/react';
import { Trans } from '@lingui/react/macro';
import { Link } from 'react-router-dom';
import { MainButton } from 'twenty-ui/input';
import { themeCssVariables } from 'twenty-ui/theme-constants';
import {
  LANDING_PLANS,
  type LandingPlanDisplay,
} from '@/landing/constants/landing-plans.constant';
import { AppPath } from 'twenty-shared/types';

const StyledSection = styled.section`
  padding: ${themeCssVariables.spacing[10]} ${themeCssVariables.spacing[4]};
`;

const StyledSectionTitle = styled.h2`
  color: ${themeCssVariables.font.color.primary};
  font-size: 1.75rem;
  font-weight: 600;
  margin: 0 0 ${themeCssVariables.spacing[8]};
  text-align: center;
`;

const StyledGrid = styled.div`
  display: grid;
  gap: ${themeCssVariables.spacing[6]};
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  margin: 0 auto;
  max-width: 720px;
`;

const StyledCard = styled.div<{ highlighted?: boolean }>`
  align-items: stretch;
  background-color: ${({ highlighted }) =>
    highlighted
      ? themeCssVariables.background.secondary
      : themeCssVariables.background.primary};
  border: 1px solid
    ${({ highlighted }) =>
      highlighted
        ? themeCssVariables.border.color.strong
        : themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.md};
  display: flex;
  flex-direction: column;
  padding: ${themeCssVariables.spacing[6]};
`;

const StyledPlanName = styled.h3`
  color: ${themeCssVariables.font.color.primary};
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 ${themeCssVariables.spacing[2]};
`;

const StyledPlanDescription = styled.p`
  color: ${themeCssVariables.font.color.secondary};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0 0 ${themeCssVariables.spacing[4]};
`;

const StyledPrice = styled.div`
  color: ${themeCssVariables.font.color.primary};
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: ${themeCssVariables.spacing[4]};
`;

const StyledFeaturesList = styled.ul`
  flex: 1;
  list-style: none;
  margin: 0 0 ${themeCssVariables.spacing[6]};
  padding: 0;
`;

const StyledFeatureItem = styled.li`
  color: ${themeCssVariables.font.color.secondary};
  font-size: 0.875rem;
  padding: ${themeCssVariables.spacing[1]} 0;
  padding-left: ${themeCssVariables.spacing[4]};
  position: relative;

  &::before {
    color: ${themeCssVariables.font.color.tertiary};
    content: '✓';
    left: 0;
    position: absolute;
  }
`;

const PlanCard = ({ plan }: { plan: LandingPlanDisplay }) => (
  <StyledCard highlighted={plan.highlighted}>
    <StyledPlanName>{plan.name}</StyledPlanName>
    <StyledPlanDescription>{plan.description}</StyledPlanDescription>
    <StyledPrice>
      {plan.priceDisplay}
      {plan.interval ? ` / ${plan.interval}` : ''}
    </StyledPrice>
    <StyledFeaturesList>
      {plan.features.map((feature) => (
        <StyledFeatureItem key={feature}>{feature}</StyledFeatureItem>
      ))}
    </StyledFeaturesList>
    <Link to={AppPath.SignInUp}>
      <MainButton
        variant={plan.highlighted ? 'primary' : 'secondary'}
        title={plan.ctaLabel}
        fullWidth
      >
        {plan.ctaLabel}
      </MainButton>
    </Link>
  </StyledCard>
);

export const LandingPricing = () => {
  return (
    <StyledSection>
      <StyledSectionTitle>
        <Trans id="landing.pricing.title">Planos</Trans>
      </StyledSectionTitle>
      <StyledGrid>
        {LANDING_PLANS.map((plan) => (
          <PlanCard key={plan.planKey} plan={plan} />
        ))}
      </StyledGrid>
    </StyledSection>
  );
};
