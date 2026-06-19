const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalButton = document.querySelector(".equal");
const clearButton = document.querySelector(".clear");
const decimalButton = document.querySelector(".decimal");
const backspaceButton = document.querySelector(".backspace");

let currentInput = "";
let previousInput = "";
let operator = "";

function updateDisplay() {
  display.textContent = currentInput || "0";
}

function calculate() {
  const prev = Number(previousInput);
  const current = Number(currentInput);

  if (operator === "+") {
    return prev + current;
  }
  if (operator === "-") {
    return prev - current;
  }
  if (operator === "*") {
    return prev * current;
  }
  if (operator === "/") {
    return prev / current;
  }
  if (operator === "%") {
    return prev % current;
  }
}

function handleNumber(num) {
  if (currentInput.length >= 9) return;
  currentInput += num;
  updateDisplay();
}

function handleBackspace() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

function handleEqual() {
  if (
    previousInput === "" || 
    currentInput === "" || 
    operator === ""
  ) return;

  const result = calculate();
  currentInput = result.toString();
  previousInput = "";
  operator = "";
  updateDisplay();
}

function handleOperator(SelectedOperator) {
  if (currentInput === "") return;

  if (
    previousInput !== "" &&
    operator !== "" &&
    currentInput !== ""
  ) {
    const result = calculate();
    previousInput = result.toString();
  } else {
    previousInput = currentInput;
  }
  operator = SelectedOperator;
  currentInput = "";
}

function handleDecimal() {
  if (currentInput.includes(".")) return;

  if (currentInput === "") {
    currentInput = "0.";
  } else {
    currentInput += ".";
  }

  updateDisplay();
}

function handleClear() {
  currentInput = "";
  previousInput = "";
  operator = "";

  updateDisplay();
}

// Event Listeners
numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleNumber(button.textContent);
  });
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleOperator(button.textContent);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") {
    handleNumber(event.key);
  }

  if ("+-*/%".includes(event.key)) {
    handleOperator(event.key);
  }
  
  if (event.key === "Backspace") {
    handleBackspace();
  }

  if (event.key === "Enter") {
    handleEqual();
  }

  if (event.key === ".") {
    handleDecimal();
  }

});

decimalButton.addEventListener("click", () => {
  handleDecimal();
});

equalButton.addEventListener("click", () => {
  handleEqual();
});

backspaceButton.addEventListener("click", () => {
  handleBackspace();
});

clearButton.addEventListener("click", () => {
  handleClear();
});
