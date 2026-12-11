var STORAGE_KEY = 'tasks_manager_items';

function taskManager() {
  return {
    tasks: [],
    newTitle: '',
    formError: '',
    statusFilter: 'all',
    searchQuery: '',
    editingId: null,
    editingTitle: '',
    editError: '',

    init: function () {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw !== null) {
        try {
          var parsed = JSON.parse(raw);
          this.tasks = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          this.tasks = [];
        }
      } else {
        this.tasks = [
          {
            id: 1,
            title: 'Сделать практическую №26',
            completed: false,
            createdAt: new Date().toISOString()
          },
          {
            id: 2,
            title: 'Повторить вопросы к зачёту',
            completed: true,
            createdAt: new Date().toISOString()
          }
        ];
        this.saveTasks();
      }
    },

    saveTasks: function () {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
    },

    get visibleTasks() {
      var byStatus = window.TaskUtils.filterTasks(this.tasks, this.statusFilter);
      return window.TaskUtils.searchTasks(byStatus, this.searchQuery);
    },

    get activeCount() {
      return window.TaskUtils.filterTasks(this.tasks, 'active').length;
    },

    get completedCount() {
      return window.TaskUtils.filterTasks(this.tasks, 'completed').length;
    },

    addTask: function () {
      var check = window.TaskUtils.validateTask(this.newTitle);
      if (!check.valid) {
        this.formError = check.error;
        return;
      }

      this.tasks.unshift({
        id: Date.now(),
        title: this.newTitle.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      });
      this.newTitle = '';
      this.formError = '';
      this.saveTasks();
    },

    toggleTask: function (id) {
      this.tasks = this.tasks.map(function (task) {
        if (task.id === id) {
          return {
            id: task.id,
            title: task.title,
            completed: !task.completed,
            createdAt: task.createdAt
          };
        }
        return task;
      });
      this.saveTasks();
    },

    startEdit: function (task) {
      this.editingId = task.id;
      this.editingTitle = task.title;
      this.editError = '';
    },

    cancelEdit: function () {
      this.editingId = null;
      this.editingTitle = '';
      this.editError = '';
    },

    saveEdit: function (id) {
      var check = window.TaskUtils.validateTask(this.editingTitle);
      if (!check.valid) {
        this.editError = check.error;
        return;
      }

      var updatedTitle = this.editingTitle.trim();
      this.tasks = this.tasks.map(function (task) {
        if (task.id === id) {
          return {
            id: task.id,
            title: updatedTitle,
            completed: task.completed,
            createdAt: task.createdAt
          };
        }
        return task;
      });
      this.editingId = null;
      this.editingTitle = '';
      this.editError = '';
      this.saveTasks();
    },

    deleteTask: function (id) {
      this.tasks = this.tasks.filter(function (task) {
        return task.id !== id;
      });
      if (this.editingId === id) {
        this.cancelEdit();
      }
      this.saveTasks();
    },

    formatDate: function (isoString) {
      if (!isoString) {
        return '';
      }
      var date = new Date(isoString);
      if (isNaN(date.getTime())) {
        return '';
      }
      return date.toLocaleDateString('ru-RU');
    }
  };
}
