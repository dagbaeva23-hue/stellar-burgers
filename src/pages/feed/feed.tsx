import { getFeedsApi } from '@api';
import { feedActions } from '@slices/feedSlice';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';

import { useOrdersWebSocket } from '@hooks/useOrdersWebSocket';
import { useDispatch, useSelector } from '@services/store';
export const Feed = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const feed = useSelector((state) => state.feed);
  useOrdersWebSocket(false, feedActions);
  const handleGetFeeds = (): void => {
    void getFeedsApi()
      .then((data) => dispatch(feedActions.received(data)))
      .catch((error: unknown) =>
        dispatch(
          feedActions.failed(
            error instanceof Error ? error.message : 'Не удалось обновить ленту'
          )
        )
      );
  };
  if (!feed.orders.length && feed.connectionStatus !== 'error') return <Preloader />;
  if (feed.error && !feed.orders.length) return <p>{feed.error}</p>;
  return <FeedUI orders={feed.orders} handleGetFeeds={handleGetFeeds} />;
};
