// EverAfter Events: mobile navigation and contact form interaction.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

// Toggle the navigation menu on smaller screens.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after choosing a section.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Front-end demo only: validate the form and show a confirmation message.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  const visitorName = document.getElementById("name").value.trim();
  formMessage.textContent = `Thank you, ${visitorName}! Your sample enquiry has been checked successfully.`;
  contactForm.reset();
});
