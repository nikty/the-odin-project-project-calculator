const PRECISION = 8;

let buttons = document.querySelectorAll(".calculator button");
let display = document.querySelector("#display");
display.textContent = "";
let power = 0;
let currentValue;
let previousValue;
let currentOperation;
let lastKey;

function handleButton(event) {
    let btn = event.target;
    // If calculator is powered off, only react to [ON/C]
    if (!power && btn.id != "on-clear") {
        return;
    }
    switch (btn.id) {
    case "on-clear":
        handleOnClear();
        break;
    case "button-1":
        handleDigit(1);
        break;
    case "button-2":
        handleDigit(2);
        break;
    case "button-3":
        handleDigit(3);
        break;
    case "button-4":
        handleDigit(4);
        break;
    case "button-5":
        handleDigit(5);
        break;
    case "button-6":
        handleDigit(6);
        break;
    case "button-7":
        handleDigit(7);
        break;
    case "button-8":
        handleDigit(8);
        break;
    case "button-9":
        handleDigit(9);
        break;
    case "button-0":
        handleDigit(0);
        break;
    case "add":
        handleOperation("add");
        break;
    case "equals":
        operate(currentOperation, previousValue, currentValue);
        break;
    }
}

// If in the middle of operation, first [ON/C] resets current value,
// and second resets operation.
function handleOnClear() {
    if (!power) {
        power = 1;
        resetCurrent();
        return;
    }
    if (lastKey == "on-clear") {
        reset();
    } else {
        resetCurrent();
    }
}

// reset current input value (correction)
function resetCurrent() {
    currentValue = 0;
    updateDisplay();
}

// Reset current value and current operation to start new calculation
function reset() {
    resetCurrent();
    currentOperation = null;
}

// TODO: [ON/C] [MRC] [MRC] [ON/C]
function resetHard() {
}

function updateDisplay() {
    display.textContent = currentValue;
}

function handleDigit(digit) {
    if (currentValue == 0) {
        display.textContent = "";
    }
    appendToDisplay(digit);
}

function handleOperation(op) {
    currentOperation = op;
    previousValue = currentValue;
    currentValue = 0;
}

function appendToDisplay(digit) {
    display.textContent += digit;
    currentValue = Number(display.textContent);
}

function operate(op, prev, cur) {
    switch (op) {
    case "add":
        currentValue = prev + cur;
        break;
    case "multiply":
        currentValue = prev * cur;
        break
    case "divide":
        currentValue = prev / cur;
        break;
    case "subtract":
        currentValue = prev - cur;
        break;
    }
    updateDisplay();
}
    

for (let button of buttons) {
    button.addEventListener("click", handleButton);
}
    
