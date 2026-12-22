// This function runs when one of the four buttons is clicked
function calculate(operator) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const result = document.getElementById("result");

  // Check that both boxes are filled
  if (first === "" || second === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  // Input values are text, so convert them into numbers
  const a = Number(first);
  const b = Number(second);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else {
    if (b === 0) {
      result.textContent = "You cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  // toPrecision removes tiny decimal errors, e.g. 0.1 + 0.2 shows 0.3
  result.textContent = "Result: " + Number(answer.toPrecision(15));
}
