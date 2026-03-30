const CalculatorController = (() => {
  const actions = {
    reset: () => CalculatorModel.reset(),
    evaluate: () => CalculatorModel.evaluate(),
    'toggle-sign': () => CalculatorModel.toggleSign(),
    backspace: () => CalculatorModel.backspace(),
    decimal: () => CalculatorModel.inputDecimal(),
  };

  const keyMap = {
    Enter: 'evaluate', '=': 'evaluate',
    Backspace: 'backspace',
    Escape: 'reset', Delete: 'reset',
  };

  const refresh = () => CalculatorView.render(CalculatorModel.getState());

  const handle = (btn) => {
    CalculatorView.flashButton(btn);
    const { action, digit, op } = btn.dataset;
    if (digit !== undefined) CalculatorModel.inputDigit(digit);
    else if (action) actions[action]?.();
    else if (op !== undefined) CalculatorModel.setOperator(op);
    refresh();
  };

  const init = () => {
    CalculatorView.elements.buttons.forEach((btn) => btn.addEventListener('click', () => handle(btn)));

    document.addEventListener('keydown', (e) => {
      if (['Enter', '=', 'Backspace', 'Escape', 'Delete'].includes(e.key)) e.preventDefault();
      const { key } = e;
      if (key >= '0' && key <= '9') CalculatorModel.inputDigit(key);
      else if (key === '.') CalculatorModel.inputDecimal();
      else if (['+', '-', '*', '/'].includes(key)) CalculatorModel.setOperator(key);
      else if (keyMap[key]) actions[keyMap[key]]();
      else return;
      refresh();
    });

    refresh();
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => CalculatorController.init());
