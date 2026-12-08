const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const quantityOutput = document.querySelector("#quantity");
let quantity = 1;

document.querySelectorAll("[data-quantity]").forEach((button) => {
  button.addEventListener("click", () => {
    quantity = button.dataset.quantity === "increase"
      ? Math.min(quantity + 1, 99)
      : Math.max(quantity - 1, 1);
    quantityOutput.value = String(quantity);
    quantityOutput.textContent = String(quantity);
  });
});

document.querySelector(".add-to-cart")?.addEventListener("click", () => {
  const cartMessage = document.querySelector(".cart-message");
  cartMessage.textContent = `${quantity} ${quantity === 1 ? "serum" : "serums"} added to your demo bag. No purchase will be made.`;
});

const newsletterForm = document.querySelector(".newsletter-form");
newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const message = newsletterForm.querySelector(".newsletter-message");

  if (!emailInput.validity.valid) {
    message.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  message.textContent = "Thank you for stopping by. This demo does not store your email.";
  newsletterForm.reset();
});
