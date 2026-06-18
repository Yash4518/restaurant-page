export default function loadMenu() {
  const content = document.getElementById("content");

  const menuContainer = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const item1 = document.createElement("p");
  item1.textContent = "🍕 Margherita Pizza - ₹299";

  const item2 = document.createElement("p");
  item2.textContent = "🍔 Veg Burger - ₹199";

  const item3 = document.createElement("p");
  item3.textContent = "🥤 Cold Coffee - ₹149";

  menuContainer.appendChild(heading);
  menuContainer.appendChild(item1);
  menuContainer.appendChild(item2);
  menuContainer.appendChild(item3);

  content.appendChild(menuContainer);
}