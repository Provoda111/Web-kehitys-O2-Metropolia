const form = document.getElementById("tvmaze_form");
const input = document.getElementById("query");
const output = document.getElementById("output");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const value_from_input = input.value.trim();
    if (!value_from_input) return;

    const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(value_from_input)}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        output.textContent = JSON.stringify(data);
    } catch (error) {
        output.textContent = `Error: ${error.message}`;
        console.error(error);
    }
});