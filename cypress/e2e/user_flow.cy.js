describe('Users App - flujo completo', () => {
	it('carga, filtra y pagina', () => {
		cy.visit('/')

		cy.contains('Usuarios')

		cy.get('[data-cy="users-table"] tbody tr').should('have.length', 5)

		cy.get('[data-cy="search-input"]').type('isabel')
		cy.get('[data-cy="users-table"] tbody tr').should('have.length', 1)
		cy.contains('Isabel Fernández')

		cy.get('[data-cy="search-input"]').clear()
		cy.get('[data-cy="users-table"] tbody tr').should('have.length', 5)
		cy.get('[data-cy="pagination"] .button').contains('2').click()
		cy.get('[data-cy="users-table"] tbody tr').should('have.length', 5)
	})
})
