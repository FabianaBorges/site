document.getElementById('ano').textContent = new Date().getFullYear();

(function () {
  var itens = [].slice.call(document.querySelectorAll('.reveal'));
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revelar(el) { el.classList.add('in'); }

  if (reduz || !('IntersectionObserver' in window)) {
    itens.forEach(revelar);
    return;
  }

  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e, i) {
      if (!e.isIntersecting) return;
      var el = e.target;
      setTimeout(function () { revelar(el); }, Math.min(i * 65, 260));
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0 });

  itens.forEach(function (el) { io.observe(el); });

  // Rede de segurança: quem já passou pela dobra aparece na hora, sem esperar
  // o observador. Cobre o caso de entrar na página direto por uma âncora
  // (#projetos, #planos), em que a seção inteira ficaria invisível.
  function varrer() {
    for (var i = itens.length - 1; i >= 0; i--) {
      var el = itens[i];
      if (el.classList.contains('in')) { itens.splice(i, 1); continue; }
      if (el.getBoundingClientRect().top < window.innerHeight) {
        revelar(el); io.unobserve(el); itens.splice(i, 1);
      }
    }
  }
  // A varredura precisa rodar também na rolagem: ao entrar por uma âncora, o
  // navegador reposiciona a página depois do 'load' (as imagens lazy mudam a
  // altura), então só o 'load' deixa seções passadas presas em opacidade 0.
  var agendado = false;
  function agendarVarredura() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () {
      agendado = false;
      varrer();
      if (!itens.length) window.removeEventListener('scroll', agendarVarredura);
    });
  }
  window.addEventListener('scroll', agendarVarredura, { passive: true });
  window.addEventListener('load', agendarVarredura);
  window.addEventListener('hashchange', function () { setTimeout(varrer, 60); });
  varrer();
})();

/* ------------------------------------------------------------------
   PROJETOS — para incluir um projeto novo:
   1) salve as imagens em assets/img/ (a capa como capa-<nome>.jpg);
   2) acrescente uma entrada aqui, com [arquivo, descrição] por imagem;
   3) copie um bloco <article> da seção Projetos e troque data-projeto.
   A primeira imagem da lista é a que abre o visualizador.
------------------------------------------------------------------ */
var PROJETOS = {
  teresopolis: { titulo: 'Casa em Teresópolis', imgs: [
    ['ter-fachada', 'Fachada em pedra escura e madeira, com a serra ao fundo'],
    ['ter-sala-coz', 'Sala integrada à cozinha'],
    ['ter-cozinha', 'Cozinha e jantar'],
    ['ter-quarto-master', 'Suíte master com vista para o jardim'],
    ['ter-quarto-master-2', 'Suíte master, painel ripado atrás da cama'],
    ['ter-banho', 'Banho master'],
    ['ter-lavabo', 'Lavabo'],
    ['ter-quarto-filha', 'Quarto da filha'],
    ['ter-quarto-filha-2', 'Quarto da filha, outro ângulo'],
    ['ter-quarto-hospedes', 'Quarto de hóspedes'],
    ['ter-quarto-hospedes-2', 'Quarto de hóspedes, outro ângulo']
  ]},
  cores: { titulo: 'Apartamento em cores', imgs: [
    ['cores-sala-coz-2', 'Sala integrada à cozinha, com armário terracota e espelhos orgânicos'],
    ['cores-sala-coz-1', 'Sala de estar com a cozinha azul ao fundo'],
    ['cores-sala-coz-3', 'Estar e aparador, com a parede de madeira'],
    ['cores-sala', 'Sala de estar']
  ]},
  tati: { titulo: 'Casa com jardim de inverno', imgs: [
    ['tati-sala', 'Sala com pé-direito duplo e escada solta'],
    ['tati-jardim', 'Jardim de inverno'],
    ['tati-cozinha', 'Cozinha e jantar'],
    ['tati-quarto-casal', 'Quarto do casal'],
    ['tati-quarto-filha', 'Quarto da filha'],
    ['tati-bebe-1', 'Quarto de bebê'],
    ['tati-bebe-5', 'Quarto de bebê, outro ângulo']
  ]},
  rio: { titulo: 'Apartamento no Rio de Janeiro', imgs: [
    ['rio-jantar-coz', 'Jantar integrado à cozinha'],
    ['rio-jantar-estar', 'Jantar e estar'],
    ['rio-coz-sala', 'Cozinha aberta para a sala'],
    ['rio-coz', 'Cozinha'],
    ['rio-coz-lav', 'Cozinha e lavanderia'],
    ['rio-quarto-casal', 'Quarto do casal'],
    ['rio-quarto-menina', 'Quarto da menina, com mural pintado'],
    ['rio-quarto-menino', 'Quarto do menino, com mural pintado']
  ]},
  joelan: { titulo: 'Área gourmet', imgs: [
    ['joelan-2', 'Área gourmet com ladrilho, cobogó e mesa longa'],
    ['joelan-1', 'Vista da área gourmet a partir do jardim'],
    ['joelan-3', 'Mesa, cozinha e lavanderia integradas']
  ]},
  decorado: { titulo: 'Alto de Coimbra · Apartamento decorado', imgs: [
    ['dec-sala-coz-2', 'Sala e cozinha integradas, com marcenaria em madeira clara e armários cor de vinho'],
    ['dec-sala-coz-3', 'Sala de estar com a cozinha ao fundo'],
    ['dec-sala', 'Sala de estar com painel em madeira e estante iluminada'],
    ['dec-jantar', 'Jantar com quadros e pendentes, e a sala ao fundo'],
    ['dec-sala-coz', 'Ilha da cozinha com bancada de pedra, aberta para a sala'],
    ['dec-cozinha', 'Cozinha integrada à lavanderia'],
    ['dec-lavabo', 'Lavabo'],
    ['dec-quarto-casal', 'Quarto de casal'],
    ['dec-quarto-casal-2', 'Quarto de casal, com o armário de vidro'],
    ['dec-banho', 'Banho do casal'],
    ['dec-banho-2', 'Banho do casal, com banheira'],
    ['dec-quarto-jovem', 'Quarto jovem'],
    ['dec-quarto-jovem-2', 'Quarto jovem, armário de vidro'],
    ['dec-banho-jovem', 'Banho do quarto jovem'],
    ['dec-planta3d', 'Planta do apartamento de duas suítes, em 3D'],
    ['dec-planta', 'Planta do apartamento de duas suítes, vista de cima']
  ]},
  novayork: { titulo: 'Nova York · Quarto de bebê', imgs: [
    ['ny-bebe-1', 'Quarto de bebê com papel de parede xadrez e boiserie'],
    ['ny-bebe-2', 'Quarto de bebê: estante e trocador'],
    ['ny-bebe-3', 'Quarto de bebê: berço e poltrona'],
    ['ny-bebe-4', 'Quarto de bebê: estudo com lambri'],
    ['ny-bebe-5', 'Quarto de bebê: estudo com lambri, outro ângulo'],
    ['ny-casal-1', 'Quarto do casal com o berço ao lado da cama'],
    ['ny-casal-2', 'Quarto do casal, outro ângulo']
  ]},
  raquel: { titulo: 'Um lar para receber', imgs: [
    ['raquel-v2-sala-coz', 'Sala e cozinha integradas'],
    ['raquel-v2-sala', 'Sala de estar'],
    ['raquel-v2-coz', 'Cozinha com bancada e banquetas']
  ]},
  areascomuns: { titulo: 'Alto de Coimbra · Áreas comuns', imgs: [
    ['ac-hall', 'Hall de entrada'],
    ['ac-festas', 'Salão de festas'],
    ['ac-festas-2', 'Salão de festas, mesas e quadros'],
    ['ac-festas-3', 'Salão de festas, estar e jardim'],
    ['ac-gourmet', 'Área gourmet'],
    ['ac-gourmet-2', 'Área gourmet, bancada e mesa longa'],
    ['ac-cowork', 'Cowork'],
    ['ac-cowork-2', 'Cowork, mesa de reunião'],
    ['ac-cowork-3', 'Cowork, bancada de trabalho'],
    ['ac-jogos', 'Sala de jogos'],
    ['ac-jogos-2', 'Sala de jogos, estar com parede terracota'],
    ['ac-jogos-3', 'Sala de jogos, mesa de carteado'],
    ['ac-jogos-4', 'Sala de jogos, estar e TV'],
    ['ac-academia', 'Academia'],
    ['ac-academia-2', 'Academia, vista geral'],
    ['ac-piscina', 'SPA e piscina'],
    ['ac-spa-ducha', 'SPA, piscina e ducha'],
    ['ac-spa-sauna', 'SPA, sauna'],
    ['ac-brinquedoteca', 'Brinquedoteca']
  ]}
};

(function () {
  var lb = document.getElementById('lb');
  var botoes = [].slice.call(document.querySelectorAll('[data-projeto]'));
  botoes.forEach(function (b) {
    var p = PROJETOS[b.getAttribute('data-projeto')];
    var c = b.querySelector('[data-conta]');
    if (p && c) c.textContent = p.imgs.length + ' imagens';
  });
  if (!lb || typeof lb.showModal !== 'function') return;

  var img = document.getElementById('lb-img'), tit = document.getElementById('lb-titulo'),
      leg = document.getElementById('lb-legenda'), conta = document.getElementById('lb-conta'),
      palco = document.getElementById('lb-palco');
  var proj = null, i = 0, gatilho = null;
  function caminho(n) { return 'assets/img/' + proj.imgs[n][0] + '.jpg'; }

  function mostrar(n) {
    var total = proj.imgs.length;
    i = (n + total) % total;
    img.src = caminho(i);
    img.alt = proj.imgs[i][1];
    leg.textContent = proj.imgs[i][1];
    conta.textContent = (i + 1) + ' / ' + total;
    new Image().src = caminho((i + 1) % total);   // adianta a próxima
  }
  function abrir(id, botao) {
    proj = PROJETOS[id]; if (!proj) return;
    gatilho = botao;
    tit.textContent = proj.titulo;
    mostrar(0);
    document.documentElement.style.overflow = 'hidden';
    lb.showModal();
  }
  botoes.forEach(function (b) {
    b.addEventListener('click', function () { abrir(b.getAttribute('data-projeto'), b); });
  });
  document.getElementById('lb-fechar').addEventListener('click', function () { lb.close(); });
  document.getElementById('lb-ant').addEventListener('click', function () { mostrar(i - 1); });
  document.getElementById('lb-prox').addEventListener('click', function () { mostrar(i + 1); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(i + 1); }
  });
  palco.addEventListener('click', function (e) { if (e.target === palco) lb.close(); });
  lb.addEventListener('close', function () {
    document.documentElement.style.overflow = '';
    img.removeAttribute('src');
    if (gatilho) gatilho.focus();
  });
  var x0 = null;
  palco.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  palco.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 48) mostrar(dx < 0 ? i + 1 : i - 1);
  });
})();

/* Botão "Ver mais projetos" */
(function () {
  var b = document.getElementById('proj-mais-btn'), box = document.getElementById('proj-mais');
  if (!b || !box) return;
  var fechado = b.querySelector('[data-txt-fechado]'), aberto = b.querySelector('[data-txt-aberto]');
  b.addEventListener('click', function () {
    var abrir = box.hidden;
    box.hidden = !abrir;
    b.setAttribute('aria-expanded', String(abrir));
    fechado.hidden = abrir; aberto.hidden = !abrir;
    if (abrir) {
      [].forEach.call(box.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
      var primeiro = box.querySelector('.proj-capa'); if (primeiro) primeiro.focus({ preventScroll: true });
    } else {
      b.scrollIntoView({ block: 'center' });
    }
  });
})();

/* ------------------------------------------------------------------
   Origem do contato no WhatsApp
   Cada página tem um código (body data-pagina: SITE, CONS, AMB, IMOV, ARQ).
   Se o endereço trouxer ?anuncio=A1 (ou utm_content=A1), o código vira
   CONS-A1. Ele vai no fim da mensagem pronta, para a Fabiana saber de
   qual página e de qual anúncio veio cada conversa.
------------------------------------------------------------------ */
(function () {
  var pagina = (document.body.getAttribute('data-pagina') || '').trim();
  if (!pagina) return;
  var anuncio = '';
  try {
    var q = new URLSearchParams(window.location.search);
    anuncio = q.get('anuncio') || q.get('utm_content') || '';
  } catch (e) {}
  anuncio = anuncio.replace(/[^A-Za-z0-9-]/g, '').slice(0, 20).toUpperCase();
  var codigo = pagina + (anuncio ? '-' + anuncio : '');
  [].forEach.call(document.querySelectorAll('a[href*="wa.me/"]'), function (a) {
    try {
      var u = new URL(a.href);
      var txt = u.searchParams.get('text') || 'Olá, Fabiana!';
      u.searchParams.set('text', txt + ' (código ' + codigo + ')');
      a.href = u.toString();
      a.setAttribute('data-codigo', codigo);
    } catch (e) {}
  });
})();

/* Barra fixa das páginas de venda: só aparece depois que o botão do topo sai da tela */
(function () {
  var barra = document.querySelector('.cta-fixa');
  var principal = document.querySelector('.lp-cta .btn');
  if (!barra || !principal) return;
  function atualizar() {
    barra.classList.toggle('visivel', principal.getBoundingClientRect().bottom <= 0);
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();
