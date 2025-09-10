// Absolute Value Calculation//
function calculateAbsoluteValue(number) {
    return Math.abs(number);
}

// Power Calculation//
function calculatePower(base, exponent) {
    return Math.pow(base, exponent);
}

// Square Root Finder //
function findSquareRoot(number) {
    return Math.sqrt(number);
}

// Maximum and Minimum Finder //
function findMaximumMinimum(numbers) {
    return {
        maximum: Math.max(...numbers),
        minimum: Math.min(...numbers)
    };
}

// Random Number Generator
function randomNumberGenerator(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Custom Rounding //
function customRoundingDecimals(number, decimals) {
    return Number(number.toFixed(decimals));
}


// Test the calculator with the provided numbers //
console.log("Absolute value of -45.67: ", calculateAbsoluteValue(-45.67));

console.log("5 raised to the power of 3: ", calculatePower(5, 3));

console.log("The square root of 144: ", findSquareRoot(144));

const numList = [3, 78, -12, 0.5, 27];
const { maximum, minimum } = findMaximumMinimum(numList);
console.log("Maximum number in list: ", maximum);
console.log("Minimum number in list: ", minimum);

console.log("Randomly generated number: ", randomNumberGenerator(1, 50));

console.log("Rounded to 2 decimal places: ", customRoundingDecimals(23.67891, 2));
