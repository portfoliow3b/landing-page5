(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js');
  const volta = document.querySelector('.volta');
  const vistas = [...volta.querySelectorAll('.vista')];
  const nome = volta.querySelector('.nome');
  const passos = volta.querySelector('.passos');
  const texto = document.querySelector('.preencher');
  const palavras = texto.textContent.trim().split(/\s+/).map(p => {
    const s = document.createElement('span'); s.textContent = p; return s;
  });
  texto.replaceChildren(...palavras.flatMap(s => [s, ' ']));
  const percurso = () => volta.offsetHeight - innerHeight;
  const botoes = vistas.map((v, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', v.querySelector('h3').textContent);
    b.onclick = () => scrollTo({ top: volta.offsetTop + percurso() * (i + .5) / vistas.length });
    passos.append(b);
    return b;
  });
  let pendente = false;
  function atualizar() {
    pendente = false;
    const p = Math.min(Math.max(-volta.getBoundingClientRect().top / percurso(), 0), .999);
    const atual = Math.floor(p * vistas.length);
    vistas.forEach((v, i) => {
      v.classList.toggle('ativa', i === atual);
      v.classList.toggle('antes', i < atual);
      botoes[i].setAttribute('aria-current', i === atual);
    });
    nome.textContent = vistas[atual].querySelector('h3').textContent;
    const r = texto.getBoundingClientRect();
    const lido = (innerHeight * .85 - r.top) / (innerHeight * .4 + r.height / 2);
    palavras.forEach((s, i) => s.classList.toggle('on', i / palavras.length < lido));
  }
  const pedir = () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  atualizar();
})();
