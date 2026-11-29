const submit_button = document.getElementById('submit_button');
const number_input_element = document.getElementById('number_input');
const output_element = document.getElementById('output');

submit_button.addEventListener("click", async(event) => {
    event.preventDefault();
})

submit_button.addEventListener("click", async function() {
    const number = number_input_element.value;
    try {
        const response = await fetch(`http://127.0.0.1:3000/prime_number/${number}`);
        if (!response.ok) { throw new Error("Could not connect to the server"); }
        const data = await response.json();
        output_element.textContent = JSON.stringify(data);
    }
    catch (error) {
        output_element.textContent = error.message;
    }
})
