function startWebsite() {
    let intro = document.getElementById("logo-intro");
    let btn = document.getElementById("beginBtn");

    // Step 1: Button disappears first
    btn.classList.add("fade-out");

    // Step 2: After button fade, move logo
    setTimeout(() => {
        intro.classList.add("move");
    }, 500);

    // Step 3: Fade out whole intro
    setTimeout(() => {
        intro.classList.add("hide");
    }, 1800);
}

function scrollToLogin() {
    document.getElementById("login").scrollIntoView({ behavior: 'smooth' });
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if (user.trim() !== "" && pass.trim() !== "") {
        msg.innerText = "Login Successful! Redirecting...";
        msg.style.color = "lightgreen";
        setTimeout(() => {
            document.getElementById("services").scrollIntoView({ behavior: 'smooth' });
        }, 1200);
    } else {
        msg.innerText = "Please enter both Username and Password!";
        msg.style.color = "orange";
    }
}