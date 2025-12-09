document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    let isValid = true;

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let phone = document.getElementById("phone").value.trim();

 
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("confirmError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("success").innerText = "";

   
    if (fullname === "") {
        document.getElementById("nameError").innerText = "Full name is required";
        isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Enter a valid email";
        isValid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("confirmError").innerText = "Password doesn't match";
        isValid = false;
    }

    if (isNaN(phone) || phone === "") {
        document.getElementById("phoneError").innerText = "Phone must contain only digits";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("success").innerText = "Registration Successful!";
    }
});
