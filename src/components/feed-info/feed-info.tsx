import { FeedInfoUI } from '@ui';

import { useSelector } from '@services/store';

import type { TOrder } from '@utils-types';
const numbers = (orders: TOrder[], status: string): number[] =>
  orders
    .filter((item) => item.status === status)
    .map((item) => item.number)
    .slice(0, 20);
export const FeedInfo = (): React.JSX.Element => {
  const feed = useSelector((state) => state.feed);
  return (
    <FeedInfoUI
      readyOrders={numbers(feed.orders, 'done')}
      pendingOrders={numbers(feed.orders, 'pending')}
      feed={feed}
    />
  );
};
