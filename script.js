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
const submitButton = contactForm.querySelector('button[type="submit"]');
const emailFallbackButton = document.querySelector(".email-fallback-button");

emailFallbackButton.addEventListener("click", () => {
  if (!contactForm.reportValidity()) return;

  const fields = new FormData(contactForm);
  const subject = "Website enquiry for Markhor Exports";
  const body = [
    `Name: ${fields.get("name")}`,
    `Email: ${fields.get("_replyto")}`,
    `Service: ${fields.get("service")}`,
    "",
    String(fields.get("message")),
  ].join("\n");
  const mailto = `mailto:xlookup999@gmail.com?${new URLSearchParams({ subject, body })}`;

  formStatus.textContent = "Opening your email app. Press Send there to deliver your enquiry.";
  window.location.href = mailto;
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  formStatus.textContent = "Sending your enquiry…";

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
    formStatus.textContent = "The online form couldn’t send your enquiry. Use the email-app option below instead.";
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
