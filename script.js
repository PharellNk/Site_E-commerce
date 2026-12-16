// Menu mobile : ouvre/ferme la navigation et la referme après un choix.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Ouvrir le menu" : "Fermer le menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    navLinks.classList.remove("is-open");
  });
});

// Le compteur et le message donnent un retour visuel lorsqu'on ajoute un soin.
const bagCount = document.querySelector(".bag-count");
const toast = document.querySelector("#toast");
let itemCount = 0;
let toastTimeout;

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    bagCount.textContent = String(itemCount);
    toast.textContent = `${button.dataset.product} ajouté à votre panier.`;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  });
});

// Démo côté navigateur : pour recevoir réellement les messages, connectez le formulaire à un service.
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const subject = encodeURIComponent(`Message de ${name} — site Maison Aube`);
  const body = encodeURIComponent(
    `Nom : ${name}\nE-mail : ${formData.get("email")}\n\n${formData.get("message")}`
  );
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:bonjour@maisonaube.fr?subject=${subject}&body=${body}`;
  emailLink.textContent = "Ouvrir mon application de messagerie";
  emailLink.className = "text-link";

  formFeedback.replaceChildren(
    document.createTextNode(`Merci ${name} ! Votre message est prêt. `),
    emailLink
  );
  formFeedback.classList.remove("is-error");
});
