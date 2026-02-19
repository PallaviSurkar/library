const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
        burger.classList.toggle("active");

});

// Close menu when link clicked
// document.querySelectorAll(".nav-links a").forEach(link => {
//     link.addEventListener("click", () => {
//         navLinks.classList.remove("active");
//     });
// });
