describe('Менеджер задач — E2E сценарий', () => {
  it('открывает страницу, добавляет задачу, отмечает выполненной и удаляет её', () => {
    cy.visit('/');

    cy.get('#new-task-input').type('Купить канцтовары для офиса');
    cy.get('#btn-add-task').click();

    cy.contains('.task-item', 'Купить канцтовары для офиса').should('be.visible');

    cy.contains('.task-item', 'Купить канцтовары для офиса')
      .find('input[type="checkbox"]')
      .check();

    cy.contains('.task-item', 'Купить канцтовары для офиса')
      .should('have.class', 'task-completed');

    cy.contains('.task-item', 'Купить канцтовары для офиса')
      .contains('button', 'Удалить')
      .click();

    cy.contains('.task-item', 'Купить канцтовары для офиса').should('not.exist');
  });
});
