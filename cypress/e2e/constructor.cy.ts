const bunName = 'Тестовая булка';
const fillingName = 'Тестовая котлета';

const prepareApi = (): void => {
  cy.intercept('GET', '**/api/ingredients', { fixture: 'ingredients.json' }).as(
    'getIngredients'
  );
  cy.intercept('GET', '**/api/auth/user', { fixture: 'user.json' }).as('getUser');
};

const visitConstructor = (): void => {
  cy.visit('/', {
    onBeforeLoad(window) {
      window.localStorage.setItem('refreshToken', 'test-refresh-token');
      window.document.cookie = 'accessToken=test-access-token; path=/';
    },
  });
  cy.wait('@getIngredients');
  cy.wait('@getUser');
  cy.get('[data-cy="ingredient-card"]').should('have.length', 3);
};

const addIngredient = (name: string): void => {
  cy.contains('[data-cy="ingredient-card"]', name).within(() => {
    cy.get('button').click();
  });
};

describe('Конструктор Stellar Burgers', () => {
  beforeEach(() => {
    prepareApi();
    visitConstructor();
  });

  it('добавляет булку и начинку в конструктор', () => {
    addIngredient(bunName);
    addIngredient(fillingName);

    cy.get('[data-cy="constructor-bun-top"]').should('contain', bunName);
    cy.get('[data-cy="constructor-bun-bottom"]').should('contain', bunName);
    cy.get('[data-cy="constructor-ingredient"]').should('contain', fillingName);
  });

  it('открывает и закрывает модальное окно ингредиента', () => {
    cy.contains('[data-cy="ingredient-card"]', bunName)
      .find('[data-cy="ingredient-link"]')
      .click();

    cy.get('[data-cy="modal"]').should('contain', bunName);
    cy.get('[data-cy="modal-close"]').click();
    cy.get('[data-cy="modal"]').should('not.exist');
  });

  it('closes an ingredient modal by clicking its overlay', () => {
    cy.contains('[data-cy="ingredient-card"]', bunName)
      .find('[data-cy="ingredient-link"]')
      .click();

    cy.get('[data-cy="modal"]').should('be.visible');
    cy.get('[data-cy="modal-overlay"]').click({ force: true });
    cy.get('[data-cy="modal"]').should('not.exist');
  });

  it('оформляет заказ с тестовой сессией и очищает конструктор', () => {
    cy.intercept('POST', '**/api/orders', { fixture: 'order.json' }).as('createOrder');
    addIngredient(bunName);
    addIngredient(fillingName);

    cy.get('[data-cy="order-button"]').find('button').click();
    cy.wait('@createOrder')
      .its('request.body')
      .should('deep.equal', { ingredients: ['bun-1', 'main-1', 'bun-1'] });
    cy.get('[data-cy="modal"]').should('contain', '12345');
    cy.get('[data-cy="modal-close"]').click();
    cy.get('[data-cy="constructor-bun-top"]').should('not.exist');
    cy.get('[data-cy="constructor-bun-bottom"]').should('not.exist');
    cy.get('[data-cy="constructor-ingredient"]').should('not.exist');
  });
});
