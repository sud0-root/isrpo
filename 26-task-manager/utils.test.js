const { validateTask, filterTasks, searchTasks } = require('./utils');

describe('validateTask', () => {
  test('отклоняет пустую строку', () => {
    const res = validateTask('');
    expect(res.valid).toBe(false);
    expect(res.error).toBe('Введите название задачи.');
  });

  test('отклоняет строку из пробелов', () => {
    const res = validateTask('   ');
    expect(res.valid).toBe(false);
  });

  test('отклоняет название короче 3 символов', () => {
    const res = validateTask('АБ');
    expect(res.valid).toBe(false);
    expect(res.error).toMatch(/3 символов/);
  });

  test('принимает корректное название из 3 символов с пробелами по краям', () => {
    const res = validateTask('  Код  ');
    expect(res.valid).toBe(true);
    expect(res.error).toBe('');
  });
});

describe('filterTasks', () => {
  const sample = [
    { id: 1, title: 'Задача 1', completed: false },
    { id: 2, title: 'Задача 2', completed: true },
    { id: 3, title: 'Задача 3', completed: false }
  ];

  test('возвращает все задачи при статусе all', () => {
    expect(filterTasks(sample, 'all')).toHaveLength(3);
  });

  test('возвращает только активные задачи при статусе active', () => {
    const res = filterTasks(sample, 'active');
    expect(res).toHaveLength(2);
    expect(res.every((t) => !t.completed)).toBe(true);
  });

  test('возвращает только завершённые задачи при статусе completed', () => {
    const res = filterTasks(sample, 'completed');
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe(2);
  });

  test('возвращает пустой массив, если передан не массив', () => {
    expect(filterTasks(null, 'all')).toEqual([]);
  });
});

describe('searchTasks', () => {
  const sample = [
    { id: 1, title: 'Настроить сборку проекта', completed: false },
    { id: 2, title: 'Написать модульные тесты', completed: true },
    { id: 3, title: 'Обновить документацию', completed: false }
  ];

  test('находит задачи без учёта регистра', () => {
    const res = searchTasks(sample, 'ТЕСТЫ');
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe(2);
  });

  test('возвращает все задачи при пустом поисковом запросе', () => {
    expect(searchTasks(sample, '   ')).toHaveLength(3);
  });

  test('возвращает пустой массив при отсутствии совпадений', () => {
    expect(searchTasks(sample, 'база данных')).toEqual([]);
  });
});
