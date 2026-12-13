import { API_URL } from '@api';
import { useEffect } from 'react';

import { useDispatch } from '@services/store';
import { getCookie } from '@utils/cookie';

import type { ActionCreatorWithPayload } from '@reduxjs/toolkit';
import type { TOrdersData } from '@utils-types';

type TActions = {
  connecting: ActionCreatorWithPayload<void>;
  received: ActionCreatorWithPayload<TOrdersData>;
  failed: ActionCreatorWithPayload<string>;
  closed: ActionCreatorWithPayload<void>;
};

const webSocketUrl = (personal: boolean): string => {
  const base = (API_URL ?? '').replace(/^http/, 'ws').replace(/\/$/, '');
  if (!personal) return `${base}/orders/all`;
  const token = (getCookie('accessToken') ?? '').replace(/^Bearer\s+/i, '');
  return `${base}/orders?token=${encodeURIComponent(token)}`;
};

export const useOrdersWebSocket = (personal: boolean, actions: TActions): void => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (personal && !getCookie('accessToken')) return undefined;

    const socket = new WebSocket(webSocketUrl(personal));
    dispatch(actions.connecting());

    socket.onmessage = (event: MessageEvent<string>): void => {
      try {
        const data = JSON.parse(event.data) as { success?: boolean } & TOrdersData;
        if (data.success) {
          dispatch(
            actions.received({
              orders: data.orders,
              total: data.total,
              totalToday: data.totalToday,
            })
          );
        }
      } catch {
        dispatch(actions.failed('Не удалось обработать обновление заказов'));
      }
    };
    socket.onerror = (): void => {
      dispatch(actions.failed('Не удалось подключиться к ленте заказов'));
    };
    socket.onclose = (): void => {
      dispatch(actions.closed());
    };

    return (): void => {
      socket.close();
    };
  }, [actions, dispatch, personal]);
};
