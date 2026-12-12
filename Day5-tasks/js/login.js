let form = document.getElementById("loginForm");

form.onsubmit = function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    let user = JSON.parse(localStorage.getItem("user"));

    if (user && user.username === username && user.password === password) {

        sessionStorage.setItem("loggedInUser", user.username);

        message.innerHTML = "<b>Login Successful!</b>";
        message.style.color = "green";

        setTimeout(function() {
            window.location.href = "home.html";
        }, 1000);

    } else {

        message.textContent = "Invalid Username or Password";
        message.style.color = "red";

    }
};