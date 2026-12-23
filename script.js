const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const formFallback = document.querySelector(".form-fallback");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  formStatus.textContent = "Sending your enquiry…";
  formFallback.hidden = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    });
    const result = await response.json();

    if (!response.ok || !(result.success === true || result.success === "true")) {
      throw new Error("The form service did not accept the enquiry.");
    }

    contactForm.reset();
    formStatus.textContent = "Thanks—your enquiry was sent.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    formStatus.textContent = "We couldn’t send your enquiry. Please try again or email us directly.";
    formFallback.hidden = false;
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
