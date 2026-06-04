console.log("VM Nexus Digital carregado com sucesso!");

/* =========================
   ANO AUTOMÁTICO NO FOOTER
========================= */

const anoAtual = document.getElementById("anoAtual");

const ano = new Date().getFullYear();

anoAtual.textContent = ano;

/* =========================
   BOTÃO VOLTAR AO TOPO
========================= */

const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnTopo.classList.add("ativo");
  } else {
    btnTopo.classList.remove("ativo");
  }
});

btnTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

/* =========================
   MENU MOBILE
========================= */

const menuBtn = document.getElementById("menuBtn");
const menuNav = document.getElementById("menuNav");

menuBtn.addEventListener("click", () => {
  menuNav.classList.toggle("ativo");
});

const linksMenu = document.querySelectorAll("#menuNav a");

linksMenu.forEach((link) => {
  link.addEventListener("click", () => {
    menuNav.classList.remove("ativo");
  });
});

/* =========================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================= */

const elementosReveal = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("ativo");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

elementosReveal.forEach((elemento) => {
  observer.observe(elemento);
});

/* =========================
   MENU ATIVO CONFORME A SEÇÃO
========================= */

const secoes = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let secaoAtual = "";

  secoes.forEach((secao) => {
    const topoSecao = secao.offsetTop;

    if (window.scrollY >= topoSecao - 160) {
      secaoAtual = secao.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("ativo");

    if (link.getAttribute("href") === `#${secaoAtual}`) {
      link.classList.add("ativo");
    }
  });
});

/* =========================
   TEXTO DINÂMICO DA HERO
========================= */

const textoDinamico = document.getElementById("textoDinamico");

const textos = [
  "Sites modernos",
  "Landing pages",
  "Aplicações Web",
  "Interfaces profissionais",
];

let textoIndex = 0;
let letraIndex = 0;

function digitarTexto() {
  const textoAtual = textos[textoIndex];

  textoDinamico.textContent = textoAtual.substring(0, letraIndex);

  letraIndex++;

  if (letraIndex > textoAtual.length) {
    setTimeout(apagarTexto, 1200);
  } else {
    setTimeout(digitarTexto, 80);
  }
}

function apagarTexto() {
  const textoAtual = textos[textoIndex];

  textoDinamico.textContent = textoAtual.substring(0, letraIndex);

  letraIndex--;

  if (letraIndex < 0) {
    textoIndex++;

    if (textoIndex >= textos.length) {
      textoIndex = 0;
    }

    letraIndex = 0;

    setTimeout(digitarTexto, 300);
  } else {
    setTimeout(apagarTexto, 40);
  }
}

digitarTexto();

/* =========================
   BRILHO SEGUINDO O MOUSE
========================= */

const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

/* =========================
   FORMULÁRIO PARA WHATSAPP
========================= */

const budgetForm = document.getElementById("budgetForm");
const formMessage = document.getElementById("formMessage");

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const tipoProjeto = document.getElementById("tipoProjeto").value;
  const mensagem = document.getElementById("mensagem").value;

  if (nome === "" || tipoProjeto === "" || mensagem === "") {
    formMessage.textContent = "Por favor, preencha todos os campos.";
    formMessage.style.color = "#f87171";
    return;
  }

  const numeroWhatsApp = "5517992647714";

  const texto = `
Olá, meu nome é ${nome}.
Gostaria de solicitar um orçamento com a VM Nexus Digital.

Tipo de projeto: ${tipoProjeto}

Mensagem:
${mensagem}
  `;

  const textoFormatado = encodeURIComponent(texto);

  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoFormatado}`;

  window.open(linkWhatsApp, "_blank");

  formMessage.textContent =
    "Orçamento enviado com sucesso! Redirecionando para o WhatsApp.";
  formMessage.style.color = "#00bfff";

  budgetForm.reset();
});

/* =========================
   ESCONDER MENU AO DESCER
========================= */

const header = document.querySelector('header')

let ultimaPosicaoScroll = 0

window.addEventListener('scroll', () => {
  const posicaoAtual = window.scrollY

  if (posicaoAtual > ultimaPosicaoScroll && posicaoAtual > 120) {
    header.classList.add('hide')
  } else {
    header.classList.remove('hide')
  }

  ultimaPosicaoScroll = posicaoAtual
})
