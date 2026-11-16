// ===== CONFIGURAÇÃO: troque pelo WhatsApp da marca =====
// Formato: 55 + DDD + número, somente dígitos. Ex.: 5511999999999
const WHATSAPP_DA_MARCA = "5511911749127";

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Topo muda ao rolar
const topo = document.getElementById("topo");
const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 40);
aoRolar();
window.addEventListener("scroll", aoRolar, { passive: true });

// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
function alternarMenu(abrir) {
  nav.classList.toggle("aberto", abrir);
  menuBtn.setAttribute("aria-expanded", abrir);
  menuBtn.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}
menuBtn.addEventListener("click", () => alternarMenu(!nav.classList.contains("aberto")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => alternarMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") alternarMenu(false); });

// Filtro do portfólio
const filtros = document.querySelectorAll(".filtro");
const projetos = document.querySelectorAll(".proj");
filtros.forEach(btn => {
  btn.addEventListener("click", () => {
    filtros.forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    const f = btn.dataset.filtro;
    projetos.forEach(p => { p.hidden = !(f === "todos" || p.dataset.cat === f); });
  });
});

// Modal de projeto
const modal = document.getElementById("modal");
const mThumb = document.getElementById("mThumb");
projetos.forEach(p => {
  p.addEventListener("click", () => {
    document.getElementById("mTitulo").textContent = p.dataset.titulo;
    document.getElementById("mDesc").textContent = p.dataset.desc;
    // copia o visual (gradiente ou imagem) da miniatura
    const thumb = p.querySelector(".thumb");
    mThumb.className = "thumb";
    mThumb.innerHTML = thumb.innerHTML;
    thumb.classList.forEach(c => { if (/^t\d$/.test(c)) mThumb.classList.add(c); });
    modal.showModal();
  });
});
document.getElementById("fechar").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

// Formulário: abre o e-mail já preenchido (sem precisar de servidor)
const form = document.getElementById("formContato");
const aviso = document.getElementById("aviso");
form.addEventListener("submit", e => {
  e.preventDefault();
  const nome = form.nome, msg = form.msg;
  [nome, msg].forEach(c => c.classList.toggle("erro", !c.value.trim()));
  if (!nome.value.trim() || !msg.value.trim()) {
    aviso.textContent = "Preencha seu nome e conte um pouco sobre o projeto.";
    return;
  }
  const texto = encodeURIComponent(
    `Olá! Vim pelo site da Encontro Design e gostaria de solicitar um orçamento.\n\n` +
    `*Nome:* ${nome.value.trim()}\n*Serviço:* ${form.servico.value}\n*Sobre o projeto:* ${msg.value.trim()}`
  );
  window.open(`https://wa.me/${WHATSAPP_DA_MARCA}?text=${texto}`, "_blank", "noopener");
  aviso.textContent = "Abrindo o WhatsApp com sua mensagem pronta. É só enviar!";

  form.reset();
});