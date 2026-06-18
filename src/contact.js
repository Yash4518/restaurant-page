export default function loadContact() {
  const content = document.getElementById("content");

  const contactContainer = document.createElement("div");

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "📞 +91 9876543210";

  const email = document.createElement("p");
  email.textContent = "📧 yashrestaurant@gmail.com";

  const address = document.createElement("p");
  address.textContent = "📍 Mumbai, Maharashtra";

  contactContainer.appendChild(heading);
  contactContainer.appendChild(phone);
  contactContainer.appendChild(email);
  contactContainer.appendChild(address);

  content.appendChild(contactContainer);
}