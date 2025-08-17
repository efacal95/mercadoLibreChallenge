describe('MercadoLibre Challenge - Flujo Completo de Usuario', () => {
  beforeEach(() => {
    // Visitar la página principal antes de cada test
    cy.visit('/')
    
    // Spy en alert para verificar que se ejecuta
    cy.window().then((win) => {
      cy.spy(win, 'alert').as('alertSpy')
    })
  })

  it('flujo completo: home → búsqueda → resultados → detalle de producto', () => {
    // PASO 1: Verificar que estamos en la pantalla inicial
    cy.get('h2').should('contain', 'Bienvenido a Mercado Libre')
    cy.get('p').should('contain', 'Encuentra lo que buscas')
    
    // Verificar que el campo de búsqueda está presente
    cy.get('input[aria-label="search-input-form"]').should('be.visible')
    cy.get('button[aria-label="search-button-form"]').should('be.visible')
    
    // PASO 2: Tipear "tecnologia" en el buscador
    cy.get('input[aria-label="search-input-form"]').clear()
    cy.get('input[aria-label="search-input-form"]').type('tecnología', { delay: 100 })
    
    // Verificar que el texto se escribió correctamente
    cy.get('input[aria-label="search-input-form"]').should('have.value', 'tecnología')

    // PASO 3: Presionar el botón de lupa
    cy.get('button[aria-label="search-button-form"]').click()
    
    // Verificar que se navega a la página de resultados
    cy.url().should('include', '/items')
    
    // Verificar que la URL contiene el término de búsqueda (decodificado)
    cy.url().then((url) => {
      const decodedUrl = decodeURIComponent(url)
      expect(decodedUrl).to.include('search=tecnología')
    })
    
    // PASO 4: Verificar que aparece el estado de loading
    // Esperar a que aparezca el loading o que se carguen los resultados
    cy.get('.search-results-container').should('be.visible')
    
    // Verificar que el loading aparece (puede ser muy rápido)
    cy.get('body').then(($body) => {
      if ($body.find('.loading').length > 0) {
        cy.get('.loading').should('be.visible')
        cy.get('.loading p').should('contain', 'Buscando productos...')
      }
    })
    
    // PASO 5: Verificar que se muestra la lista de productos
    cy.get('.products-list').should('be.visible')
    cy.get('.products-list li').should('have.length.greaterThan', 0)
    
    // Verificar que al menos hay un producto en la lista
    cy.get('.products-list li').first().should('be.visible')
    
    // PASO 6: Obtener el ID del primer producto y hacer clic en él
    cy.get('.products-list li').first().within(() => {
      // Obtener el ID del producto desde el atributo data-product-id o href
      cy.get('a').invoke('attr', 'href').then((href) => {
        // Extraer el ID del href (ej: /items/MLA123456789)
        const productId = href?.split('/').pop()
        if (productId) {
          // Guardar el ID en una variable de Cypress
          cy.wrap(productId).as('firstProductId')
        }
      })
    })
    
    // Hacer clic en el primer producto (usar el enlace del título específicamente)
    cy.get('.products-list li').first().find('.product-title').click()
    
    // PASO 7: Verificar que navegamos al detalle del producto correcto
    cy.url().should('include', '/items/')
    
    // Verificar que la URL contiene el ID del producto que guardamos
    cy.get('@firstProductId').then((productId) => {
      cy.url().should('include', `/items/${productId}`)
    })
    
    // PASO 8: Presionar el botón "Agregar al carrito"
    cy.contains('button', 'Agregar al carrito').should('be.visible')
    cy.contains('button', 'Agregar al carrito').click()
    
    // Verificar que se ejecutó el alert
    cy.get('@alertSpy').should('have.been.calledWith', 'Agregar al carrito')
    
  })
})
