function checkLogin() {

    let loggedInUser = sessionStorage.getItem("loggedInUser");

    let user = JSON.parse(localStorage.getItem("user"));

    if (!loggedInUser || !user || loggedInUser !== user.username) {

        window.location.replace("login.html");

    } else {

        document.getElementById("homeContainer").hidden = false;

        document.getElementById("welcome").textContent =
            "Welcome, " + user.fullName + "!";

    }
}

checkLogin();

function logout() {

    sessionStorage.removeItem("loggedInUser");

    window.location.replace("login.html");

}

window.addEventListener("pageshow", checkLogin);