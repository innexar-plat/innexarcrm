import { styled } from '@linaria/react';
import { Trans } from '@lingui/react/macro';
import { Link } from 'react-router-dom';
import { MainButton } from 'twenty-ui/input';
import { themeCssVariables } from 'twenty-ui/theme-constants';
import { AppPath } from 'twenty-shared/types';

const StyledSection = styled.section`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${themeCssVariables.spacing[6]};
  padding: ${themeCssVariables.spacing[12]} ${themeCssVariables.spacing[4]};
  text-align: center;
`;

const StyledTitle = styled.h1`
  color: ${themeCssVariables.font.color.primary};
  font-size: 2.5rem;
  font-weight: 600;
  line-height: 1.2;
  margin: 0;
  max-width: 640px;
`;

const StyledSubtitle = styled.p`
  color: ${themeCssVariables.font.color.secondary};
  font-size: 1.125rem;
  line-height: 1.6;
  margin: 0;
  max-width: 520px;
`;

const StyledCtaGroup = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: ${themeCssVariables.spacing[3]};
  justify-content: center;
`;

export const LandingHero = () => {
  return (
    <StyledSection>
      <StyledTitle>
        <Trans id="landing.hero.title">CRM que escala com seu negócio</Trans>
      </StyledTitle>
      <StyledSubtitle>
        <Trans id="landing.hero.subtitle">
          Gerencie contatos, oportunidades e pipelines em um só lugar. Comece
          grátis e escolha o plano quando precisar.
        </Trans>
      </StyledSubtitle>
      <StyledCtaGroup>
        <Link to={AppPath.SignInUp}>
          <MainButton variant="primary" title="Começar grátis">
            <Trans id="landing.hero.cta">Começar grátis</Trans>
          </MainButton>
        </Link>
        <Link to={`${AppPath.SignInUp}?mode=sign-in`}>
          <MainButton variant="secondary" title="Entrar">
            <Trans id="landing.hero.login">Entrar</Trans>
          </MainButton>
        </Link>
      </StyledCtaGroup>
    </StyledSection>
  );
};
