const targetSection = document.getElementById("target");

const button = document.createElement("button");
button.style.height = "25px";
button.style.width = "89px";
button.style.padding = "2px 10px";
button.style.borderWidth = "1px";
button.style.fontSize = "14px";
button.innerText = "Click me!"
targetSection.appendChild(button);

button.addEventListener("click", (event) => {
    alert("Button Clicked");
})