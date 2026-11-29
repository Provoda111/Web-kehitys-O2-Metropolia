// Getting required for the code HTML elements
const calculator_element = document.getElementById("calculator");
const calculation = document.getElementById("calculation");
const result_element = document.getElementById("result");
const result_button = document.getElementById("solve_calculation");

// For split
const sum_char = "+";
const difference_char = "-";
const multiplication_char = "*";
const division_char = "/";


result_button.addEventListener("click", function() {
    solveCalculation(calculation.value);
})

/**
 * Solves a user's calculation. At this time (27.11.2026) this function can solve only the four arithemtic operations
 * + - * /
 * @param {string} calculation
 * @return a solved calculation
 */
function solveCalculation(calculation) {
    let result = 0;
    // If calculation contains sum_char = + then sum the numbers
    if (calculation.includes(sum_char)) {
        const calculation_split = calculation.split(sum_char);
        result = parseInt(calculation_split[0]) + parseInt(calculation_split[1]);
    }
    // If calculation contains sum_char = + then sum the numbers
    else if (calculation.includes(difference_char)) {
        const calculation_split = calculation.split(difference_char);
        result = parseInt(calculation_split[0]) - parseInt(calculation_split[1]);
    }
    // If calculation contains sum_char = + then sum the numbers
    else if (calculation.includes(multiplication_char)) {
        const calculation_split = calculation.split(multiplication_char);
        result = parseInt(calculation_split[0]) * parseInt(calculation_split[1]);
    }
    // If calculation contains sum_char = + then sum the numbers
    else if (calculation.includes(multiplication_char)) {
        const calculation_split = calculation.split(multiplication_char);
        result = parseInt(calculation_split[0]) / parseInt(calculation_split[1]);
    }
    else {
        result = "ERROR CANNOT SOLVE. TRY AGAIN"
    }
    console.log(result);
    printResult(result);
}
function printResult(result) { result_element.innerHTML = 'Result: ' + result;}