   let firstNumber = "";
let operator = "";
let secondNumber = "";

function press(num) {
    if (operator === "") {
        firstNumber += num;
        document.getElementById("display").value = firstNumber;
    } else {
        secondNumber += num;
        document.getElementById("display").value = secondNumber;
    }
}

function setOp(op) {
    operator = op;
}

function calculate() {
    let a = parseFloat(firstNumber);
    let b = parseFloat(secondNumber);
    let result;

    if (operator === "+") result = a + b;
    if (operator === "-") result = a - b;
    if (operator === "*") result = a * b;
    if (operator === "/") result = b === 0 ? "Error" : a / b;

    document.getElementById("display").value = result;

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
}

function clearAll() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    document.getElementById("display").value = "";
}