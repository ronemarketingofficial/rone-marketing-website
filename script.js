// IMPORTANT: Set this to your official business email before publishing.
const BUSINESS_EMAIL = "YOUR-EMAIL@example.com";
const EMAILJS_PUBLIC_KEY = "7QnOUaA_Qe1T2anBl";
emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY
});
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




// WhatsApp Enquiry Button
document.getElementById("whatsapp-submit").addEventListener("click", () => {
  const form = document.getElementById("enquiry-form");

  if (!form.reportValidity()) return;

  const data = new FormData(form);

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
    "Opening WhatsApp...";

  window.open(whatsappURL, "_blank");
});


// Email Enquiry Button
document.getElementById("email-submit").addEventListener("click", async () => {
  const form = document.getElementById("enquiry-form");

  if (!form.reportValidity()) return;

  const data = new FormData(form);

  const templateParams = {
    name: data.get("name"),
    phone: data.get("phone"),
    interest: data.get("interest"),
    message: data.get("message") || "Not provided"
  };

  const status = document.getElementById("form-status");
  const emailButton = document.getElementById("email-submit");

  status.textContent = "Sending your enquiry...";
  emailButton.disabled = true;

  try {
    await emailjs.send(
      "service_a46j53b",
      "template_c9glswn",
      templateParams
    );

    status.textContent = "Enquiry sent successfully! Thank you.";
    form.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    status.textContent = "Email could not be sent. Please try again.";
  } finally {
    emailButton.disabled = false;
  }
});
