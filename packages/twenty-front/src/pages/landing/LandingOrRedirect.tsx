import { currentUserState } from '@/auth/states/currentUserState';
import { useDefaultHomePagePath } from '@/navigation/hooks/useDefaultHomePagePath';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { isDefined } from 'twenty-shared/utils';
import { Navigate } from 'react-router-dom';
import { LandingPage } from '~/pages/landing/LandingPage';

export const LandingOrRedirect = () => {
  const currentUser = useAtomStateValue(currentUserState);
  const { defaultHomePagePath } = useDefaultHomePagePath();

  if (isDefined(currentUser)) {
    return <Navigate to={defaultHomePagePath} replace />;
  }

  return <LandingPage />;
};
