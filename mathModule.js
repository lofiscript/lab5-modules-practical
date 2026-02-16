import { toUpperCase } from './stringModule.js';


export function add(a, b) {
    return a + b;
}   
export function subtract(a, b) {
    return a - b;
}
export function multiply(a, b) {
    return a * b;
}
export function addAndLogUpper(a, b) {
    const sum = add(a, b);
    console.log(toUpperCase(sum.toString()));
}