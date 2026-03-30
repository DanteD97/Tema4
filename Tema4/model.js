const CalculatorModel = (() => {
  let state = {
    operand1: null,
    operator: null,
    displayValue: '0',
    expression: '',
    hasError: false,
    justEvaluated: false,
  };

  const getState = () => ({ ...state });

  const reset = () => {
    state = { operand1: null, operator: null, displayValue: '0', expression: '', hasError: false, justEvaluated: false };
  };

  const fmt = (v) => parseFloat(v.toFixed(8)).toString();

  const calc = (a, b, op) => {
    if (op === '/' && b === 0) return { error: true, message: 'ERR: DIV/0' };
    const r = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b;
    if (!isFinite(r) || isNaN(r)) return { error: true, message: 'ERR: OVERFLOW' };
    return { error: false, value: r };
  };

  const inputDigit = (digit) => {
    if (state.hasError) return;
    if (state.justEvaluated) {
      state = { ...state, displayValue: String(digit), expression: '', operand1: null, operator: null, justEvaluated: false };
      return;
    }
    if (state.displayValue.length >= 12) return;
    state.displayValue = state.displayValue === '0' && digit !== '.' ? String(digit) : state.displayValue + String(digit);
  };

  const inputDecimal = () => {
    if (state.hasError) return;
    if (state.justEvaluated) { state.displayValue = '0.'; state.justEvaluated = false; return; }
    if (!state.displayValue.includes('.')) state.displayValue += '.';
  };

  const setOperator = (op) => {
    if (state.hasError) return;
    const cur = parseFloat(state.displayValue);
    if (state.operator && !state.justEvaluated && state.operand1 !== null) {
      const r = calc(state.operand1, cur, state.operator);
      if (r.error) { state.hasError = true; state.displayValue = r.message; state.expression = r.message; return; }
      state.operand1 = r.value;
      state.displayValue = fmt(r.value);
      state.expression = fmt(r.value) + ' ' + op;
    } else {
      state.operand1 = cur;
      state.expression = fmt(cur) + ' ' + op;
    }
    state.operator = op;
    state.justEvaluated = false;
    state.displayValue = '0';
  };

  const evaluate = () => {
    if (state.hasError || !state.operator || state.operand1 === null) return;
    const b = parseFloat(state.displayValue);
    const expr = fmt(state.operand1) + ' ' + state.operator + ' ' + fmt(b);
    const r = calc(state.operand1, b, state.operator);
    if (r.error) { state.hasError = true; state.displayValue = r.message; state.expression = expr + ' = ERR'; return; }
    state.expression = expr + ' =';
    state.displayValue = fmt(r.value);
    state.operand1 = r.value;
    state.operator = null;
    state.justEvaluated = true;
  };

  const toggleSign = () => {
    if (state.hasError || state.displayValue === '0') return;
    state.displayValue = state.displayValue.startsWith('-') ? state.displayValue.slice(1) : '-' + state.displayValue;
  };

  const backspace = () => {
    if (state.hasError || state.justEvaluated) return;
    state.displayValue = state.displayValue.length > 1 ? state.displayValue.slice(0, -1) : '0';
  };

  return { getState, reset, inputDigit, inputDecimal, setOperator, evaluate, toggleSign, backspace };
})();
