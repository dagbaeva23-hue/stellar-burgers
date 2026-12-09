import { AppHeaderUI } from '@ui';

import { useSelector } from '@services/store';
export const AppHeader = (): React.JSX.Element => (
  <AppHeaderUI userName={useSelector((state) => state.user.user?.name)} />
);
