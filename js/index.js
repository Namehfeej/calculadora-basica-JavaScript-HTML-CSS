const inputNumberOne = document.getElementById("inputNumberOne");
const inputNumberTwo = document.getElementById("inputNumberTwo");
const result = document.getElementById("display_result");

const addButton = document.getElementById("btn-add");
addButton.addEventListener("click", add);

const subtractButton = document.getElementById("btn-subtract");
subtractButton.addEventListener("click", subtract);

const multiplyButton = document.getElementById("btn-multiply");
multiplyButton.addEventListener("click", multiply);

const divideButton = document.getElementById("btn-divide");
divideButton.addEventListener("click", divide);

const clearButton = document.getElementById("btn-clear");
clearButton.addEventListener("click", clear);



function add() {
    const numberOne = parseFloat(inputNumberOne.value);
    const numberTwo = parseFloat(inputNumberTwo.value);
    if (isNaN(numberOne) || isNaN(numberTwo)) {
        result.innerHTML = "Ingresa números válidos";
        return;
    } else {
        const sum = numberOne + numberTwo;
        result.innerHTML = `${sum}`;
    }
    
    
}

function subtract() {
    const numberOne = parseFloat(inputNumberOne.value);
    const numberTwo = parseFloat(inputNumberTwo.value);
    if (isNaN(numberOne) || isNaN(numberTwo)) {
        result.innerHTML = "Ingresa números válidos";
        return;
    } else {
        const difference = numberOne - numberTwo;
        result.innerHTML = `${difference}`;
    }
    
}

function multiply() {
    const numberOne = parseFloat(inputNumberOne.value);
    const numberTwo = parseFloat(inputNumberTwo.value);
    if (isNaN(numberOne) || isNaN(numberTwo)) {
        result.innerHTML = "Ingresa números válidos";
        return;
    } else {
        const product = numberOne * numberTwo;
        result.innerHTML = `${product}`;
    }
    
}

function divide() {
    const numberOne = parseFloat(inputNumberOne.value);
    const numberTwo = parseFloat(inputNumberTwo.value);
    if (isNaN(numberOne) || isNaN(numberTwo)) {
        result.innerHTML = "Ingresa números válidos";
        return;
    } else {
        if (numberTwo === 0) {
        result.innerHTML = "No se puede dividir entre 0";
        return;
        }
        const quotient = numberOne / numberTwo;
        result.innerHTML = `${quotient}`;
    }
    
}

function clear() {
    inputNumberOne.value = "";
    inputNumberTwo.value = "";
    result.innerHTML = "";
}

