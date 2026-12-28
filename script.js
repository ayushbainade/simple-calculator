const display = document.getElementById("display");
const expressionEl = document.getElementById("expression");

const VALID_EXPRESSION = /^[0-9+\-*/.() ]+$/;

function appendValue(val) {
  if (display.value === "Error") {
    display.value = "";
  }
  display.value += val;
}

function clearDisplay() {
  display.value = "";
  expressionEl.textContent = "";
}

function deleteLast() {
  if (display.value === "Error") {
    clearDisplay();
    return;
  }
  display.value = display.value.slice(0, -1);
}

function toggleSign() {
  const val = display.value;
  if (!val || val === "Error" || val === "0") return;

  if (/^-?\d*\.?\d+$/.test(val)) {
    display.value = val.startsWith("-") ? val.slice(1) : `-${val}`;
    return;
  }

  if (/\(-\d*\.?\d+\)$/.test(val)) {
    display.value = val.replace(/\(-(\d*\.?\d+)\)$/, "$1");
  } else if (/\d*\.?\d+$/.test(val)) {
    display.value = val.replace(/(\d*\.?\d+)$/, "(-$1)");
  }
}

function calculate() {
  const expr = display.value.trim();
  if (!expr) return;

  if (!VALID_EXPRESSION.test(expr)) {
    display.value = "Error";
    return;
  }

  try {
    const result = Function(`"use strict"; return (${expr});`)();
    if (typeof result !== "number" || !Number.isFinite(result)) {
      display.value = "Error";
      return;
    }
    expressionEl.textContent = `${expr} =`;
    display.value = String(Number(result.toPrecision(12)));
  } catch {
    display.value = "Error";
  }
}

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (/^[0-9+\-*/.]$/.test(key)) {
    appendValue(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearDisplay();
  }
});
