// checkout.cy.js

describe('Checkout - Sauce Demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include', '/inventory.html')

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.url().should('include', '/cart.html')
        cy.get('[data-test="checkout"]').click()
        cy.url().should('include', '/checkout-step-one.html')
    })

    it('TC 13.0 - Checkout completo con datos válidos', () => {
        cy.get('[data-test="firstName"]').type('Juan')
        cy.get('[data-test="lastName"]').type('Pérez')
        cy.get('[data-test="postalCode"]').type('5000')
        cy.get('[data-test="continue"]').click()

        cy.url().should('include', '/checkout-step-two.html')
        cy.get('[data-test="finish"]').click()

        cy.url().should('include', '/checkout-complete.html')
        cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
    })

    it('TC 14.0 - Checkout sin completar campos obligatorios', () => {
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'First Name is required')

        cy.url().should('include', '/checkout-step-one.html')
    })

    it('TC 15.0 - [BUG] Campo Last Name no acepta entrada con problem_user', () => {
        // Este test verifica el comportamiento del bug con problem_user
        // Se loguea de nuevo con problem_user desde cero
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').clear().type('problem_user')
        cy.get('[data-test="password"]').clear().type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include', '/inventory.html')

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()

        cy.get('[data-test="firstName"]').type('Ana')
        cy.get('[data-test="lastName"]').type('García')

        // BUG: el campo Last Name no registra el texto ingresado
        cy.get('[data-test="lastName"]').should('not.have.value', 'García')
    })

})
