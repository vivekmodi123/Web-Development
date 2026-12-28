const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const zero = document.getElementById("zero");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const star = document.getElementById("star");
const slash = document.getElementById("slash");
const equality = document.getElementById("equality");
const ac = document.getElementById("ac");
const clear = document.getElementById("clear");
const screen = document.querySelector(".screen");

let firstOperand = "";
let secondOperand = "";
let operator = "";
let finalResult = "";

//function for logging operand
function logOperand(operand, value) {
  if (operand) {
    operand += value;
    screen.innerText = operand;
  } else {
    operand = value;
    screen.innerText = operand;
  }
  return operand;
}

//function for logging operator
function logOperator(operator, operand) {
  operator = operand + operator;
  screen.innerText = operator;
}

one.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "1");
});
two.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "2");
});

three.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "3");
});

four.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "4");
});

five.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "5");
});

six.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "6");
});

seven.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "7");
});

eight.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "8");
});

nine.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "9");
});

zero.addEventListener("click", function () {
  firstOperand = logOperand(firstOperand, "0");
});

plus.addEventListener("click", () => {
  logOperator("+", firstOperand);
});

minus.addEventListener("click", () => {
  logOperator("-", firstOperand);
});

star.addEventListener("click", () => {
  logOperator("*", firstOperand);
});

slash.addEventListener("click", () => {
  logOperator("/", firstOperand);
});

equality.addEventListener("click", () => {
  screen.innerText = "=";
});

ac.addEventListener("click", () => {
  screen.innerText = "ac";
});

clear.addEventListener("click", () => {
  screen.innerText = "clear";
});
