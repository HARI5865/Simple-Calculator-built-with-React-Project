# Ex04 Simple Calculator - React Project
## Date:05-12-2026
## Name : HARIHARASUDHAN N
## Reg No : 212224040102

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

Calculator.jsx

```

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
```

Calculator.css

```

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Arial, sans-serif;
}

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  background:
    radial-gradient(circle at 15% 20%, #5533a5 0%, transparent 35%),
    radial-gradient(circle at 85% 80%, #126d91 0%, transparent 35%),
    linear-gradient(135deg, #090d20, #171c3b, #101a32);
}

.calculator {
  width: 350px;
  padding: 25px;
  border-radius: 25px;
  background: rgba(20, 25, 48, 0.92);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}

.top {
  display: flex;
  justify-content: space-between;
  color: #ffffff;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 25px;
}

.status {
  color: #53e6b0;
  font-size: 10px;
}

.screen {
  min-height: 120px;
  padding: 20px 15px;
  margin-bottom: 20px;
  border-radius: 15px;
  background: #0a1021;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  overflow: hidden;
}

.expression {
  color: #8290ad;
  font-size: 14px;
  min-height: 20px;
}

.display {
  color: #ffffff;
  font-size: 38px;
  font-weight: 600;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.buttons button {
  height: 60px;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 14px;
  background: #242d49;
  color: white;
  font-size: 21px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.buttons button:hover {
  background: #39476c;
  transform: translateY(-3px);
}

.buttons button:active {
  transform: scale(0.94);
}

.buttons button.special {
  background: #39435f;
  color: #65d9f5;
}

.buttons button.operator {
  background: #4935a0;
  color: white;
}

.buttons button.operator:hover {
  background: #6650cf;
}

.buttons button.equal {
  background: linear-gradient(135deg, #12b8a6, #267de0);
  color: white;
}

.buttons button.equal:hover {
  background: linear-gradient(135deg, #18d5bc, #398fff);
}

.footer {
  margin-top: 22px;
  color: #7785a7;
  font-size: 9px;
  text-align: center;
  letter-spacing: 1.5px;
}

@media (max-width: 420px) {
  .calculator {
    width: 100%;
    max-width: 350px;
    padding: 18px;
  }

  .buttons {
    gap: 9px;
  }

  .buttons button {
    height: 55px;
  }
}
```

App.jsx
```
import Calculator from './calculator.jsx';

function App() {
  return <Calculator />;
}

export default App;

```
Main.jsx
```

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```




## OUTPUT

![alt text](<Screenshot 2026-12-05 134714.png>)


## RESULT
The program for developing a simple calculator in React.js is executed successfully.
