let budget = 100;
let product = 60;

let result = document.getElementById("result");
let budget_text = document.getElementById("budget")

    
function controller(){
    if (budget >= product){
    result.style.display=("block");
    result.innerHTML= ("You can buy this product")
    document.getElementById("buy").style.display= ("block")
    }
    else{
    result.style.display=("block");
    result.innerHTML= ("You can't buy this product")
    }
}

budget_text.innerHTML= (budget)

function buy(){
let output = budget - product;

    budget_text.innerHTML= (output)
    console.log(output);
    budget = output
}

 