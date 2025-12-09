let currentFontSize = 16; 

function changeBackground() {
const p = document.getElementById("textBlock");
const colors = ["yellow", "lightblue", "lightgreen", "pink", "orange"];
 const randomColor = colors[Math.floor(Math.random() * colors.length)];
    p.style.backgroundColor = randomColor;
}
function increaseFont() {
const p = document.getElementById("textBlock");
currentFontSize += 2; 
    p.style.fontSize = currentFontSize + "px";
}
function centerText() {
 const p = document.getElementById("textBlock");
    p.style.textAlign = "center";
}
function resetStyle() {
 const p = document.getElementById("textBlock");
 p.style.backgroundColor = "";
    p.style.fontSize = "16px";
 p.style.textAlign = "left";
  currentFontSize = 16;
}
