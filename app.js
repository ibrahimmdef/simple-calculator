const display = document.querySelector("#display");

function appendToDisplay(input) {
  display.value += input;
}

function clearLastInput() {
  display.value = display.value.slice(0, -1);
}

function clearDisplay() {
  display.value = "";
  output.textContent = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = display.value = "NaN";
  }
}
