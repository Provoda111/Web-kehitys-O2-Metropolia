students = ["John", "Paul", "Jones"];

const targetElement = document.getElementById("target");


for (let i = 0; i < students.length; i++) {
    const studentName = students[i];
    const new_element = document.createElement("option");
    new_element.textContent = studentName;
    new_element.value = String(generateRandomValue());
    targetElement.appendChild(new_element);
}


/*
Loin tämän funktion, koska kun otin students[i].value, niin web-sovellus sai valueksi undefined
 */
function generateRandomValue() {
    let randomNumber = "0";
    for (let i = 0; i < 7; i++) {
        randomNumber += String(Math.floor(Math.random() * (i + 1)));
    }
    return randomNumber;
}