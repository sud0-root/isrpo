var STORAGE_KEY = 'employees';

var INITIAL_EMPLOYEES = [
  { id: 1, fullName: 'Петров Алексей Иванович', age: 29, position: 'Программист', salary: 110000 },
  { id: 2, fullName: 'Сидорова Ольга Дмитриевна', age: 26, position: 'Тестировщик', salary: 85000 },
  { id: 3, fullName: 'Козлов Максим Сергеевич', age: 34, position: 'Аналитик', salary: 125000 }
];

var employees = [];
var editingId = null;
var sortKey = 'fullName';
var sortDir = 'asc';
var searchQuery = '';

var form = document.getElementById('employee-form');
var formHeading = document.getElementById('form-heading');
var nameInput = document.getElementById('emp-name');
var ageInput = document.getElementById('emp-age');
var positionInput = document.getElementById('emp-position');
var salaryInput = document.getElementById('emp-salary');
var saveBtn = document.getElementById('btn-save');
var cancelEditBtn = document.getElementById('btn-cancel-edit');
var searchInput = document.getElementById('search-input');
var tbody = document.getElementById('employees-tbody');
var emptyState = document.getElementById('empty-state');

var errEls = {
  name: document.getElementById('err-name'),
  age: document.getElementById('err-age'),
  position: document.getElementById('err-position'),
  salary: document.getElementById('err-salary')
};

function loadEmployees() {
  var raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    employees = INITIAL_EMPLOYEES.slice();
    saveEmployees();
    return;
  }
  try {
    var parsed = JSON.parse(raw);
    employees = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    employees = [];
  }
}

function saveEmployees() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

function clearFormErrors() {
  [nameInput, ageInput, positionInput, salaryInput].forEach(function (el) {
    el.classList.remove('input-invalid');
  });
  Object.keys(errEls).forEach(function (key) {
    errEls[key].textContent = '';
  });
}

function validateEmployeeForm() {
  clearFormErrors();
  var valid = true;

  var fullName = nameInput.value.trim();
  var rawAge = ageInput.value.trim();
  var age = Number(rawAge);
  var position = positionInput.value.trim();
  var rawSalary = salaryInput.value.trim();
  var salary = Number(rawSalary);

  if (!fullName) {
    nameInput.classList.add('input-invalid');
    errEls.name.textContent = 'Введите ФИО сотрудника.';
    valid = false;
  }

  if (rawAge === '' || isNaN(age) || !Number.isInteger(age) || age < 14 || age > 100) {
    ageInput.classList.add('input-invalid');
    errEls.age.textContent = 'Возраст должен быть целым числом от 14 до 100.';
    valid = false;
  }

  if (!position) {
    positionInput.classList.add('input-invalid');
    errEls.position.textContent = 'Укажите должность.';
    valid = false;
  }

  if (rawSalary === '' || isNaN(salary) || salary < 0) {
    salaryInput.classList.add('input-invalid');
    errEls.salary.textContent = 'Зарплата должна быть неотрицательным числом.';
    valid = false;
  }

  if (!valid) {
    return null;
  }

  return {
    fullName: fullName,
    age: age,
    position: position,
    salary: salary
  };
}

function resetEditMode() {
  editingId = null;
  form.reset();
  clearFormErrors();
  formHeading.textContent = 'Добавление сотрудника';
  saveBtn.textContent = 'Добавить запись';
  cancelEditBtn.hidden = true;
}

function startEdit(id) {
  var item = employees.find(function (emp) {
    return emp.id === id;
  });
  if (!item) {
    return;
  }
  editingId = id;
  clearFormErrors();
  nameInput.value = item.fullName;
  ageInput.value = String(item.age);
  positionInput.value = item.position;
  salaryInput.value = String(item.salary);
  formHeading.textContent = 'Редактирование записи';
  saveBtn.textContent = 'Сохранить изменения';
  cancelEditBtn.hidden = false;
  nameInput.focus();
}

function deleteEmployee(id) {
  employees = employees.filter(function (emp) {
    return emp.id !== id;
  });
  if (editingId === id) {
    resetEditMode();
  }
  saveEmployees();
  renderTable();
}

function updateSortIndicators() {
  ['fullName', 'age', 'position', 'salary'].forEach(function (key) {
    var ind = document.getElementById('sort-' + key);
    if (key === sortKey) {
      ind.textContent = sortDir === 'asc' ? '↑' : '↓';
    } else {
      ind.textContent = '';
    }
  });
}

function renderTable() {
  updateSortIndicators();

  var q = searchQuery.trim().toLowerCase();
  var filtered = employees.filter(function (emp) {
    return emp.fullName.toLowerCase().indexOf(q) !== -1;
  });

  filtered.sort(function (a, b) {
    var valA = a[sortKey];
    var valB = b[sortKey];
    var cmp = 0;

    if (typeof valA === 'number' && typeof valB === 'number') {
      cmp = valA - valB;
    } else {
      cmp = String(valA).localeCompare(String(valB), 'ru');
    }

    return sortDir === 'asc' ? cmp : -cmp;
  });

  tbody.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  filtered.forEach(function (emp) {
    var tr = document.createElement('tr');

    var tdName = document.createElement('td');
    tdName.textContent = emp.fullName;

    var tdAge = document.createElement('td');
    tdAge.textContent = String(emp.age);

    var tdPos = document.createElement('td');
    tdPos.textContent = emp.position;

    var tdSalary = document.createElement('td');
    tdSalary.textContent = emp.salary.toLocaleString('ru-RU') + ' руб.';

    var tdActions = document.createElement('td');
    var actionsWrap = document.createElement('div');
    actionsWrap.className = 'row-actions';

    var editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-secondary btn-small';
    editBtn.textContent = 'Редактировать';
    editBtn.addEventListener('click', function () {
      startEdit(emp.id);
    });

    var delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger btn-small';
    delBtn.textContent = 'Удалить';
    delBtn.addEventListener('click', function () {
      deleteEmployee(emp.id);
    });

    actionsWrap.appendChild(editBtn);
    actionsWrap.appendChild(delBtn);
    tdActions.appendChild(actionsWrap);

    tr.appendChild(tdName);
    tr.appendChild(tdAge);
    tr.appendChild(tdPos);
    tr.appendChild(tdSalary);
    tr.appendChild(tdActions);

    tbody.appendChild(tr);
  });
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  var data = validateEmployeeForm();
  if (!data) {
    return;
  }

  if (editingId !== null) {
    employees = employees.map(function (emp) {
      if (emp.id === editingId) {
        return {
          id: emp.id,
          fullName: data.fullName,
          age: data.age,
          position: data.position,
          salary: data.salary
        };
      }
      return emp;
    });
  } else {
    employees.push({
      id: Date.now(),
      fullName: data.fullName,
      age: data.age,
      position: data.position,
      salary: data.salary
    });
  }

  saveEmployees();
  resetEditMode();
  renderTable();
});

cancelEditBtn.addEventListener('click', resetEditMode);

searchInput.addEventListener('input', function () {
  searchQuery = searchInput.value;
  renderTable();
});

document.querySelectorAll('.sort-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var key = btn.getAttribute('data-sort');
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = 'asc';
    }
    renderTable();
  });
});

loadEmployees();
renderTable();
