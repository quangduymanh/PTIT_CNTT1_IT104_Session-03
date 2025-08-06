"use strict";
function parseNum(value) {
    const num = Number(value);
    return isNaN(num) ? null : num;
}
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return b === 0 ? "Không thể chia cho 0" : a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(n) {
    return n < 0 ? "Không căn được số âm" : Math.sqrt(n);
}
function factorial(n) {
    if (n < 0 || !Number.isInteger(n))
        return "Chỉ tính giai thừa số nguyên không âm";
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
function handleCalc(operator) {
    const input1 = document.getElementById("input1").value;
    const input2 = document.getElementById("input2").value;
    const num1 = parseNum(input1);
    const num2 = parseNum(input2);
    const resultBox = document.getElementById("result");
    if (num1 === null || (["+", "-", "*", "/", "^"].indexOf(operator) && num2 === null)) {
        resultBox.innerText = "Vui lòng nhập đúng số!";
        return;
    }
    let result = "";
    switch (operator) {
        case "+":
            result = add(num1, num2);
            break;
        case "-":
            result = subtract(num1, num2);
            break;
        case "*":
            result = multiply(num1, num2);
            break;
        case "/":
            result = divide(num1, num2);
            break;
        case "^":
            result = power(num1, num2);
            break;
        case "√":
            result = sqrt(num1);
            break;
        case "!":
            result = factorial(num1);
            break;
    }
    resultBox.innerText = `Kết quả: ${result}`;
}
