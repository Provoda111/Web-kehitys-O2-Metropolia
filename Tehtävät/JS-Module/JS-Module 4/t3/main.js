students = ["John", "Paul", "Jones"];

const targetElement = document.getElementById("target");


for (let i = 0; i < 3; i++) {
    const studentName = students[i];
    targetElement.innerHTML += "<li>" + studentName + "</li>"
}