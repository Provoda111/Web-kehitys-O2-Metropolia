// Getting required for the code HTML elements
const calculator_element = document.getElementById("calculator");
const first_number = document.getElementById("first_number");
const second_number = document.getElementById("second_number");
const result_element = document.getElementById("result");
const sum_button = document.getElementById("sum_button");
const difference_button = document.getElementById("difference_button");
const multiplication_button = document.getElementById("multiplication_button");
const division_button = document.getElementById("division_button");

// Assigning onClick event for math calculation buttons

sum_button.addEventListener("click", function() {
    const result = parseInt(first_number.value) + parseInt(second_number.value);
    printResult(result);
})
difference_button.addEventListener("click", function() {
    const result = parseInt(first_number.value) - parseInt(second_number.value);
    printResult(result);
})
multiplication_button.addEventListener("click", function() {
    const result = parseInt(first_number.value) * parseInt(second_number.value);
    printResult(result);
})
division_button.addEventListener("click", function() {
    const result = parseInt(first_number.value) / parseInt(second_number.value);
    printResult(result);
})


function printResult(result) { result_element.innerHTML = 'Result: ' + result;}