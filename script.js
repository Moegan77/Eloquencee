// =========================
// MOBILE NAVIGATION
// =========================

function toggleMenu() {
    const menu = document.querySelector(".nav-links");
    menu.classList.toggle("active");
}

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        document.querySelector(".nav-links").classList.remove("active");
    });
});

// =========================
// CONTACT POPUP
// =========================

function showMessage() {
    document.getElementById("contact-popup").style.display = "block";
}

function closeMessage() {
    document.getElementById("contact-popup").style.display = "none";
}

// =========================
// PROFILE POPUP
// =========================

function openProfile(
    name,
    image,
    birthday,
    food,
    hobby,
    about,
    quote,
    musicCover,
    musicTitle,
    spotifyID
) {

    document.getElementById("profile-popup").style.display = "flex";

    // Always open on front
    document.querySelector(".profile-card").classList.remove("flipped");

    // Front
    document.getElementById("profile-image").src = image;
    document.getElementById("profile-name").textContent = name;
    document.getElementById("profile-birthday").textContent = birthday || "-";
    document.getElementById("profile-food").textContent = food || "-";
    document.getElementById("profile-hobby").textContent = hobby || "-";

    // Back
    document.getElementById("profile-name-back").textContent = name;
    document.getElementById("profile-about").textContent = about || "-";
    document.getElementById("profile-quote").textContent = quote || "-";

    setMusic(musicCover, musicTitle, spotifyID);
}

function flipCard() {
    document.querySelector(".profile-card").classList.toggle("flipped");
}

function closeProfile() {

    document.getElementById("profile-popup").style.display = "none";

    // Stop Spotify when popup closes
    document.getElementById("spotify-player").src = "";
}

// =========================
// SPOTIFY PLAYER
// =========================

function setMusic(cover, title, spotifyID) {

    const coverImage = document.getElementById("music-cover");
    const titleText = document.getElementById("music-title");
    const player = document.getElementById("spotify-player");

    // Album cover
    coverImage.src = cover || "";
    coverImage.style.display = cover ? "block" : "none";

    // Song title
    titleText.textContent = title || "Favorite Song";

    // Spotify Player
    if (spotifyID) {

        player.style.display = "block";

        player.src =
            `https://open.spotify.com/embed/track/${spotifyID}?utm_source=generator`;

    } else {

        player.style.display = "none";
        player.src = "";

    }

}
