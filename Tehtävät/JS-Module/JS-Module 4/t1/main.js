const targetElement = document.getElementById("target");


for (let _ = 0; _ < 3; _++) {
    targetElement.innerHTML += '<li></li>'
}

targetElement.classList.add("my-list");