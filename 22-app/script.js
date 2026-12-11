var form = document.getElementById('mortgage-form');
var amountInput = document.getElementById('loan-amount');
var downInput = document.getElementById('down-payment');
var rateInput = document.getElementById('interest-rate');
var yearsInput = document.getElementById('loan-years');
var resetButton = document.getElementById('btn-reset');
var resultSection = document.getElementById('result-section');

var errorEls = {
  amount: document.getElementById('error-amount'),
  down: document.getElementById('error-down'),
  rate: document.getElementById('error-rate'),
  years: document.getElementById('error-years')
};

function formatRub(value) {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' руб.';
}

function clearErrors() {
  [amountInput, downInput, rateInput, yearsInput].forEach(function (el) {
    el.classList.remove('input-invalid');
  });
  Object.keys(errorEls).forEach(function (key) {
    errorEls[key].textContent = '';
  });
}

function setFieldError(inputEl, errorEl, message) {
  inputEl.classList.add('input-invalid');
  errorEl.textContent = message;
}

function validateInputs() {
  clearErrors();
  var isValid = true;

  var rawAmount = amountInput.value.trim();
  var rawDown = downInput.value.trim();
  var rawRate = rateInput.value.trim();
  var rawYears = yearsInput.value.trim();

  var amount = Number(rawAmount);
  var down = Number(rawDown);
  var rate = Number(rawRate);
  var years = Number(rawYears);

  if (rawAmount === '' || isNaN(amount) || amount <= 0) {
    setFieldError(amountInput, errorEls.amount, 'Введите положительную сумму кредита.');
    isValid = false;
  }

  if (rawDown === '' || isNaN(down) || down < 0) {
    setFieldError(downInput, errorEls.down, 'Первоначальный взнос не может быть отрицательным.');
    isValid = false;
  } else if (!isNaN(amount) && amount > 0 && down > amount) {
    setFieldError(downInput, errorEls.down, 'Взнос не должен превышать сумму кредита.');
    isValid = false;
  }

  if (rawRate === '' || isNaN(rate) || rate < 0 || rate > 100) {
    setFieldError(rateInput, errorEls.rate, 'Укажите годовую ставку от 0 до 100%.');
    isValid = false;
  }

  if (rawYears === '' || isNaN(years) || years <= 0 || !Number.isInteger(years)) {
    setFieldError(yearsInput, errorEls.years, 'Укажите срок в полных годах (целое число больше 0).');
    isValid = false;
  }

  if (!isValid) {
    return null;
  }

  return {
    amount: amount,
    down: down,
    rate: rate,
    years: years
  };
}

function calculateAnnuity(amount, down, annualRate, years) {
  var principal = amount - down;
  var months = years * 12;

  if (principal === 0) {
    return {
      principal: 0,
      monthly: 0,
      interest: 0,
      total: 0
    };
  }

  var monthlyPayment;
  if (annualRate === 0) {
    monthlyPayment = principal / months;
  } else {
    var monthlyRate = annualRate / 100 / 12;
    monthlyPayment = principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  }

  var totalPayment = monthlyPayment * months;
  var totalInterest = totalPayment - principal;

  return {
    principal: principal,
    monthly: monthlyPayment,
    interest: totalInterest,
    total: totalPayment
  };
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  var values = validateInputs();
  if (!values) {
    resultSection.hidden = true;
    return;
  }

  var res = calculateAnnuity(values.amount, values.down, values.rate, values.years);

  document.getElementById('res-principal').textContent = formatRub(res.principal);
  document.getElementById('res-monthly').textContent = formatRub(res.monthly);
  document.getElementById('res-interest').textContent = formatRub(res.interest);
  document.getElementById('res-total').textContent = formatRub(res.total);

  resultSection.hidden = false;
});

resetButton.addEventListener('click', function () {
  form.reset();
  clearErrors();
  resultSection.hidden = true;
});
