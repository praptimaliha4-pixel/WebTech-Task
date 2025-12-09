
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
function showGreeting() {
  const greetingEl = document.getElementById("greeting");
 const hour = new Date().getHours();
let greetingText = "";

  if(hour < 12) greetingText = "Good Morning!";
else if(hour < 18) greetingText = "Good Afternoon!";
else greetingText = "Good Evening!";
    greetingEl.textContent = greetingText;
}
showGreeting();
function showSection(sectionId) { 
     const sections = ["about", "projects", "contact"];
    sections.forEach(id => {
document.getElementById(id).style.display = (id === sectionId) ? "block" : "none";
    });
}

function validateForm() {
 let isValid = true;
   const name = document.getElementById("name").value.trim();
 const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();
       document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
document.getElementById("messageError").textContent = "";
 if(name === "") {
  document.getElementById("nameError").textContent = "Name cannot be empty.";
     isValid = false;
    }
     const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(email)) {
          document.getElementById("emailError").textContent = "Invalid email format.";
                isValid = false;
    }
    if(message.length < 10) {
        document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
             isValid = false;
    }

    return isValid; 
}

