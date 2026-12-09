## Simple Calculator - React Project
## Date:0-03-2026
## Name :VINODHARANI V
## Reg No :212225040491
## AIM
To develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
STEP 1
Create a React App.

STEP 2
Open a terminal and run:

npx create-react-app simple-calculator
cd simple-calculator
npm start
STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

STEP 5
Create a new file Calculator.css in src/ and add the styling.

STEP 6
Open src/App.js and modify it.

STEP 7
Start the development server. npm start

STEP 8
Open http://localhost:3000/ in the browser.

STEP 9
Test the calculator by entering numbers and operations.

STEP 10
Fix styling issues and refine content placement.

STEP 11
Deploy the website.

STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

App.jsx
```jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  const deleteLast = () => {
    setDisplay(display.slice(0, -1));
  };

  const calculate = () => {
    try {
      if (!/^[0-9+\-*/.() ]+$/.test(display)) {
        setDisplay("Error");
        return;
      }

      const result = Function('"use strict"; return (' + display + ')')();

      setDisplay(Number.isFinite(result) ? String(result) : "Error");
    } catch {
      setDisplay("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
  ];

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input type="text" value={display} readOnly />

      <div className="buttons">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() =>
              button === "=" ? calculate() : handleClick(button)
            }
            className={button === "=" ? "equal" : ""}
          >
            {button}
          </button>
        ))}

        <button onClick={clearDisplay} className="clear">C</button>
        <button onClick={deleteLast} className="delete">DEL</button>
      </div>
    </div>
  );
}

export default App;
```
App.css
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #e8eaf6;
}

.calculator {
  width: 300px;
  margin: 70px auto;
  padding: 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  text-align: center;
}

h2 {
  color: #333;
}

input {
  width: 90%;
  height: 45px;
  margin-bottom: 15px;
  padding: 5px;
  font-size: 22px;
  text-align: right;
  border: 1px solid #aaa;
  border-radius: 5px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  padding: 15px;
  font-size: 18px;
  border: none;
  border-radius: 7px;
  background: #dfe3f0;
  cursor: pointer;
}

button:hover {
  background: #c5cae9;
}

.equal {
  background: #4caf50;
  color: white;
}

.clear {
  background: #f44336;
  color: white;
}

.delete {
  background: #ff9800;
  color: white;
}
```
## OUTPUT
![alt text](image.png)
## RESULT
The program for developing a simple calculator in React.js is executed successfull