// carrito.cy.js

describe('Carrito - Sauce Demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include', '/inventory.html')
    })

    it('TC 10.0 - Agregar un producto al carrito', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('not.exist')
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible')
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    })

    it('TC 11.0 - Agregar múltiples productos y verificar contador', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').click()

        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible')
        cy.get('[data-test="remove-sauce-labs-bike-light"]').should('be.visible')
        cy.get('[data-test="remove-sauce-labs-onesie"]').should('be.visible')
    })

    it('TC 12.0 - Eliminar un producto desde la página del carrito', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        cy.get('[data-test="shopping-cart-link"]').click()
        cy.url().should('include', '/cart.html')

        cy.get('[data-test="remove-sauce-labs-backpack"]').click()

        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
        cy.get('[data-test="inventory-item-name"]').should('have.length', 1)
        cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Bike Light')
    })

})
