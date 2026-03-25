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