let redbull = 0;
let redbullcount = document.getElementById("redbullcount");
let title = document.getElementById("title");
let resettitle = title.innerHTML;


function alarm(){
    if (redbull >= 3){
        title.style.fontSize = "50px"
        title.innerHTML = "Dat zijn er best veel…"
    }

    if (redbull >= 5){
        title.style.fontSize = "80px"
        title.style.color = "red"
        title.innerHTML = "Pauze? Water is ook lekker "
    }

    if (redbull >= 10){
        title.style.fontSize = "100px";
        title.classList.add("blink");
        title.innerHTML = "Bel de dokter, je hart klopt te snel! 💀"
    }

    if (redbull >= 15){
        alert("STOP!!!")
    }
}

function minus(){
    if (redbull > 0) {
        redbull--;
        redbullcount.innerHTML = redbull;
        title.innerHTML = resettitle;
        title.removeAttribute("style");
        title.classList.remove("blink");
    }
}

function add(){
    redbull++;
    console.log(redbull);
    redbullcount.innerHTML = redbull;
    alarm();
}

function reset(){
    redbull = 0
    redbullcount.innerHTML = redbull;
    title.innerHTML = resettitle;
    title.removeAttribute("style");
    title.classList.remove("blink");
    console.log(redbull);
    console.log("reset");
}