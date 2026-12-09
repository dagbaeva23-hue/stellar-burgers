import { profileOrdersActions } from '@slices/profileOrdersSlice';
import { Preloader } from '@ui';
import { ProfileOrdersUI } from '@ui-pages';

import { useOrdersWebSocket } from '@hooks/useOrdersWebSocket';
import { useSelector } from '@services/store';
export const ProfileOrders = (): React.JSX.Element => {
  const profileOrders = useSelector((state) => state.profileOrders);
  useOrdersWebSocket(true, profileOrdersActions);
  if (profileOrders.connectionStatus === 'connecting') return <Preloader />;
  if (profileOrders.connectionStatus === 'error') {
    return <p className="text text_type_main-default">{profileOrders.error}</p>;
  }
  return <ProfileOrdersUI orders={profileOrders.orders} />;
};
