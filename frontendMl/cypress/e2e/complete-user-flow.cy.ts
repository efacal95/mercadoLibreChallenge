describe('MercadoLibre Challenge - Flujo Completo de Usuario', () => {
  beforeEach(() => {
    cy.visit('/')
    
    cy.window().then((win) => {
      cy.spy(win, 'alert').as('alertSpy')
    })
  })

  it('flujo completo: home → búsqueda → resultados → detalle de producto', () => {
    cy.get('h2').should('contain', 'Bienvenido a Mercado Libre')
    cy.get('p').should('contain', 'Encuentra lo que buscas')
    
    cy.get('input[aria-label="search-input-form"]').should('be.visible')
    cy.get('button[aria-label="search-button-form"]').should('be.visible')
    
    cy.get('input[aria-label="search-input-form"]').clear()
    cy.get('input[aria-label="search-input-form"]').type('tecnología', { delay: 100 })
    
    cy.get('input[aria-label="search-input-form"]').should('have.value', 'tecnología')

    cy.get('button[aria-label="search-button-form"]').click()
    
    cy.url().should('include', '/items')
    
    cy.url().then((url) => {
      const decodedUrl = decodeURIComponent(url)
      expect(decodedUrl).to.include('search=tecnología')
    })
    
    cy.get('.search-results-container').should('be.visible')
    
    cy.get('body').then(($body) => {
      if ($body.find('.loading').length > 0) {
        cy.get('.loading').should('be.visible')
        cy.get('.loading p').should('contain', 'Buscando productos...')
      }
    })
    
    cy.get('.products-list').should('be.visible')
    cy.get('.products-list li').should('have.length.greaterThan', 0)
    
    cy.get('.products-list li').first().should('be.visible')
    
    cy.get('.products-list li').first().within(() => {
      cy.get('a').invoke('attr', 'href').then((href) => {
        const productId = href?.split('/').pop()
        if (productId) {
          cy.wrap(productId).as('firstProductId')
        }
      })
    })
    
    cy.get('.products-list li').first().find('.product-title').click()
    
    cy.url().should('include', '/items/')
    
    cy.get('@firstProductId').then((productId) => {
      cy.url().should('include', `/items/${productId}`)
    })
    
    cy.contains('button', 'Agregar al carrito').should('be.visible')
    cy.contains('button', 'Agregar al carrito').click()
    
    cy.get('@alertSpy').should('have.been.calledWith', 'Agregar al carrito')
    
  })
})
