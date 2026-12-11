function validateTask(title) {
  var trimmed = typeof title === 'string' ? title.trim() : '';
  if (trimmed.length === 0) {
    return { valid: false, error: 'Введите название задачи.' };
  }
  if (trimmed.length < 3) {
    return { valid: false, error: 'Название задачи должно содержать не менее 3 символов.' };
  }
  return { valid: true, error: '' };
}

function filterTasks(tasks, status) {
  if (!Array.isArray(tasks)) {
    return [];
  }
  if (status === 'active') {
    return tasks.filter(function (task) {
      return !task.completed;
    });
  }
  if (status === 'completed') {
    return tasks.filter(function (task) {
      return Boolean(task.completed);
    });
  }
  return tasks.slice();
}

function searchTasks(tasks, query) {
  if (!Array.isArray(tasks)) {
    return [];
  }
  var normalized = typeof query === 'string' ? query.trim().toLowerCase() : '';
  if (!normalized) {
    return tasks.slice();
  }
  return tasks.filter(function (task) {
    var title = typeof task.title === 'string' ? task.title.toLowerCase() : '';
    return title.indexOf(normalized) !== -1;
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateTask: validateTask,
    filterTasks: filterTasks,
    searchTasks: searchTasks
  };
}

if (typeof window !== 'undefined') {
  window.TaskUtils = {
    validateTask: validateTask,
    filterTasks: filterTasks,
    searchTasks: searchTasks
  };
}
