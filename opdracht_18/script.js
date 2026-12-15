let uinput = document.getElementById("input")
let power = document.getElementById("power")

uinput.addEventListener("input", password)

function password(){
    let uzun = uinput.value.length;
    console.log(uzun)
    if (uzun < 6){
        power.innerHTML = "WEAK"
        power.style.color = "red"
    }

    else if (uzun == 6){
        power.innerHTML = "MEDIUM"
        power.style.color = "orange"
    }

    else if(uzun > 6){
        power.innerHTML = "STRONG"
        power.style.color = "green"
    }
    else{
        alert("else")
    }
}