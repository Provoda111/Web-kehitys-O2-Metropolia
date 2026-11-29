targetElement = document.getElementById("target");


for (let _ = 0; _ < 3; _++) {
    const newElement = document.createElement("li");
    targetElement.appendChild(newElement);
    newElement.classList.add("my-item");
}