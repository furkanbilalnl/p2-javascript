let div = document.getElementById("div");
let text = document.getElementById("text");


const divReset = div.style.cssText;
const textReset = text.style.cssText;

div.addEventListener("mouseover", hover);
div.addEventListener("mouseout", hoverout);

function hover() {
    div.style.backgroundColor = "red";
    text.style.display = "flex";
    div.style.height = "400px";
    div.style.width = "400px";
}

function hoverout() {
    div.style.cssText = divReset;
    text.style.cssText = textReset;
}
