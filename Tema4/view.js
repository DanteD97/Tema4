const CalculatorView = (() => {
  const el = {
    expression: document.getElementById('expression'),
    display: document.getElementById('display'),
    buttons: document.querySelectorAll('.btn'),
  };

  const render = (state) => {
    el.expression.textContent = state.expression || '\u00A0';
    el.display.textContent = state.displayValue;
    el.display.classList.toggle('error', state.hasError);

    const len = state.displayValue.length;
    el.display.style.fontSize = len > 10 ? '1.6rem' : len > 7 ? '2rem' : '2.6rem';

    document.querySelectorAll('.btn-op').forEach((btn) => {
      btn.classList.toggle('active-op', btn.dataset.op === state.operator);
    });
  };

  const flashButton = (btn) => {
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 120);
  };

  return { render, flashButton, elements: el };
})();
