var forString = "";
for (var i = 0; i < 6; i++) {
    var randomNumber = Math.floor(Math.random() * 49) + 1;
    console.log("For Loop Number: " + randomNumber);
    forString = forString + randomNumber + " ";
}
document.getElementById("forNumbers").innerHTML =
    "For Loop Lottery Numbers: " + forString;

var whileString = "";
var count = 0;
while (count < 6) {
    var randomNumber2 = Math.floor(Math.random() * 49) + 1;
    console.log("While Loop Number: " + randomNumber2);
    whileString = whileString + randomNumber2 + " ";
    count++;
}

document.getElementById("whileNumbers").innerHTML =
    "While Loop Lottery Numbers: " + whileString;