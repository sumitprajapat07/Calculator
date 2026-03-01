const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteValue() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const operator = document.getElementsByClassName("operator");
  let num1 = parseFloat(document.getElementById("num1").value);
  switch (operator) {
    case "+":
      return num1 + num1;
      break;
    case "-":
      return num1 - num1;
      break;
    case "*":
      result = num1 * num1;
      break;
    case "/":
      if (num2 === 0) {
        result = "Cannot divide by 0";
      } else {
        result = num1 / num1;
      }
      break;
    default:
      result = "Invalid Operator";
  }

  if (display.value.trim() === "") return;
  try {
    display.value = Function("return " + display.value)();
  } catch (error) {
    alert("Invalid Expression");
  }
}
