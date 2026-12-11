let input;

function choose(){
    input = prompt("Wat ga je drinken?");
    console.log(input);

    let input1 = input.toLowerCase();

    if ( input1 == "cola"){

        alert("Je krijgt een blikje cola 🥤");
    }

    else if (input1 == "water"){
        alert("Goed bezig, lekker gezond 💧")
    }
    
    else if (input1 == "coffie" || input1 == "koffie"){
        alert("Energie incoming ☕")
    }
    
    else
        alert("Dat drankje is helaas op")
    return
}