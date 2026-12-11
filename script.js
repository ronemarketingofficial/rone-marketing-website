// IMPORTANT: Set this to your official business email before publishing.
const BUSINESS_EMAIL = "YOUR-EMAIL@example.com";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});


document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const name = data.get("name");
  const phone = data.get("phone");
  const interest = data.get("interest");
  const message = data.get("message") || "Not provided";

  const whatsappMessage =
    `New Website Enquiry - R - ONE MARKETING\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Product: ${interest}\n` +
    `Message: ${message}`;

  const whatsappURL =
    `https://wa.me/918328816277?text=${encodeURIComponent(whatsappMessage)}`;

  document.getElementById("form-status").textContent =
    "Opening WhatsApp with your enquiry details...";

  window.open(whatsappURL, "_blank");
});

  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry: ${data.get("interest")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEnquiry: ${data.get("interest")}\nMessage: ${data.get("message") || "Not provided"}`
  );
  const status = document.getElementById("form-status");
  if (BUSINESS_EMAIL === "YOUR-EMAIL@example.com") {
    status.textContent = "Setup needed: add your official email address in script.js before using this enquiry form.";
    return;
  }
  status.textContent = "Opening your email app with the enquiry details…";
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
