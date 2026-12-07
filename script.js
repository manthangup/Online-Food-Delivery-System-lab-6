const loadBtn = document.getElementById("loadBtn");
const restaurantSection = document.getElementById("restaurantSection");
const statusMessage = document.getElementById("statusMessage");

async function loadRestaurants() {
  statusMessage.textContent = "";
  restaurantSection.innerHTML = "";

  try {
    const response = await fetch("restaurants.json");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const restaurants = await response.json();

    restaurants.forEach(restaurant => {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = restaurant.name;

      const category = document.createElement("p");
      category.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;

      const location = document.createElement("p");
      location.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;

      card.appendChild(title);
      card.appendChild(category);
      card.appendChild(location);
      restaurantSection.appendChild(card);
    });
  } catch (error) {
    statusMessage.textContent = `Failed to load restaurant details: ${error.message}`;
  }
}

loadBtn.addEventListener("click", loadRestaurants);