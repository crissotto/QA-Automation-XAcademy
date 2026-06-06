describe('home de la pagina', () => {
    it('debe visitar la pagina de inicio', () => {
        cy.visit('https://cypress-playground.vercel.app/forms')
        cy.get('[data-testid="bp-name"]').type('Carlos')
        
    })
})