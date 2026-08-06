// Mobile navigation menu
function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    menu.classList.toggle("active");
}


// Contact popup
function showMessage() {
    document.getElementById("contact-popup").style.display = "block";
}

function closeMessage() {
    document.getElementById("contact-popup").style.display = "none";
}


// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = document.querySelector(".nav-links");

        menu.classList.remove("active");

    });

});

function openProfile(
    name,
    image,
    birthday,
    food,
    hobby,
    about,
    quote
) {

    document.getElementById("profile-popup").style.display = "flex";

    // Always show the front when opening
    document.querySelector(".profile-card").classList.remove("flipped");

    document.getElementById("profile-image").src = image;

    // Name (both sides)
    document.getElementById("profile-name").textContent = name;
    document.getElementById("profile-name-back").textContent = name;

    // Front card
    document.getElementById("profile-birthday").textContent = birthday;
    document.getElementById("profile-food").textContent = food;
    document.getElementById("profile-hobby").textContent = hobby;

    // Back card
    document.getElementById("profile-about").textContent = about;
    document.getElementById("profile-quote").textContent = quote;
}

function flipCard() {
    document.querySelector(".profile-card").classList.toggle("flipped");
}

function closeProfile() {
    document.getElementById("profile-popup").style.display = "none";
}
