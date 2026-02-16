import {add, subtract, multiply} from './mathModule.js';
import {toUpperCase, toLowerCase} from './stringModule.js';
import {findMax, reverseArray} from './arrayModule.js';
import {addAndLogUpper} from './mathModule.js';

console.log(add(5, 3)); // Output: 8
console.log(subtract(5, 3)); // Output: 2
console.log('Uppercase: ', toUpperCase('hello')); // Output: Uppercase: HELLO
console.log('Lowercase: ', toLowerCase('WORLD')); // Output: Lowercase: world
console.log('Multiplication: ', multiply(5, 3)); // Output: Multiplication: 15
console.log('Max in array: ', findMax([1, 2, 3, 4, 5])); // Output: Max in array: 5
console.log('Reversed array: ', reverseArray([1, 2, 3, 4, 5])); // Output: Reversed array: [5, 4, 3, 2, 1]
addAndLogUpper(5, 3); // This will log the sum in uppercase (though it may not make sense for numbers)

// Combined array, math, and string modules scenario
console.log('\n--- Combined Module Test ---');
const numbers = [2, 8, 15, 3, 9, 22, 7];
const maxNumber = findMax(numbers);
console.log('Array: ', numbers);
console.log('Max number found: ', maxNumber);

const multiplierValue = 3;
const resultProduct = multiply(maxNumber, multiplierValue);
console.log(`Max (${maxNumber}) multiplied by ${multiplierValue}: `, resultProduct);

const resultAsString = resultProduct.toString();
const resultInUppercase = toUpperCase(resultAsString);
console.log('Result converted to uppercase: ', resultInUppercase);