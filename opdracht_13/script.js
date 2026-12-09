let title = document.getElementById("title")
let agebutton = document.getElementById("agebutton")
let agetext = document.getElementById("age-text")

let age;


function checkage(){
    age = prompt("Hoe oud ben jij?");
    if (parseInt(age) >= 18)    {
            title.innerHTML = "Welkom!";
            agebutton.style.display = "none"
            agetext.style.display = "block"
            agetext.innerHTML = "Jij bent " + age +" jaar oud!"

    }
    else{
        alert("Je mag hier nog niet naar binnen!")
    }

    if (age){
        if (parseInt(age)<= 65)
            title.style.color = "green"

        if (parseInt(age) >= 65)
            title.style.color = "red"
    }
}


