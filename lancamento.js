(() => {
  if (!document.documentElement.classList.contains('js')) return;
  const secao = document.querySelector('.optica');
  new IntersectionObserver(([e], olho) => {
    if (!e.isIntersecting) return;
    olho.disconnect();
    secao.classList.add('visto');
    secao.querySelectorAll('[data-n]').forEach(el => {
      const fim = +el.dataset.n, casas = +el.dataset.c, t0 = performance.now();
      const passo = t => {
        const p = Math.min(Math.max((t - t0) / 900, 0), 1);
        el.textContent = (fim * (1 - (1 - p) ** 3)).toFixed(casas).replace('.', ',');
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    });
  }, { threshold: .25 }).observe(secao);

  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const botao = document.querySelector('.botao');
  botao.addEventListener('pointermove', e => {
    const r = botao.getBoundingClientRect();
    botao.style.translate = `${(e.clientX - r.left - r.width / 2) * .12}px ${(e.clientY - r.top - r.height / 2) * .2}px`;
  });
  botao.addEventListener('pointerleave', () => botao.style.translate = '');
})();
