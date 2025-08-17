/// <reference types="cypress" />

// Global declarations for Chai
declare const expect: Chai.ExpectStatic;

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to spy on window.alert
     * @example cy.spyOnAlert()
     */
    spyOnAlert(): Chainable<Cypress.SinonSpyAgent>
    
    /**
     * Spy on a function or method
     * @example cy.spy(obj, 'method')
     */
    spy(obj: any, method: string): Chainable<Cypress.SinonSpyAgent>
  }
}
