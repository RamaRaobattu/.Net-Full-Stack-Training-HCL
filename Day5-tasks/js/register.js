let form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value.trim();
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (fullName === "" || username === "" || password.trim() === "") {
        message.textContent = "Please fill all fields";
        message.style.color = "red";
        return;
    }

    let user = {
        fullName: fullName,
        username: username,
        password: password
    };

    // Display details in console
    console.log("Registered User Details:");
    console.log("Full Name:", fullName);
    console.log("Username:", username);
    console.log("Password:", "********");

    // Store details in Local Storage
    localStorage.setItem("user", JSON.stringify(user));

    message.textContent = "Registration Successful!";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);

});