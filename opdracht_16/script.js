
let text = document.getElementById("text")
const colors = ["red", "green", "blue"];
const words = ["hi","wsp","bye"]
let index = 0;
let index2 = 0;


// reset
const resettext = text.innerHTML;
const resetcolor = "black";



text.addEventListener("click", changecolor);


function changecolor() {
    text.style.color = colors[index];
    index = (index + 1) % colors.length;
    text.innerHTML = words[index2];
    index2= (index2 + 1) % words.length;
}

function reset() {
    text.innerHTML = resettext;
    text.style.color = resetcolor;
    index = 0;
    index2 = 0;
}