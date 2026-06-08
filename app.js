const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '0';
let lastAnswer = '';

function updateDisplay() {
  expressionEl.textContent = expression || '0';
  resultEl.textContent = lastAnswer || '0';
}

function appendValue(value) {
  if (expression === '0' && value !== '.') {
    expression = value;
  } else if (expression === '0' && value === '.') {
    expression = '0.';
  } else {
    expression += value;
  }
  updateDisplay();
}

function evaluateExpression() {
  try {
    const safeExpression = expression.replace(/%/g, '/100');
    const answer = Function('return ' + safeExpression)();
    lastAnswer = String(answer);
    expression = String(answer);
    updateDisplay();
  } catch (error) {
    lastAnswer = 'Error';
    expression = '0';
    updateDisplay();
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value) {
      appendValue(value);
      return;
    }

    if (action === 'clear') {
      expression = '0';
      lastAnswer = '0';
      updateDisplay();
      return;
    }

    if (action === 'delete') {
      expression = expression.length <= 1 ? '0' : expression.slice(0, -1);
      updateDisplay();
      return;
    }

    if (action === 'percent') {
      expression += '%';
      updateDisplay();
      return;
    }

    if (action === 'equals') {
      evaluateExpression();
    }
  });
});

window.addEventListener('keydown', (event) => {
  const key = event.key;

  if (/^[0-9]$/.test(key) || key === '.') {
    appendValue(key);
    return;
  }

  if (['+', '-', '*', '/'].includes(key)) {
    expression += key;
    updateDisplay();
    return;
  }

  if (key === '%') {
    expression += '%';
    updateDisplay();
    return;
  }

  if (key === 'Enter' || key === '=') {
    evaluateExpression();
    return;
  }

  if (key === 'Backspace') {
    expression = expression.length <= 1 ? '0' : expression.slice(0, -1);
    updateDisplay();
    return;
  }

  if (key.toLowerCase() === 'c') {
    expression = '0';
    lastAnswer = '0';
    updateDisplay();
  }
});

updateDisplay();
