import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { ProfileOrdersUI } from './profile-orders';

jest.mock('@components', () => ({
  OrdersList: (): string => 'Orders list',
  ProfileMenu: (): string => 'Profile menu',
}));
jest.mock('./profile-orders.module.css', () => ({
  __esModule: true,
  default: { main: 'main', menu: 'menu', orders: 'orders' },
}));

describe('ProfileOrdersUI', () => {
  it('shows an empty state without a preloader when no orders exist', () => {
    const markup = renderToStaticMarkup(createElement(ProfileOrdersUI, { orders: [] }));

    expect(markup).toContain('У вас пока нет заказов');
    expect(markup).not.toContain('Preloader');
  });
});
