let input = document.getElementById("input");
let btn = document.getElementById("btn");
let clear = document.getElementById("clear");

let red = document.getElementById("red");
let yellow = document.getElementById("yellow");
let green = document.getElementById("green");


clear.addEventListener("click", () => {

    input.value = "";

    red.style.backgroundColor = "gray";
    yellow.style.backgroundColor = "gray";
    green.style.backgroundColor = "gray";

});


btn.addEventListener("click",() => {
    let value = input.value.toLowerCase().trim();


red.style.backgroundColor = "gray";
yellow.style.backgroundColor = "gray";
green.style.backgroundColor = "gray";

if(value === "red"){
    red.style.backgroundColor = "red";
    
} else if(value === "yellow"){
    yellow.style.backgroundColor = "yellow";
    
} else if(value === "green"){
    green.style.backgroundColor = "green";
    
}
else{
    alert(" Please enter red, yellow, or green.");
}

});