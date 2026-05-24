(function(){
  const display = document.getElementById('display');
  let current = '0';
  let operator = null;
  let previous = null;

  function update() { display.textContent = current }

  function inputDigit(d){
    if (current === '0' && d !== '.') current = d;
    else if (d === '.' && current.includes('.')) return;
    else current += d;
  }

  function clearAll(){ current = '0'; operator = null; previous = null }

  function toggleNeg(){ if (current === '0') return; current = String(-parseFloat(current)) }

  function percent(){ current = String(parseFloat(current) / 100) }

  function applyOp(op){
    if (operator && previous !== null){
      const a = parseFloat(previous);
      const b = parseFloat(current);
      let res = 0;
      if (operator === '+') res = a + b;
      if (operator === '-') res = a - b;
      if (operator === '*') res = a * b;
      if (operator === '/') res = b === 0 ? 'Error' : a / b;
      previous = String(res);
      current = '0';
    } else {
      previous = current;
      current = '0';
    }
    operator = op;
  }

  function equals(){
    if (operator == null || previous === null) return;
    applyOp(operator);
    current = previous;
    previous = null;
    operator = null;
  }

  document.querySelector('.keys').addEventListener('click', e=>{
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.hasAttribute('data-num')){
      inputDigit(btn.textContent.trim()); update(); return;
    }
    const action = btn.getAttribute('data-action');
    if (action === 'clear'){ clearAll(); update(); return }
    if (action === 'neg'){ toggleNeg(); update(); return }
    if (action === 'percent'){ percent(); update(); return }
    if (action === 'op'){ applyOp(btn.textContent.trim()); update(); return }
    if (action === 'equals'){ equals(); update(); return }
  });

  update();
})();
