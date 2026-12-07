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

// ===== PORTFÓLIO EM VÍDEO =====
// Para adicionar um vídeo, inclua uma linha com o ID do YouTube (o código depois de "v=" no link).
// O título é opcional; se faltar, aparece "Projeto 1", "Projeto 2"...
const VIDEOS = [
  { id: "yB_JBKAVdGE", titulo: "Projeto 1" },
  { id: "epBbQsmaRW0", titulo: "Projeto 2" },
  { id: "LNjvLq3p6R4", titulo: "Projeto 3" },
];

const tela = document.getElementById("tela");
const fila = document.getElementById("fila");
const cinema = document.getElementById("cinema");

// Enquanto os vídeos não permitirem incorporação no YouTube, a tela grande mostra a capa
// e leva para o YouTube. Quando liberarem (YouTube Studio > Permitir incorporação),
// troque para true e os vídeos passam a tocar direto no site.
const INCORPORAR = false;

function tocar(v, autoplay) {
  tela.innerHTML = "";
  fila.querySelectorAll(".item").forEach(i => {
    const ativo = i.dataset.id === v.id;
    i.classList.toggle("ativo", ativo);
    if (ativo) i.setAttribute("aria-current", "true"); else i.removeAttribute("aria-current");
  });

  if (INCORPORAR) {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1${autoplay ? "&autoplay=1" : ""}`;
    f.title = v.titulo;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    tela.appendChild(f);
    return;
  }

  const a = document.createElement("a");
  a.className = "capa";
  a.href = `https://www.youtube.com/watch?v=${v.id}`;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", `Assistir "${v.titulo}" no YouTube`);
  const img = document.createElement("img");
  img.alt = "";
  img.src = `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`;
  // nem todo vídeo tem a capa em alta resolução: cai para a padrão
  img.onerror = () => { img.onerror = null; img.src = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; };
  a.appendChild(img);
  const rot = document.createElement("span");
  rot.className = "capa-rotulo";
  rot.innerHTML = '<i class="capa-play" aria-hidden="true"></i><b>Assistir no YouTube</b>';
  a.appendChild(rot);
  tela.appendChild(a);
}

// Playlist do YouTube (ID depois de "list=" no link). Usada quando VIDEOS está vazio.
const PLAYLIST_ID = ""; // opcional: só use se VIDEOS estiver vazio

if (VIDEOS.length === 0 && PLAYLIST_ID) {
  // o player do próprio YouTube já traz os vídeos da playlist, com próximo/anterior
  cinema.classList.add("so-player");
  tela.innerHTML = "";
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST_ID}&rel=0&modestbranding=1`;
  f.title = "Projetos da Encontro Design";
  f.loading = "lazy";
  f.allow = "accelerometer; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  tela.appendChild(f);
  fila.innerHTML = `<a class="ver-playlist" href="https://www.youtube.com/playlist?list=${PLAYLIST_ID}" target="_blank" rel="noopener">Abrir a playlist no YouTube</a>`;
} else if (VIDEOS.length === 0) {
  fila.innerHTML = '<p class="fila-vazia">Em breve, novos projetos por aqui.</p>';
} else {
  VIDEOS.forEach((v, i) => {
    v.titulo = v.titulo || `Projeto ${i + 1}`;
    const b = document.createElement("button");
    b.className = "item";
    b.dataset.id = v.id;
    b.setAttribute("role", "listitem");
    b.innerHTML =
      `<img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy">` +
      `<span><strong></strong><small>Assistir</small></span>`;
    b.querySelector("strong").textContent = v.titulo;
    b.addEventListener("click", () => {
      tocar(v, true);
      if (INCORPORAR && matchMedia("(max-width:820px)").matches) tela.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    fila.appendChild(b);
  });
  tocar(VIDEOS[0], false); // o primeiro já fica carregado na tela
}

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