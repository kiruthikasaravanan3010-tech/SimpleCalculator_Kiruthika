import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } 
    else if (value === "DEL") {
      setDisplay(display.slice(0, -1));
    } 
    else if (value === "=") {
      try {
        const result = eval(display.replace("×", "*").replace("÷", "/"));
        setDisplay(result.toString());
      } catch {
        setDisplay("Error");
      }
    } 
    else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    "C", "DEL", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
  ];

  return (
    <div className="calculator">

      <h1>🧮 Calculator</h1>

      <div className="display">
        {display || "0"}
      </div>

      <div className="buttons">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() => handleClick(button)}
            className={
              button === "="
                ? "equal"
                : ["+", "-", "×", "÷"].includes(button)
                ? "operator"
                : ""
            }
          >
            {button}
          </button>
        ))}
      </div>

    </div>
  );
}

export default App;