(() => {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('rolou', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.rev').forEach(el => io.observe(el));

  // Palavras de Jung (textos das legendas do próprio Saulo)
  const J = [
    { t: 'Sombra', p: ['Todos nós temos sombra: a parte que escondemos, negamos, tentamos enterrar. Ela aparece no medo, na raiva, na dor, mas também na coragem, na força e no impulso de viver.', 'Integrar a sombra é deixar de lutar contra si mesmo.'], q: '“O que você não traz à consciência, retorna como destino.”' },
    { t: 'Complexo', p: ['Às vezes uma situação simples toca em experiências antigas que seguem vivas dentro de nós. Jung chamou essas estruturas de complexos: memórias, emoções e crenças organizadas em torno de uma ferida.', 'Por isso algumas reações parecem desproporcionais. Não é só o que aconteceu agora, é tudo o que foi acionado.'], q: '“O complexo impõe-se à consciência com uma força tirânica.”' },
    { t: 'Persona', p: ['A persona é a máscara que nos ajuda a viver em sociedade. Mas ser aceito tem um preço: às vezes deixamos de ser nós mesmos.', 'A persona é necessária, só não pode ser a nossa verdade.'], q: 'Qual parte de você está escondida atrás da máscara?' },
    { t: 'Sonhos', p: ['Os sonhos falam a língua das imagens. Na análise, eles são levados a sério: mostram o que a consciência ainda não percebeu e apontam caminhos.', 'Sonhos que marcam costumam trazer um recado que vale escutar.'], q: '“Quem olha para fora, sonha; quem olha para dentro, desperta.”' },
    { t: 'Individuação', p: ['É o processo de se tornar quem você é, e não quem precisou representar. Toda transformação exige deixar para trás uma identidade antiga, e isso tem algo de luto.', 'Às vezes não é medo do novo. É medo de deixar morrer quem fomos até aqui.'], q: '“Eu não sou o que me aconteceu. Eu sou o que escolhi me tornar.”' }
  ];
  const painel = document.getElementById('jPainel');
  const abas = document.querySelectorAll('.j-abas button');
  const render = i => { const c = J[i]; painel.innerHTML = `<h3>${c.t}</h3>${c.p.map(x => `<p>${x}</p>`).join('')}<blockquote>${c.q}</blockquote>`; };
  render(0);
  abas.forEach(b => b.addEventListener('click', () => {
    abas.forEach(x => x.setAttribute('aria-selected', x === b));
    painel.classList.add('troca-p');
    setTimeout(() => { render(+b.dataset.i); painel.classList.remove('troca-p'); }, 220);
  }));

  // Portas e atendimentos preenchem o formulário
  const form = document.getElementById('form');
  const marca = (name, val) => { const r = form.querySelector(`input[name="${name}"][value="${val}"]`); if (r) r.checked = true; };
  document.querySelectorAll('.porta, .atv .bt').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.tema;
    if (b.classList.contains('porta')) marca('tema', v); else marca('tipo', v);
    document.getElementById('agendar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => form.nome.focus({ preventScroll: true }), 700);
  }));

  // Envio pelo WhatsApp
  const NUM = '5561996857344';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const erro = form.querySelector('.erro');
    const nome = form.nome.value.trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    const fd = new FormData(form);
    const l = [`Olá, Saulo! Sou *${nome}* e gostaria de agendar a primeira conversa.`, '', `*Procuro:* ${fd.get('tipo')}`];
    if (fd.get('tema')) l.push(`*O que me trouxe:* ${fd.get('tema')}`);
    l.push(`*Melhor período:* ${fd.get('periodo')}`, `*Moro:* ${fd.get('onde')}`);
    const msg = (fd.get('msg') || '').trim();
    if (msg) l.push('', msg);
    l.push('', '(mensagem enviada pelo site)');
    window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
  });
  form.nome.addEventListener('input', () => { if (form.nome.value.trim()) form.querySelector('.erro').hidden = true; });
})();
