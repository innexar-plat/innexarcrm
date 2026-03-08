import { styled } from '@linaria/react';
import { Trans } from '@lingui/react/macro';
import { Link } from 'react-router-dom';
import { themeCssVariables } from 'twenty-ui/theme-constants';
import { AppPath } from 'twenty-shared/types';

const StyledFooter = styled.footer`
  background-color: ${themeCssVariables.background.secondary};
  border-top: 1px solid ${themeCssVariables.border.color.medium};
  padding: ${themeCssVariables.spacing[6]} ${themeCssVariables.spacing[4]};
`;

const StyledFooterContent = styled.div`
  align-items: center;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: ${themeCssVariables.spacing[4]};
  justify-content: center;
  margin: 0 auto;
  max-width: 720px;
`;

const StyledLink = styled(Link)`
  color: ${themeCssVariables.font.color.secondary};
  font-size: 0.875rem;
  text-decoration: none;

  &:hover {
    color: ${themeCssVariables.font.color.primary};
    text-decoration: underline;
  }
`;

export const LandingFooter = () => {
  return (
    <StyledFooter>
      <StyledFooterContent>
        <StyledLink to={AppPath.SignInUp}>
          <Trans id="landing.footer.login">Entrar</Trans>
        </StyledLink>
        <StyledLink to={AppPath.SignInUp}>
          <Trans id="landing.footer.signup">Criar conta</Trans>
        </StyledLink>
      </StyledFooterContent>
    </StyledFooter>
  );
};
