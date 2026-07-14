describe('Dashboard', () => {
  it('redirects unauthenticated users to login', () => {
    cy.visit('/');
    cy.url().should('include', '/auth/login');
  });

  it('logs in and shows dashboard stats', () => {
    cy.visit('/auth/login');
    cy.get('input[type="email"]').type('user@example.com');
    cy.get('input[type="password"]').type('Password123');
    cy.contains('Sign In').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('Dashboard');
  });
});
