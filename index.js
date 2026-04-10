let display = document.getElementById("display");

// Add value
function append(value) {
  display.value += value;
}

// Clear all
function clearAll() {
  display.value = "";
}

// Delete last digit
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Percentage
function percentage() {
  try {
    display.value = eval(display.value) / 100;
  } catch {
    display.value = "Error";
  }
}

// Square root
function squareRoot() {
  try {
    display.value = Math.sqrt(eval(display.value));
  } catch {
    display.value = "Error";
  }
}

// Power of 2
function square() {
  try {
    let num = eval(display.value);
    display.value = num * num;
  } catch {
    display.value = "Error";
  }
}

// Power of 3
function cube() {
  try {
    let num = eval(display.value);
    display.value = num * num * num;
  } catch {
    display.value = "Error";
  }
}