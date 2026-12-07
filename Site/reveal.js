(() => {
  const body = document.body;
  const btn = document.getElementById("menuBtn");

  // Menu mobile: trava a rolagem da página e fecha ao tocar fora do menu
  new MutationObserver(() =>
    body.classList.toggle("menu-aberto", btn.getAttribute("aria-expanded") === "true")
  ).observe(btn, { attributes: true, attributeFilter: ["aria-expanded"] });
  document.addEventListener("click", e => {
    if (body.classList.contains("menu-aberto") && !e.target.closest("nav, #menuBtn")) btn.click();
  });

  // Animação de entrada conforme a rolagem (funciona em PC, tablet e celular).
  // Em quem pediu "menos movimento" o CSS troca o deslizar por um fade suave.
  if (!("IntersectionObserver" in window)) return;

  const alvos = document.querySelectorAll(
    ".hero-txt > :not(h1), .sec h2, .sec .intro, .texto > *, .cinema, .servicos article, " +
    ".pessoa, .form > *, .rodape-grid > div, .copy"
  );

  // devolve o elemento ao estilo normal (mantém os hovers)
  const finalizar = el => el.classList.remove("reveal", "visivel");

  const io = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      el.classList.add("visivel");
      // só vale a transição do próprio elemento (as dos filhos também "sobem" até aqui)
      const fim = ev => {
        if (ev.target === el && ev.propertyName === "opacity") {
          el.removeEventListener("transitionend", fim);
          finalizar(el);
        }
      };
      el.addEventListener("transitionend", fim);
      // garantia: se o navegador não avisar o fim da transição, encerra sozinho
      setTimeout(() => finalizar(el), 2500);
    });
  }, {
    // limite baixo: elementos altos (textos longos no celular) também disparam
    threshold: 0.05,
    rootMargin: "0px"
  });

  alvos.forEach(el => {
    const i = [...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d", Math.min(i, 5) * 0.1 + "s"); // efeito em sequência
    el.classList.add("reveal");
    io.observe(el);
  });
})();
