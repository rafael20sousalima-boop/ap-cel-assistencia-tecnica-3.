// ============================================================
// AP CEL - CONFIGURAÇÃO
// Troque o número abaixo pelo WhatsApp real da assistência.
// Formato: 55 + DDD + número, somente números.
// Exemplo: 5585999999999
// ============================================================
const WHATSAPP_NUMBER = "5585994066393";

const form = document.getElementById("whatsappForm");
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const ano = document.getElementById("ano");

// Ano automático
if (ano) ano.textContent = new Date().getFullYear();

// Menu mobile
if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Animações ao rolar a página
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((element) => observer.observe(element));

// Formulário -> WhatsApp
if (form)
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (WHATSAPP_NUMBER === "5585999999999") {
      alert(
        "Antes de publicar o site, troque o número do WhatsApp no arquivo js/script.js.",
      );
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const marca = document.getElementById("marca").value;
    const modelo = document.getElementById("modelo").value.trim();
    const defeito = document.getElementById("defeito").value.trim();

    // NOVOS CAMPOS
    const endereco = document.getElementById("endereco").value.trim();
    const tipoConserto = document.getElementById("tipoConserto").value;

    // Mensagem personalizada
    const mensagem = `👋 Olá, APCELL

📋 SOLICITAÇÃO DE ORÇAMENTO

👤 Nome: ${nome}
📱 WhatsApp: ${telefone}

📍 ENDEREÇO DO CLIENTE
${endereco || "Não informado"}

🏷️ MARCA DO APARELHO
${marca}

📲 MODELO
${modelo}

🔧 TIPO DE CONSERTO
${tipoConserto}

⚠️ DEFEITO APRESENTADO
${defeito}

📩 Aguardo o retorno. Obrigado!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
  });


const popup = document.getElementById("popup");

// Aparece após 3 segundos
window.addEventListener("load", () => {

    const fechadoAte = localStorage.getItem("popupFechado");

    if (!fechadoAte || Date.now() > Number(fechadoAte)) {

        setTimeout(() => {
            popup.style.display = "flex";
        }, 3000);

    }

});

// Fechar o pop-up
function fecharPopup() {

    popup.style.display = "none";

    // Não mostrar novamente por 3 dias
    const tresDias = 3 * 24 * 60 * 60 * 1000;

    localStorage.setItem(
        "popupFechado",
        Date.now() + tresDias
    );

}

