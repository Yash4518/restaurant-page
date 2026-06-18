export default function loadHome() {
  const content = document.getElementById("content");

  const homeContainer = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "Yash's Restaurant";

  const description = document.createElement("p");
  description.textContent =
    "Welcome to the best restaurant in town. Fresh food, great ambience, and excellent service.";

  const hours = document.createElement("p");
  hours.textContent = "Open Daily: 10 AM - 11 PM";



  homeContainer.appendChild(heading);
  homeContainer.appendChild(description);
  homeContainer.appendChild(hours);

  content.appendChild(homeContainer);
}