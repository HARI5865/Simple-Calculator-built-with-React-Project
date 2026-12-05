
import { useState, useEffect } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');

  function calculate(value) {
    if (value === 'C') {
      setDisplay('0');
      setExpression('');
      return;
    }

    if (value === 'DEL') {
      setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
      return;
    }

    if (value === '=') {
      try {
        const result = Function('"use strict"; return (' + display + ')')();
        if (!Number.isFinite(result)) throw new Error();
        setExpression(display + ' =');
        setDisplay(String(Number(result.toFixed(8))));
      } catch {
        setExpression('Invalid calculation');
        setDisplay('Error');
      }
      return;
    }

    if (display === 'Error') {
      setDisplay(value);
      setExpression('');
      return;
    }

    if (value === '±') {
      setDisplay(String(Number(display) * -1));
      return;
    }

    if (value === '%') {
      setDisplay(String(Number(display) / 100));
      return;
    }

    if (['+', '-', '*', '/'].includes(value)) {
      const last = display.slice(-1);
      if (['+', '-', '*', '/'].includes(last)) {
        setDisplay(display.slice(0, -1) + value);
      } else {
        setDisplay(display + value);
      }
      return;
    }

    if (value === '.') {
      const current = display.split(/[+\-*/]/).pop();
      if (current.includes('.')) return;
      setDisplay(display + '.');
      return;
    }

    if (display === '0') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  }

  useEffect(() => {
    function handleKey(e) {
      if (/^[0-9]$/.test(e.key)) calculate(e.key);
      else if (['+', '-', '*', '/'].includes(e.key)) calculate(e.key);
      else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate('=');
      }
      else if (e.key === 'Backspace') calculate('DEL');
      else if (e.key === 'Escape') calculate('C');
      else if (e.key === '.') calculate('.');
      else if (e.key === '%') calculate('%');
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const buttons = [
    { value: 'C', type: 'special' },
    { value: '±', type: 'special' },
    { value: '%', type: 'special' },
    { value: '/', type: 'operator' },
    { value: '7' },
    { value: '8' },
    { value: '9' },
    { value: '*', type: 'operator' },
    { value: '4' },
    { value: '5' },
    { value: '6' },
    { value: '-', type: 'operator' },
    { value: '1' },
    { value: '2' },
    { value: '3' },
    { value: '+', type: 'operator' },
    { value: 'DEL', type: 'special' },
    { value: '0' },
    { value: '.' },
    { value: '=', type: 'equal' }
  ];

  return (
    <div className="page">
      <div className="calculator">
        <div className="top">
          <span>TECHIE</span>
          <span className="status">● ONLINE</span>
        </div>

        <div className="screen">
          <div className="expression">{expression}</div>
          <div className="display">{display.replace(/\*/g, '×').replace(/\//g, '÷')}</div>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn.value}
              className={btn.type || ''}
              onClick={() => calculate(btn.value)}
            >
              {btn.value === '*' ? '×' :
               btn.value === '/' ? '÷' :
               btn.value === 'DEL' ? '⌫' : btn.value}
            </button>
          ))}
        </div>

        <div className="footer">
          KEYBOARD SUPPORTED • REACT CALCULATOR
        </div>
      </div>
    </div>
  );
}

export default Calculator;
