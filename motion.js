(() => {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('js')) return;
  const $ = s => document.querySelector(s);
  const titulo = $('.fim h2');
  titulo.replaceChildren(...[...titulo.childNodes].filter(n => n.textContent.trim()).map(n => {
    const s = document.createElement('span'); s.textContent = n.textContent.trim(); return s;
  }));
  const olho = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); olho.unobserve(e.target); }
  }), { threshold: .2 });
  document.querySelectorAll('.sobre,.historia,.detalhe figure,.solta,.fim').forEach(el => {
    el.dataset.ver = ''; olho.observe(el);
  });

  const volta = $('.volta'), nome = $('.nome'), hero = $('.hero img'), solta = $('.solta');
  const botoes = [...document.querySelectorAll('.passos button')];
  const links = [...document.querySelectorAll('nav a')];
  const amplo = matchMedia('(min-width:701px)');
  let anterior = nome.textContent, pendente = false;
  function quadro() {
    pendente = false;
    const p = Math.min(Math.max(-volta.getBoundingClientRect().top / (volta.offsetHeight - innerHeight), 0), .999) * botoes.length;
    botoes[Math.floor(p)].style.setProperty('--p', p % 1);
    if (nome.textContent !== anterior) {
      anterior = nome.textContent;
      nome.animate([{ opacity: 0, transform: 'translateY(.25em)' }, { opacity: 1, transform: 'none' }],
        { duration: 400, easing: 'cubic-bezier(.23,1,.32,1)' });
    }
    hero.style.translate = amplo.matches ? `0 ${Math.min(scrollY, innerHeight) * .1}px` : 'none';
    solta.style.translate = amplo.matches ? `0 ${(solta.parentElement.getBoundingClientRect().top - innerHeight * .3) * .08}px` : 'none';
    links.forEach(a => {
      const r = $(a.hash).getBoundingClientRect();
      a.setAttribute('aria-current', r.top <= innerHeight / 2 && r.bottom > innerHeight / 2);
    });
  }
  const pedir = () => { if (!pendente) { pendente = true; requestAnimationFrame(quadro); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  quadro();
})();
