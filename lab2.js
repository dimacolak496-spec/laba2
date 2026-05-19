"use strict";

/**
 * Выводит элементы массива в формате:
 * Element index: value
 * @param {Array} array - входной массив
 * @returns {void}
 */
function printArray(array) {
    if (!Array.isArray(array)) {
        throw new TypeError("Argument must be an array");
    }

    for (let i = 0; i < array.length; i++) {
        console.log("Element " + i + ": value " + array[i]);
    }
}

/**
 * Выводит элементы массива в формате:
 * index: value
 * @param {Array} array - входной массив
 * @returns {void}
 */
function printArray1(array) {
    if (!Array.isArray(array)) {
        throw new TypeError("Argument must be an array");
    }

    for (let i = 0; i < array.length; i++) {
        console.log(i + ": " + array[i]);
    }
}

/**
 * Выполняет callback для каждого элемента массива
 * @param {Array} array
 * @param {Function} callback
 * @returns {void}
 */
function forEach(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    for (let i = 0; i < array.length; i++) {
        callback(array[i], i, array);
    }
}

/**
 * Создает новый массив из результатов callback
 * @param {Array} array
 * @param {Function} callback
 * @returns {Array}
 */
function map(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    let result = [];

    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }

    return result;
}

/**
 * Возвращает новый массив элементов,
 * которые удовлетворяют условию callback
 * @param {Array} array
 * @param {Function} callback
 * @returns {Array}
 */
function filter(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    let result = [];

    for (let i = 0; i < array.length; i++) {

        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }

    }

    return result;
}

/**
 * Возвращает первый элемент,
 * который удовлетворяет условию
 * @param {Array} array
 * @param {Function} callback
 * @returns {*}
 */
function find(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    for (let i = 0; i < array.length; i++) {

        if (callback(array[i], i, array)) {
            return array[i];
        }

    }

    return undefined;
}

/**
 * Проверяет есть ли хотя бы один элемент,
 * который удовлетворяет условию
 * @param {Array} array
 * @param {Function} callback
 * @returns {boolean}
 */
function some(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    for (let i = 0; i < array.length; i++) {

        if (callback(array[i], i, array)) {
            return true;
        }

    }

    return false;
}

/**
 * Проверяет удовлетворяют ли все элементы условию
 * @param {Array} array
 * @param {Function} callback
 * @returns {boolean}
 */
function every(array, callback) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    for (let i = 0; i < array.length; i++) {

        if (!callback(array[i], i, array)) {
            return false;
        }

    }

    return true;
}

/**
 * Последовательно обрабатывает элементы массива
 * и возвращает итоговое значение
 * @param {Array} array
 * @param {Function} callback
 * @param {*} initialValue
 * @returns {*}
 */
function reduce(array, callback, initialValue) {

    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    if (array.length === 0 && initialValue === undefined) {
        return undefined;
    }

    let accumulator;
    let startIndex;

    if (initialValue !== undefined) {
        accumulator = initialValue;
        startIndex = 0;
    } else {
        accumulator = array[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }

    return accumulator;
}

/* =====================
   Примеры использования
===================== */

const numbers = [1, 2, 3, 4, 5];

printArray(numbers);
printArray1(numbers);

forEach(numbers, (el, i) => {
    console.log("forEach:", el, i);
});

const squared = map(numbers, (n) => n * n);
console.log("map:", squared);

const even = filter(numbers, (n) => n % 2 === 0);
console.log("filter:", even);

const firstEven = find(numbers, (n) => n % 2 === 0);
console.log("find:", firstEven);

const hasEven = some(numbers, (n) => n % 2 === 0);
console.log("some:", hasEven);

const allPositive = every(numbers, (n) => n > 0);
console.log("every:", allPositive);

const sum = reduce(numbers, (acc, n) => acc + n, 0);
console.log("reduce:", sum);