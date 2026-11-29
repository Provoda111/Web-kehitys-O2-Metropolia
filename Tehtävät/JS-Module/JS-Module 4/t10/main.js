const target_element = document.getElementById("target");
const first_name_input = document.getElementById("first_name_input");
const last_name_input = document.getElementById("last_name_input");
const submit_button = document.getElementById("submit_button");

submit_button.addEventListener("click", async(event) => {
    event.preventDefault();
})

submit_button.addEventListener("click", (event) => {
    printUsersName(first_name_input.value, last_name_input.value);
})

function printUsersName(first_name, last_name) {
    return target_element.innerText = "Nimesi on " + first_name + " " + last_name;
}