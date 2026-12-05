
// Select navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Smooth active navigation
navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});

// Console message
console.log("Welcome to Tola's Portfolio! 🚀");
