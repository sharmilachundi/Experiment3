
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
    });
});

// Restaurant Search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchRestaurants() {
    const searchValue = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".restaurant-card");
    let found = 0;

    cards.forEach(function (card) {
        const restaurantName =
            card.querySelector("h3").textContent.toLowerCase();

        const restaurantType =
            card.querySelector("p").textContent.toLowerCase();

        if (
            restaurantName.includes(searchValue) ||
            restaurantType.includes(searchValue)
        ) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = found !== 0;
}

searchBtn.addEventListener("click", searchRestaurants);

// Search when Enter is pressed
searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchRestaurants();
    }
});

// Order buttons
document.querySelectorAll(".order-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const restaurantName =
            button.closest(".restaurant-card").querySelector("h3").textContent;

        alert("You selected " + restaurantName + "!");
    });
});
