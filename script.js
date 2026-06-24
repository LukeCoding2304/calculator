const display = document.getElementById('display');

function appendValue(value) {
  if (!display) return;

  if (display.value === '0' && value !== '.') {
    display.value = value;
    return;
  }

  if (display.value === 'Error') {
    display.value = '';
  }

  display.value += value;
}

function clearDisplay() {
  if (!display) return;
  display.value = '0';
}

function calculateResult() {
  if (!display) return;

  const expression = display.value.trim();
  if (!expression) {
    display.value = '0';
    return;
  }

  const sanitizedExpression = expression.replace(/[^0-9+\-*/().]/g, '');
  if (!sanitizedExpression) {
    display.value = 'Error';
    return;
  }

  try {
    const result = Function(`"use strict"; return (${sanitizedExpression})`)();
    display.value = Number.isFinite(result) ? result : 'Error';
  } catch {
    display.value = 'Error';
  }
}
