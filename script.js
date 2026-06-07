
function calc(){
var x = Number(document.getElementById("x").value);
var y = Number(document.getElementById("y").value);

var op = document.getElementById("op").value;
switch(op){
    case "+":
        var total = x + y;
        break;
    case "-":
        var total = x - y;
        break;
    case "*":
        var total = x * y;
        break;
    case "/":
        var total = x / y;
        break;
}
document.getElementById("result").innerHTML = "your result is: " + total;
}