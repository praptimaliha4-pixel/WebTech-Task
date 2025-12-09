let isDarkMode = false;  
const body = document.body;
const header = document.querySelector("header");
const section = document.querySelector("section");
const footer = document.querySelector("footer");
const toggleBtn = document.getElementById("toggleBtn");

function setLightMode() {
    body.style.background = "white";
       body.style.color = "black";

  header.style.background = "#f2f2f2";
    section.style.background = "#f9f9f9";
 footer.style.background = "#f2f2f2";

    toggleBtn.textContent = "Switch to Dark Mode";
    isDarkMode = false;
}

function setDarkMode() {
  body.style.background = "#121212";
    body.style.color = "white";
      header.style.background = "#ff1515ff";
    section.style.background = "#1fa71aff";
  footer.style.background = "#ff1515ff";
toggleBtn.textContent = "Switch to Light Mode";
    isDarkMode = true;
}

toggleBtn.addEventListener("click", function () {
    if (isDarkMode) {
setLightMode();
    } else {
setDarkMode();
    }
});
