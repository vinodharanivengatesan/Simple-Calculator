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