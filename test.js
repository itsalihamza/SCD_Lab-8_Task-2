const { celsiusToFahrenheit, fahrenheitToCelsius } = require('./converter');

function testCelsiusToFahrenheit(celsius, expected) {
    const result = celsiusToFahrenheit(celsius);
    if (result === expected) {
        console.log(`Test Passed: ${celsius}°C -> ${result}°F`);
    } else {
        console.log(`Test Failed: ${celsius}°C -> ${result}°F (expected ${expected}°F)`);
    }
}

function testFahrenheitToCelsius(fahrenheit, expected) {
    const result = fahrenheitToCelsius(fahrenheit);
    if (result === expected) {
        console.log(`Test Passed: ${fahrenheit}°F -> ${result}°C`);
    } else {
        console.log(`Test Failed: ${fahrenheit}°F -> ${result}°C (expected ${expected}°C)`);
    }
}

// Test cases
testCelsiusToFahrenheit(0, 32);
testCelsiusToFahrenheit(100, 212);
testFahrenheitToCelsius(212, 100);