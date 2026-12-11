var openModalBtn = document.getElementById('btn-open-modal');
var closeModalBtn = document.getElementById('btn-close-modal');
var modalOverlay = document.getElementById('modal-overlay');
var registerForm = document.getElementById('register-form');
var resetFormBtn = document.getElementById('btn-reset-form');
var notificationBox = document.getElementById('submit-notification');

var nameInput = document.getElementById('user-name');
var emailInput = document.getElementById('user-email');
var passwordInput = document.getElementById('user-password');

var errorName = document.getElementById('error-name');
var errorEmail = document.getElementById('error-email');
var errorPassword = document.getElementById('error-password');

function openModal() {
  modalOverlay.hidden = false;
  nameInput.focus();
}

function closeModal() {
  modalOverlay.hidden = true;
  openModalBtn.focus();
}

function clearValidationErrors() {
  [nameInput, emailInput, passwordInput].forEach(function (input) {
    input.classList.remove('input-invalid');
  });
  errorName.textContent = '';
  errorEmail.textContent = '';
  errorPassword.textContent = '';
}

function validateForm() {
  clearValidationErrors();
  var isValid = true;

  var nameValue = nameInput.value.trim();
  var emailValue = emailInput.value.trim();
  var passwordValue = passwordInput.value;

  if (nameValue.length < 2) {
    nameInput.classList.add('input-invalid');
    errorName.textContent = 'Введите имя (не менее 2 символов).';
    isValid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
    emailInput.classList.add('input-invalid');
    errorEmail.textContent = 'Введите корректный email формата name@domain.tld.';
    isValid = false;
  }

  if (passwordValue.length < 6) {
    passwordInput.classList.add('input-invalid');
    errorPassword.textContent = 'Пароль должен содержать не менее 6 символов.';
    isValid = false;
  }

  return isValid;
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', function (event) {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !modalOverlay.hidden) {
    closeModal();
  }
});

resetFormBtn.addEventListener('click', function () {
  registerForm.reset();
  clearValidationErrors();
});

registerForm.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  var submittedName = nameInput.value.trim();
  var submittedEmail = emailInput.value.trim();

  registerForm.reset();
  clearValidationErrors();
  closeModal();

  notificationBox.textContent = 'Форма отправлена: ' + submittedName + ' (' + submittedEmail + ')';
  notificationBox.hidden = false;
});
