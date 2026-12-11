/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('Интеграционные тесты менеджера задач (DOM и localStorage)', () => {
  let appCode;
  let utilsCode;

  beforeAll(() => {
    utilsCode = fs.readFileSync(path.join(__dirname, 'utils.js'), 'utf8');
    appCode = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  });

  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    window.eval(utilsCode);
    window.eval(appCode);
  });

  test('инициализирует начальные задачи и сохраняет их в localStorage', () => {
    const manager = window.taskManager();
    manager.init();

    expect(manager.tasks.length).toBe(2);
    const stored = JSON.parse(localStorage.getItem('tasks_manager_items'));
    expect(stored).toHaveLength(2);
  });

  test('добавление, переключение статуса и удаление задачи обновляют localStorage', () => {
    const manager = window.taskManager();
    manager.init();

    manager.newTitle = 'Проверить интеграцию DOM';
    manager.addTask();
    expect(manager.tasks[0].title).toBe('Проверить интеграцию DOM');

    const addedId = manager.tasks[0].id;
    manager.toggleTask(addedId);
    expect(manager.tasks[0].completed).toBe(true);

    let stored = JSON.parse(localStorage.getItem('tasks_manager_items'));
    expect(stored[0].completed).toBe(true);

    manager.deleteTask(addedId);
    expect(manager.tasks.find((t) => t.id === addedId)).toBeUndefined();

    stored = JSON.parse(localStorage.getItem('tasks_manager_items'));
    expect(stored).toHaveLength(2);
  });

  test('отображает ошибку валидации и не добавляет короткую задачу', () => {
    const manager = window.taskManager();
    manager.init();

    manager.newTitle = 'Аб';
    manager.addTask();

    expect(manager.formError).toMatch(/3 символов/);
    expect(manager.tasks).toHaveLength(2);
  });

  test('фильтрует и ищет задачи через DOM-шаблон', () => {
    const manager = window.taskManager();
    manager.init();

    manager.statusFilter = 'active';
    expect(manager.visibleTasks).toHaveLength(1);

    manager.statusFilter = 'all';
    manager.searchQuery = 'практическую';
    expect(manager.visibleTasks).toHaveLength(1);
    expect(manager.visibleTasks[0].title).toBe('Сделать практическую №26');
  });
});
