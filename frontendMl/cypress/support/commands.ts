/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Comando personalizado para buscar productos
       * @param searchTerm - Término de búsqueda
       */
      searchProducts(searchTerm: string): Chainable<void>
      
      /**
       * Comando personalizado para navegar al home
       */
      goToHome(): Chainable<void>
      
      /**
       * Comando personalizado para verificar que estamos en la página de inicio
       */
      shouldBeOnHomePage(): Chainable<void>
      
      /**
       * Comando personalizado para verificar que estamos en la página de resultados
       */
      shouldBeOnResultsPage(): Chainable<void>
      
      /**
       * Comando personalizado para pausar y observar
       */
      pauseForDemo(): Chainable<void>
    }
  }
}

Cypress.Commands.add('searchProducts', (searchTerm: string) => {
  cy.get('input[placeholder*="Buscar productos"]').clear().type(searchTerm, { delay: 100 })
  cy.wait(500)
  cy.get('button[type="submit"]').click()
})

Cypress.Commands.add('goToHome', () => {
  cy.get('img[alt="MercadoLibre Challenge"]').click()
  cy.wait(500)
})

Cypress.Commands.add('shouldBeOnHomePage', () => {
  cy.url().should('eq', Cypress.config().baseUrl + '/')
  cy.get('h2').should('contain', 'Bienvenido a Mercado Libre')
})

Cypress.Commands.add('shouldBeOnResultsPage', () => {
  cy.url().should('include', '/items')
  cy.get('.search-results-container').should('be.visible')
})

Cypress.Commands.add('pauseForDemo', () => {
  if (Cypress.config('isInteractive')) {
    cy.pause()
  } else {
    cy.wait(1000)
  }
});

export {}