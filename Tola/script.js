
// 1. Select HTML elements
const themeBtn = document.getElementById("themeBtn");
const contactBtn = document.getElementById("contactBtn");

// 2. Dark / Light Mode
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }

});

// 3. Contact Button
contactBtn.addEventListener("click", function () {

    alert("Hello! Thank you for visiting my website. 😊");

});

// 4. Welcome Message
console.log("Welcome to Tola's Personal Website!");
