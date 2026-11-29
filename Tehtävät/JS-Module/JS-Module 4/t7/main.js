const image_element = document.getElementById("target");
image_element.src = "picA.jpg"

const trigger_element = document.getElementById("trigger");
// Assigning some style to the trigger zone, so it would be easier to understand where to drag mouse for testing
trigger_element.innerText = "Drag your mouse on me";
trigger_element.style.borderWidth = "1px";
trigger_element.style.borderStyle = "solid";


// When user's mouse is in the trigger zone, it changes text and puts the another meme picture
trigger_element.addEventListener("mouseover", () => {
    trigger_element.innerText = "Whoah! You changed meme";
    image_element.src = "picB.jpeg"
})

// When user's mouse is not in the trigger zone, it changes text and puts the original meme picture
trigger_element.addEventListener("mouseout", () => {
    trigger_element.innerText = "Drag your mouse on me";
    image_element.src = "picA.jpg"
})