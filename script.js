alert("Welcome to Shriya's Portfolio!");
const header = document.querySelector("header");

header.addEventListener("click", function () {
    header.style.background = "#ff6b81";
});
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {
    card.addEventListener("mouseover", function () {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseout", function () {
        card.style.transform = "scale(1)";
    });
});