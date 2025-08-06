function parseToNumber(value: string | number): number | null {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return isNaN(num) ? null : num;
}

function add(a: string | number, b: string | number): number | string {
    const numA = parseToNumber(a);
    const numB = parseToNumber(b);
    if (numA === null || numB === null) return "Tham số không hợp lệ!";
    return numA + numB;
}

function subtract(a: string | number, b: string | number): number | string {
    const numA = parseToNumber(a);
    const numB = parseToNumber(b);
    if (numA === null || numB === null) return "Tham số không hợp lệ!";
    return numA - numB;
}

function multiply(a: string | number, b: string | number): number | string {
    const numA = parseToNumber(a);
    const numB = parseToNumber(b);
    if (numA === null || numB === null) return "Tham số không hợp lệ!";
    return numA * numB;
}

function divide(a: string | number, b: string | number): number | string {
    const numA = parseToNumber(a);
    const numB = parseToNumber(b);
    if (numA === null || numB === null || numB === 0) return "Tham số không hợp lệ!";
    return numA / numB;
}

console.log(add("10", 5));      
console.log(subtract(20, "7"));   
console.log(multiply("3", "4"));  
console.log(divide(10, "2"));   
console.log(add("abc", 5));      
