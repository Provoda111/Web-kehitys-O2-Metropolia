const submit_button = document.getElementById('submit_button');
const word_input = document.getElementById('word_input');
const output_element = document.getElementById('output');
const get_all_words_button = document.getElementById('get_all_words_button');
const new_word_input_fi = document.getElementById('new_word_input_fi');
const new_word_input_en = document.getElementById('new_word_input_en');
const new_word_button = document.getElementById('new_word_button');


submit_button.addEventListener("click", async(event) => {
    event.preventDefault();
})

submit_button.addEventListener("click", async function() {
    const word = word_input.value;
    try {
        const response = await fetch(`http://127.0.0.1:3000/translate/${encodeURIComponent(word)}`);
        if (!response.ok) { throw new Error("Could not connect to the server"); }
        const data = await response.json();
        output_element.textContent = JSON.stringify(data);
    }
    catch (error) {
        output_element.textContent = error.message;
    }
})

get_all_words_button.addEventListener("click", async(event) => {
    event.preventDefault();
})
get_all_words_button.addEventListener("click", async function() {
    try {
        const response = await fetch(`http://127.0.0.1:3000/words`);
        if (!response.ok) { throw new Error("Could not connect to the server"); }
        const data = await response.json();
        output_element.textContent = JSON.stringify(data);
    }
    catch (error) {
        output_element.textContent = error.message;
    }
})

new_word_button.addEventListener("click", async(event) => {
    event.preventDefault();
})
new_word_button.addEventListener("click", async function() {
    try {

        const response = await fetch(`http://127.0.0.1:3000/add?en=${new_word_input_en.value}&${new_word_input_en.value}`);
        if (!response.ok) { throw new Error("Could not connect to the server"); }
        const data = await response.json();
        output_element.textContent = JSON.stringify(data);
    }
    catch (error) {
        output_element.textContent = error.message;
    }
})