let title = document.getElementById("title");
let startbutton = document.getElementById("startbutton")
let pizzacounter = document.getElementById("pizzacount")
let pizzabutton = document.getElementById("pizzabutton")
let counter = document.getElementById("counter")

let pizzacount = 0

function startgame(){
    title.style.display= ("none");
    startbutton.style.display= ("none");
    pizzacounter.style.display= ("block");
    pizzabutton.style.display= ("block");
    counter.innerHTML= (pizzacount);
}

function addpizza(){
let newpizza = (pizzacount + 1);
    pizzacount = newpizza;
    counter.innerHTML= (newpizza);


    pizzabutton.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.25) rotate(10deg)" },
            { transform: "scale(1)" }
        ],
        { duration: 150 }
    );
    /* i did get some help from ai for this animation */

    wingame();
}

function endgame(){
    title.style.display= ("block");
    startbutton.style.display= ("block");
    pizzacounter.style.display= ("none");
    pizzabutton.style.display= ("none");
    pizzacount = 0
}

function wingame(){
    if (pizzacount == 10){
        counter.innerHTML= ("10")
       alert("YOU WON");
        endgame();
        console.log("Game Ended!");
    }else{
        return

    }
}