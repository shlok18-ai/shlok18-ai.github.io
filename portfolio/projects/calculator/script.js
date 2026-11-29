const display = document.getElementById("display");
const historyBox = document.getElementById("history");

let current = "0";      // number being typed
let previous = null;    // first number
let operator = null;    // + - * /
let startNew = false;   // true when the next digit should start a new number

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

function updateScreen() {
  display.textContent = current;
  historyBox.textContent = operator ? previous + " " + symbols[operator] : "";
}

function addNumber(digit) {
  if (startNew || current === "Error") {
    current = "0";
    startNew = false;
  }
  if (digit === "." && current.includes(".")) return;
  if (current === "0" && digit !== ".") current = digit;
  else current += digit;
}

function calculate() {
  if (operator === null || current === "Error") return;
  const a = Number(previous);
  const b = Number(current);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") result = b === 0 ? NaN : a / b;

  // toPrecision removes errors such as 0.1 + 0.2 = 0.30000000000000004
  current = Number.isFinite(result) ? String(Number(result.toPrecision(12))) : "Error";
  previous = null;
  operator = null;
  startNew = true;
}

function chooseOperator(op) {
  if (current === "Error") return;
  // Solve the earlier operation first, e.g. 2 + 3 + 4
  if (operator !== null && !startNew) calculate();
  if (current === "Error") return;
  previous = current;
  operator = op;
  startNew = true;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  startNew = false;
}

function deleteLast() {
  if (startNew || current === "Error") return;
  current = current.slice(0, -1);
  if (current === "" || current === "-") current = "0";
}

function percent() {
  if (current === "Error") return;
  current = String(Number((Number(current) / 100).toPrecision(12)));
  startNew = false;
}

// Button clicks
document.querySelector(".keys").addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number) addNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action === "equals") calculate();
  if (button.dataset.action === "clear") clearAll();
  if (button.dataset.action === "delete") deleteLast();
  if (button.dataset.action === "percent") percent();
  button.blur();
  updateScreen();
});

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;
  if ("0123456789.".includes(key)) addNumber(key);
  else if ("+-*/".includes(key)) chooseOperator(key);
  else if (key === "Enter" || key === "=") calculate();
  else if (key === "Backspace") deleteLast();
  else if (key === "Escape") clearAll();
  else if (key === "%") percent();
  else return;
  event.preventDefault();
  updateScreen();
});
