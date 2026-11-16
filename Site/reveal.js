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

  // Animação de entrada conforme a rolagem
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !("IntersectionObserver" in window)) return;

  const alvos = document.querySelectorAll(
    ".hero-txt > :not(h1), .sec h2, .sec .intro, .texto > *, .filtros, .servicos article, " +
    ".proj, .pessoa, .form > *, .rodape-grid > div, .copy"
  );

  const io = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      el.classList.add("visivel");
      // terminou de aparecer: devolve o elemento ao estilo normal (mantém os hovers)
      el.addEventListener("transitionend", ev => {
        if (ev.propertyName === "opacity") el.classList.remove("reveal", "visivel");
      });
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  alvos.forEach(el => {
    const i = [...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d", Math.min(i, 5) * 0.1 + "s"); // efeito em sequência
    el.classList.add("reveal");
    io.observe(el);
  });
})();