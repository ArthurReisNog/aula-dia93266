// Menu toggle para versão mobile
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  mainNav?.classList.toggle("open");
});

// Formulário (apenas demonstração: não envia dados)
const contactForm = document.getElementById("contactForm");
const formSuccess = document.querySelector(".form-success");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name")?.value.trim();

  if (!name) {
    formSuccess.textContent = "Por favor preencha o campo nome.";
    return;
  }

  formSuccess.textContent = `Obrigado, ${name}! Recebemos sua mensagem e entraremos em contato em breve.`;
  contactForm.reset();
});

// Atualiza o ano do rodapé
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}
