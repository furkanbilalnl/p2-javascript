let budget = 100;


let result = document.getElementById("result");
let budget_text = document.getElementById("budget")
let product;


function controller(){
    product = prompt("How much does the product costs?")  
    console.log(product)  
    if (budget >= parseInt(product)){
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
    let output = budget - parseInt(product);

    budget_text.innerHTML= (output)
    console.log(output);
    budget = output
}