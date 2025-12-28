let display = document.getElementById("display");
let mode = "DEG"; // default mode

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function setMode(selectedMode) {
    mode = selectedMode;
}

function toRadian(value) {
    return mode === "DEG" ? value * (Math.PI / 180) : value;
}

function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0) return 1;

    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

function scientific(operation) {
    let value = parseFloat(display.value);

    switch (operation) {
        case "sin":
            display.value = Math.sin(toRadian(value));
            break;
        case "cos":
            display.value = Math.cos(toRadian(value));
            break;
        case "tan":
            display.value = Math.tan(toRadian(value));
            break;
        case "sinh":
            display.value = Math.sinh(value);
            break;
        case "cosh":
            display.value = Math.cosh(value);
            break;
        case "tanh":
            display.value = Math.tanh(value);
            break;
        case "sqrt":
            display.value = Math.sqrt(value);
            break;
        case "log":
            display.value = Math.log10(value);
            break;
        case "ln":
            display.value = Math.log(value);
            break;
        case "pow2":
            display.value = Math.pow(value, 2);
            break;
        case "pow2x":
            display.value = Math.pow(2, value);
            break;
        case "fact":
            display.value = factorial(value);
            break;
    }
}

