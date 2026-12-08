/* Reabilitação Total — interações */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = '5561981017093';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const IMG = 'assets/img/';

  /* ---------------- DADOS ---------------- */
  const TRAILS = [
    { short: 'Gestação', img: 'gestante.jpg', tag: 'Pré e pós gestacional',
      title: 'Um corpo que muda a cada semana merece cuidado a cada semana.',
      text: 'Acompanhamos a gestante do primeiro trimestre ao pós-parto, aliviando dores, preparando o assoalho pélvico e devolvendo segurança ao movimento.',
      steps: ['Avaliação postural e do assoalho pélvico', 'Pilates e exercícios adaptados a cada trimestre', 'Recuperação pós-parto e retorno seguro às atividades'],
      chips: ['Fisioterapia pélvica', 'Pilates', 'Hidroterapia', 'RPG'], motivo: 'Gestação ou pós-parto' },
    { short: 'Pós-operatório', img: 'pos-operatorio.jpg', tag: 'Pré e pós-operatório ortopédico e reumatológico',
      title: 'A cirurgia é um capítulo. A reabilitação é o que vem depois.',
      text: 'Do preparo antes do procedimento até a alta, conduzimos cada fase com protocolos que respeitam o tempo de cicatrização e aceleram o retorno à rotina.',
      steps: ['Preparo pré-operatório para chegar mais forte à cirurgia', 'Controle de dor, edema e ganho de amplitude', 'Fortalecimento progressivo no ginásio e na piscina'],
      chips: ['Traumato-ortopedia', 'Hidroterapia', 'Ginásio', 'Reumatologia'], motivo: 'Pré ou pós-operatório' },
    { short: 'Esporte', img: 'esporte.jpg', tag: 'Apoio ao esporte',
      title: 'Voltar a treinar é diferente de voltar a competir.',
      text: 'Lesões esportivas pedem mais do que alívio: pedem desempenho. Nossa mini academia e o trabalho de propriocepção preparam você para o gesto esportivo.',
      steps: ['Testes de força, mobilidade e propriocepção', 'Recondicionamento específico na mini academia', 'Retorno gradual e seguro ao seu esporte'],
      chips: ['Ortopedia', 'Propriocepção', 'Mini academia', 'Pilates'], motivo: 'Retorno ao esporte' },
    { short: 'Coluna', img: 'ombro.jpg', tag: 'Coluna, postura e dor crônica',
      title: 'Dor nas costas não é parte da rotina. É um sinal.',
      text: 'Olhamos o corpo como um todo para tratar a origem da dor — não apenas o ponto onde ela aparece. Postura, respiração e movimento trabalhando juntos.',
      steps: ['Avaliação global da postura e das cadeias musculares', 'RPG e terapia manual para aliviar e realinhar', 'Pilates para manter os resultados no longo prazo'],
      chips: ['RPG', 'Pilates', 'Acupuntura', 'Terapia manual'], motivo: 'Coluna e postura' },
    { short: 'Pélvica', img: 'pilates-studio.jpg', tag: 'Fisioterapia pélvica, urológica e ginecológica',
      title: 'Falar sobre o assoalho pélvico é o primeiro passo para tratá-lo.',
      text: 'Incontinência, dor pélvica e disfunções no pós-parto ou na menopausa têm tratamento. Atendemos com discrição, em sala reservada e no seu tempo.',
      steps: ['Acolhimento e avaliação em sala reservada', 'Exercícios e recursos para continência e dor pélvica', 'Integração com Pilates para fortalecer o core'],
      chips: ['Uroginecologia', 'Saúde pélvica', 'Pilates'], motivo: 'Saúde pélvica' },
    { short: 'Maturidade', img: 'maturidade.jpg', tag: 'Equilíbrio e maturidade ativa',
      title: 'Equilíbrio, força e autonomia para continuar fazendo tudo do seu jeito.',
      text: 'Prevenir quedas e manter a independência é reabilitação também. Combinamos água, ginásio e fisioterapia vestibular para que cada passo seja mais firme.',
      steps: ['Avaliação de equilíbrio e risco de quedas', 'Hidroterapia e ginásio para força e mobilidade', 'Fisioterapia vestibular para tonturas, quando necessário'],
      chips: ['Hidroterapia', 'Vestibular', 'Ginásio', 'Home care'], motivo: 'Equilíbrio e maturidade ativa' }
  ];

  const CATS = { orto: 'Ortopedia & postura', agua: 'Água & movimento', mulher: 'Saúde da mulher', bem: 'Equilíbrio & bem-estar' };
  const SPECS = [
    { short: 'Ortopedia', name: 'Fisioterapia ortopédica e traumato-ortopedia', cat: 'orto', img: 'tornozelo.jpg', mod: 'Fisioterapia',
      desc: 'Avaliação funcional detalhada e um plano progressivo — do alívio da dor ao fortalecimento — para lesões, fraturas e desgastes articulares.',
      for: ['Entorses e fraturas', 'Tendinites', 'Artrose', 'Dor no joelho e no ombro'] },
    { short: 'Hidroterapia', name: 'Hidroterapia em piscina aquecida', cat: 'agua', img: 'piscina.jpg', mod: 'Hidroterapia',
      desc: 'Exercícios na água aquecida e tratada com ozônio, que reduzem o impacto, relaxam a musculatura e antecipam o movimento.',
      for: ['Pós-operatório', 'Dor crônica', 'Fibromialgia', 'Idosos'] },
    { short: 'Pilates', name: 'Pilates clínico', cat: 'agua', img: 'pilates-studio.jpg', mod: 'Pilates',
      desc: 'Conduzido por fisioterapeutas em estúdio com aparelhos: força do centro do corpo, alinhamento e consciência corporal.',
      for: ['Dor lombar', 'Postura', 'Gestantes', 'Condicionamento'] },
    { short: 'RPG', name: 'RPG · Reeducação Postural Global', cat: 'orto', img: 'ombro.jpg', mod: 'RPG',
      desc: 'Trata as cadeias musculares de forma global para corrigir desequilíbrios que geram dor na coluna, no pescoço e nos ombros.',
      for: ['Escoliose', 'Hérnia de disco', 'Dor cervical', 'Tensão muscular'] },
    { short: 'Acupuntura', name: 'Acupuntura', cat: 'bem', img: 'acupuntura.jpg', mod: 'Acupuntura',
      desc: 'Complementa a reabilitação no controle da dor e da tensão, em uma sala própria, silenciosa e acolhedora.',
      for: ['Dor crônica', 'Ansiedade', 'Enxaqueca', 'Insônia'] },
    { short: 'Pélvica', name: 'Fisioterapia pélvica, urológica e ginecológica', cat: 'mulher', img: 'gestante-2.jpg', mod: 'Fisioterapia',
      desc: 'Tratamento discreto e acolhedor das disfunções do assoalho pélvico, em sala reservada e no tempo de cada paciente.',
      for: ['Incontinência urinária', 'Dor pélvica', 'Pós-parto', 'Menopausa'] },
    { short: 'ATM', name: 'Fisioterapia buco-maxilar · ATM', cat: 'bem', img: 'terapia-manual.jpg', mod: 'Fisioterapia',
      desc: 'Para dores e travamentos da articulação temporomandibular, em parceria com o seu dentista.',
      for: ['Bruxismo', 'Estalos na mandíbula', 'Dor facial', 'Cefaleia tensional'] },
    { short: 'Vestibular', name: 'Fisioterapia vestibular', cat: 'bem', img: 'ginasio-idoso.jpg', mod: 'Fisioterapia',
      desc: 'Exercícios que devolvem estabilidade a quem sofre com tonturas, vertigens e desequilíbrio.',
      for: ['Labirintite', 'Vertigem', 'Desequilíbrio', 'Risco de quedas'] },
    { short: 'Pré e pós-op', name: 'Pré e pós-operatório ortopédico e reumatológico', cat: 'orto', img: 'pos-operatorio.jpg', mod: 'Fisioterapia',
      desc: 'Preparamos o corpo antes da cirurgia e conduzimos a recuperação depois dela, em sintonia com o seu médico.',
      for: ['Prótese de joelho e quadril', 'Ligamento cruzado', 'Cirurgia de ombro', 'Coluna'] },
    { short: 'Gestantes', name: 'Fisioterapia para gestantes', cat: 'mulher', img: 'gestante.jpg', mod: 'Pilates',
      desc: 'Do primeiro trimestre ao pós-parto: alívio de dores, preparo para o parto e retorno seguro às atividades.',
      for: ['Dor lombar na gravidez', 'Preparo para o parto', 'Diástase', 'Retorno pós-parto'] },
    { short: 'Integrado', name: 'Nutrição, psicologia e psicopedagogia', cat: 'bem', img: 'avaliacao.jpg', mod: 'Ainda não sei — quero uma indicação',
      desc: 'Uma equipe multidisciplinar que complementa a reabilitação para resultados mais completos e duradouros.',
      for: ['Reeducação alimentar', 'Saúde emocional', 'Aprendizagem', 'Cuidado conjunto'] },
    { short: 'Home care', name: 'Home care · atendimento domiciliar', cat: 'bem', img: 'maturidade.jpg', mod: 'Home care',
      desc: 'Quando sair de casa ainda não é possível, a fisioterapia vai até você — com a mesma metodologia da clínica.',
      for: ['Pacientes acamados', 'Pós-alta hospitalar', 'Mobilidade reduzida', 'Idosos'] }
  ];

  const LIFT = [
    ['R', 'Recepção', 'recepcao.jpg', 'Recepção acolhedora: é aqui que começa o seu acompanhamento.'],
    ['A', 'Avaliação', 'avaliacao.jpg', 'Sala de avaliação: entendemos a sua história antes de definir qualquer exercício.'],
    ['C', 'Consultório', 'sala-clinica.jpg', 'Salas clínicas para atendimento individual, com privacidade e equipamentos.'],
    ['G', 'Ginásio', 'ginasio.jpg', 'Ginásio de reabilitação para força, equilíbrio e mobilidade — com mini academia para o retorno ao esporte.'],
    ['H', 'Piscina', 'piscina-2.jpg', 'Piscina terapêutica aquecida, coberta e tratada com ozônio.'],
    ['P', 'Pilates', 'pilates.jpg', 'Estúdio de Pilates com aparelhos, iluminado por luz natural.'],
    ['RG', 'RPG', 'rpg.jpg', 'Sala de RPG dedicada à reeducação postural global.'],
    ['AC', 'Acupuntura', 'acupuntura-sala.jpg', 'Sala de acupuntura reservada, silenciosa e acolhedora.']
  ];

  const PLANS = {
    'Planos e seguradoras': ['Allianz Saúde', 'Amil', 'Camed Saúde', 'Care Plus', 'Gama Saúde', 'Gravia', 'Life Empresarial', 'Med Sênior', 'Notre Dame', 'Omint Saúde', 'Postal Saúde', 'Prevent Senior', 'Unimed VTRP'],
    'Autogestão e órgãos públicos': ['AFEB Brasal', 'AFFEGO', 'ASETE', 'BACEN', 'CAEME-GO', 'CAESAN', 'CASEC (Codevasf)', 'Casembrapa (Embrapa)', 'CBMDF', 'CNTI', 'CONAB', 'Embratel', 'E-Vida (Eletronorte)', 'FAPES (BNDES)', 'FASCAL', 'FUSEX', 'Infraero', 'Marinha', 'Petrobras Distribuidora', 'Petrobras Petróleo', 'Plan Assiste (MPF)', 'Plan Assiste (MPM)', 'Plan Assiste (MPT)', 'Plan Assiste (MPDFT)', 'PLAS/JMU (STM)', 'PROASA', 'Pró-Saúde (TJDFT)', 'Pró-Social (TRF)', 'Real Grandeza', 'SAMP/AGMP', 'Saúde Caixa', 'SERPRO', 'SIS Senado', 'STF-Med', 'Telos (AMAP)', 'TRE Saúde', 'TRT Saúde (10ª Região)', 'Unafisco (Sindifisco)'],
    'Embaixadas': ['Embaixada da Austrália', 'Embaixada do Quênia', 'Embaixada Real da Dinamarca', "Embaixada da Côte d'Ivoire", 'Embaixada da Nigéria']
  };

  /* ---------------- NAV ---------------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('lock', open);
  });
  $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));
  function closeMenu() { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); document.body.classList.remove('lock'); }

  /* ---------------- SPLIT TEXT ---------------- */
  function splitNode(node, target, counter) {
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { target.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = part;
          i.style.transitionDelay = (counter.n++ * 0.055) + 's';
          w.appendChild(i); target.appendChild(w);
        });
      } else if (n.nodeType === 1) {
        const clone = n.cloneNode(false); target.appendChild(clone); splitNode(n, clone, counter);
      }
    });
  }
  $$('.split').forEach(el => {
    const frag = document.createElement('div'); splitNode(el, frag, { n: 0 });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.innerHTML = ''; [...frag.childNodes].forEach(c => el.appendChild(c));
    $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
  });

  /* ---------------- REVEAL ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('in');
      if (el.classList.contains('count')) countUp(el);
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .split, .count').forEach((el, i) => {
    if (el.classList.contains('reveal') && el.parentElement) {
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      el.style.transitionDelay = (sibs.indexOf(el) * 0.08) + 's';
    }
    io.observe(el);
  });

  function countUp(el) {
    const to = +el.dataset.to, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = to + suf; return; }
    const t0 = performance.now(), dur = 1600;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e) + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------------- HERO: triângulos + topografia ---------------- */
  const triStage = $('#triStage');
  setTimeout(() => triStage.classList.add('in'), 250);
  if (finePointer && !reduce) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.tri', triStage).forEach((t, i) => {
        const d = (i + 1) * 8;
        t.style.translate = `${x * d}px ${y * d}px`;
      });
    });
  }

  const topo = $('#topo');
  let topoPaths = [];
  function buildTopo() {
    const w = topo.clientWidth || innerWidth, h = topo.clientHeight || innerHeight;
    topo.setAttribute('viewBox', `0 0 ${w} ${h}`);
    topo.innerHTML = '';
    topoPaths = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      topo.appendChild(p);
      topoPaths.push({ p, base: h * (0.12 + i / n * 0.95), amp: 20 + (i % 5) * 9, f: 0.0016 + (i % 4) * 0.0005, ph: i * 0.7, w });
    }
    drawTopo(0);
  }
  function drawTopo(t) {
    topoPaths.forEach(o => {
      let d = '';
      for (let x = -20; x <= o.w + 20; x += 24) {
        const y = o.base + Math.sin(x * o.f + o.ph + t * 0.00018) * o.amp + Math.sin(x * o.f * 2.3 - t * 0.00011 + o.ph) * o.amp * 0.35;
        d += (x === -20 ? 'M' : 'L') + x + ' ' + y.toFixed(1) + ' ';
      }
      o.p.setAttribute('d', d);
    });
  }
  buildTopo();
  let heroVisible = true;
  new IntersectionObserver(([e]) => heroVisible = e.isIntersecting).observe($('.hero'));
  if (!reduce) (function loop(t) { if (heroVisible) drawTopo(t); requestAnimationFrame(loop); })(0);
  addEventListener('resize', debounce(buildTopo, 200));

  /* ---------------- TRILHAS ---------------- */
  const picker = $('#trailPicker'), tImg = $('#trailImg'), timer = $('#trailTimer');
  let trailIdx = 0, auto = true, tStart = 0, panelVisible = false;
  TRAILS.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'trail-btn'; b.type = 'button'; b.setAttribute('role', 'tab');
    b.innerHTML = `<i></i><small>0${i + 1}</small>${t.short}`;
    b.addEventListener('click', () => { auto = false; timer.style.width = '0'; setTrail(i); });
    picker.appendChild(b);
  });
  function setTrail(i, first) {
    trailIdx = i; const t = TRAILS[i];
    $$('.trail-btn', picker).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    const active = $$('.trail-btn', picker)[i];
    if (!first && innerWidth < 760) picker.scrollTo({ left: active.offsetLeft - picker.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
    const swap = () => {
      tImg.src = IMG + t.img; tImg.alt = t.tag;
      tImg.onload = () => tImg.classList.remove('swap');
      if (tImg.complete) tImg.classList.remove('swap');
    };
    if (first) swap(); else { tImg.classList.add('swap'); setTimeout(swap, 380); }
    $('#trailIndex').textContent = '0' + (i + 1);
    const body = $('.trail-body');
    $('#trailTag').textContent = t.tag;
    $('#trailTitle').textContent = t.title;
    $('#trailText').textContent = t.text;
    $('#trailSteps').innerHTML = t.steps.map(s => `<li>${s}</li>`).join('');
    $('#trailChips').innerHTML = t.chips.map(c => `<span>${c}</span>`).join('');
    $('#trailCta').dataset.motivo = t.motivo;
    [...body.children].forEach((c, k) => { c.classList.remove('fade'); void c.offsetWidth; c.style.animationDelay = (k * 0.06) + 's'; c.classList.add('fade'); });
    tStart = performance.now();
  }
  setTrail(0, true);
  new IntersectionObserver(([e]) => { panelVisible = e.isIntersecting; if (panelVisible) tStart = performance.now(); }, { threshold: .4 }).observe($('#trailPanel'));
  const TRAIL_MS = 8000;
  (function trailLoop(t) {
    if (auto && panelVisible && !reduce) {
      const p = (t - tStart) / TRAIL_MS;
      timer.style.width = Math.min(100, p * 100) + '%';
      if (p >= 1) setTrail((trailIdx + 1) % TRAILS.length);
    }
    requestAnimationFrame(trailLoop);
  })(0);
  $('#trailPanel').addEventListener('mouseenter', () => { if (auto) { auto = false; timer.style.width = '0'; } });

  /* ---------------- ESPECIALIDADES: mosaico de faces ---------------- */
  const fGrid = $('#facetGrid'), fFilters = $('#facetFilters'), fImg = $('#fsImg');
  let fIdx = 0, fCat = 'all';
  const tiles = SPECS.map((sp, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'facet';
    b.setAttribute('aria-label', sp.name);
    b.innerHTML = `<img src="${IMG + sp.img}" alt="" loading="lazy"><span class="f-txt"><span class="f-num">${String(i + 1).padStart(2, '0')}</span><span class="f-name">${sp.short}</span></span>`;
    b.style.transitionDelay = (i * 45) + 'ms';
    b.addEventListener('click', () => {
      setFacet(i);
      if (innerWidth <= 1024) { const r = $('#facetStage').getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .5) scrollBy({ top: r.top - 100, behavior: 'smooth' }); }
    });
    fGrid.appendChild(b); return b;
  });
  function layoutFacets() {
    const per = innerWidth <= 760 ? 3 : 4;
    fGrid.style.setProperty('--cols', per + 1);
    tiles.forEach((t, i) => {
      const r = Math.floor(i / per), c = i % per;
      t.style.gridRow = r + 1; t.style.gridColumn = `${c + 1} / span 2`;
      const up = (r + c) % 2 === 0;
      t.classList.toggle('up', up); t.classList.toggle('down', !up);
    });
  }
  layoutFacets(); addEventListener('resize', debounce(layoutFacets, 150));
  io.observe(fGrid);
  setTimeout(() => tiles.forEach(t => t.style.transitionDelay = ''), 2500);

  [['all', 'Todas'], ...Object.entries(CATS)].forEach(([k, label]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.setAttribute('aria-pressed', k === 'all');
    b.addEventListener('click', () => {
      fCat = k;
      $$('button', fFilters).forEach(x => x.setAttribute('aria-pressed', x === b));
      tiles.forEach((t, i) => t.classList.toggle('dim', k !== 'all' && SPECS[i].cat !== k));
      if (k !== 'all' && SPECS[fIdx].cat !== k) setFacet(SPECS.findIndex(sp => sp.cat === k));
    });
    fFilters.appendChild(b);
  });

  function visibleIdx() { return SPECS.map((sp, i) => i).filter(i => fCat === 'all' || SPECS[i].cat === fCat); }
  function setFacet(i, first) {
    fIdx = i; const sp = SPECS[i];
    tiles.forEach((t, k) => { t.classList.toggle('active', k === i); t.setAttribute('aria-pressed', k === i); });
    const swap = () => { fImg.src = IMG + sp.img; fImg.alt = sp.name; const done = () => fImg.classList.remove('swap'); fImg.onload = done; if (fImg.complete) done(); };
    if (first) swap(); else { fImg.classList.add('swap'); setTimeout(swap, 300); }
    $('#fsNum').textContent = String(i + 1).padStart(2, '0');
    $('#fsCat').textContent = CATS[sp.cat];
    $('#fsTitle').textContent = sp.name;
    $('#fsDesc').textContent = sp.desc;
    $('#fsFor').innerHTML = sp.for.map(f => `<li>${f}</li>`).join('');
    $('#fsCount').textContent = `${String(i + 1).padStart(2, '0')} / ${SPECS.length}`;
    $('#fsCta').dataset.modalidade = sp.mod;
    const body = $('.fs-body');
    [...body.children].forEach(c => { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; });
  }
  function stepFacet(d) { const v = visibleIdx(); const p = v.indexOf(fIdx); setFacet(v[(p + d + v.length) % v.length]); }
  $('#fsPrev').addEventListener('click', () => stepFacet(-1));
  $('#fsNext').addEventListener('click', () => stepFacet(1));
  setFacet(0, true);

  /* ---------------- ÁGUA (ondas em canvas) ---------------- */
  const water = $('#agua'), cv = $('#waterCanvas');
  if (cv.getContext && !reduce) {
    const ctx = cv.getContext('2d');
    const CELL = finePointer ? 5 : 7;
    let gw, gh, a, b, img, running = false;
    function sizeWater() {
      gw = Math.ceil(water.clientWidth / CELL); gh = Math.ceil(water.clientHeight / CELL);
      cv.width = gw; cv.height = gh;
      a = new Float32Array(gw * gh); b = new Float32Array(gw * gh);
      img = ctx.createImageData(gw, gh);
    }
    function drop(x, y, r, s) {
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
        const xx = x + i, yy = y + j;
        if (xx > 0 && yy > 0 && xx < gw - 1 && yy < gh - 1 && i * i + j * j <= r * r) a[yy * gw + xx] += s;
      }
    }
    function step() {
      for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
        const i = y * gw + x;
        b[i] = ((a[i - 1] + a[i + 1] + a[i - gw] + a[i + gw]) / 2 - b[i]) * 0.965;
      }
      const t = a; a = b; b = t;
      const d = img.data;
      for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
        const i = y * gw + x, k = i * 4;
        const s = (a[i - 1] - a[i + 1]) + (a[i - gw] - a[i + gw]);
        if (s > 0) { d[k] = 235; d[k + 1] = 255; d[k + 2] = 245; d[k + 3] = Math.min(230, s * 2.2); }
        else { d[k] = 0; d[k + 1] = 20; d[k + 2] = 30; d[k + 3] = Math.min(200, -s * 2.2); }
      }
      ctx.putImageData(img, 0, 0);
    }
    let last = 0;
    function loop(t) {
      if (!running) return;
      if (t - last > 900) { drop(2 + Math.random() * (gw - 4) | 0, 2 + Math.random() * (gh - 4) | 0, 2, 220); last = t; }
      step(); requestAnimationFrame(loop);
    }
    sizeWater();
    addEventListener('resize', debounce(sizeWater, 200));
    const toGrid = (cx, cy) => { const r = cv.getBoundingClientRect(); return [((cx - r.left) / CELL) | 0, ((cy - r.top) / CELL) | 0]; };
    water.addEventListener('mousemove', e => { const [x, y] = toGrid(e.clientX, e.clientY); drop(x, y, 2, 70); });
    water.addEventListener('pointerdown', e => { const [x, y] = toGrid(e.clientX, e.clientY); drop(x, y, 4, 520); });
    water.addEventListener('touchmove', e => { const t0 = e.touches[0]; const [x, y] = toGrid(t0.clientX, t0.clientY); drop(x, y, 3, 120); }, { passive: true });
    new IntersectionObserver(([e]) => {
      water.classList.toggle('in-view', e.isIntersecting);
      if (e.isIntersecting && !running) { running = true; requestAnimationFrame(loop); }
      else if (!e.isIntersecting) running = false;
    }, { threshold: 0.05 }).observe(water);
  } else {
    water.classList.add('in-view');
  }

  /* ---------------- ELEVADOR ---------------- */
  const lb = $('#liftButtons'), frame = $('.lift-frame'), lImg = $('#liftImg');
  let floor = 0, moving = false;
  LIFT.forEach(([code, name], i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lift-btn' + (i === 0 ? ' active' : '');
    b.innerHTML = `<b>${code}</b><span>${name}</span>`;
    b.setAttribute('aria-label', 'Ir para ' + name);
    b.addEventListener('click', () => goFloor(i));
    lb.appendChild(b);
  });
  LIFT.forEach(f => { const p = new Image(); p.src = IMG + f[2]; }); // pré-carrega
  function goFloor(i) {
    if (moving || i === floor) return;
    moving = true;
    const [code, name, img, cap] = LIFT[i];
    if (innerWidth <= 760) { const fr = frame.getBoundingClientRect(); if (fr.top < 70) scrollBy({ top: fr.top - 90, behavior: 'smooth' }); }
    $$('.lift-btn', lb).forEach((b, k) => b.classList.toggle('active', k === i));
    const arrow = $('#liftArrow');
    arrow.classList.toggle('down', i < floor);
    arrow.classList.remove('blink'); void arrow.offsetWidth; arrow.classList.add('blink');
    $('#liftCaption').classList.add('fade');
    frame.classList.add('closed');
    setTimeout(() => {
      frame.classList.add('moving');
      lImg.src = IMG + img; lImg.alt = name;
      $('#liftCode').textContent = code; $('#liftName').textContent = name;
    }, 720);
    setTimeout(() => {
      frame.classList.remove('closed');
      $('#liftCaption').textContent = cap; $('#liftCaption').classList.remove('fade');
    }, 1250);
    setTimeout(() => { frame.classList.remove('moving'); floor = i; moving = false; }, 2000);
  }

  /* ---------------- PERFIL DE ELEVAÇÃO ---------------- */
  const pLine = $('#profileLine'), profile = $('#profile');
  const pLen = pLine.getTotalLength();
  pLine.style.strokeDasharray = pLen; pLine.style.strokeDashoffset = pLen;
  const wps = $$('.waypoints li');

  /* ---------------- CONVÊNIOS ---------------- */
  const cloud = $('#planCloud'), input = $('#planInput'), result = $('#planResult'), dl = $('#planList');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const allPlans = [];
  Object.entries(PLANS).forEach(([g, list]) => {
    const h = document.createElement('li'); h.className = 'group'; h.textContent = g; cloud.appendChild(h);
    list.forEach(p => {
      const li = document.createElement('li'); li.textContent = p; li.dataset.k = norm(p); cloud.appendChild(li); allPlans.push(li);
      const o = document.createElement('option'); o.value = p; dl.appendChild(o);
    });
  });
  allPlans.forEach((li, i) => li.style.transitionDelay = Math.min(i * 18, 700) + 'ms');
  io.observe(cloud);
  const defaultMsg = result.textContent;
  input.addEventListener('input', () => {
    allPlans.forEach(li => li.style.transitionDelay = '0ms');
    const q = norm(input.value);
    result.classList.remove('ok');
    if (q.length < 2) { allPlans.forEach(li => li.classList.remove('dim', 'hit')); result.textContent = defaultMsg; return; }
    const hits = allPlans.filter(li => li.dataset.k.includes(q));
    allPlans.forEach(li => { const h = hits.includes(li); li.classList.toggle('hit', h); li.classList.toggle('dim', !h); });
    if (hits.length) {
      result.classList.add('ok');
      const names = hits.slice(0, 3).map(h => h.textContent).join(', ');
      result.textContent = `✓ Sim! Atendemos ${names}${hits.length > 3 ? ' e mais ' + (hits.length - 3) : ''}. Confirme a cobertura da sua especialidade no WhatsApp.`;
    } else {
      result.textContent = `Não encontramos “${input.value.trim()}” na lista — mas fale com a gente: a lista muda com frequência e também atendemos particular.`;
    }
  });

  /* ---------------- STATUS ABERTO/FECHADO ---------------- */
  (function status() {
    const el = $('#openStatus'), txt = $('.status-text', el);
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = t => (parts.find(p => p.type === t) || {}).value;
    const wd = get('weekday'), h = (+get('hour')) % 24, m = +get('minute');
    const weekday = !['Sat', 'Sun'].includes(wd);
    const mins = h * 60 + m, open = weekday && mins >= 420 && mins < 1200;
    el.classList.toggle('open', open); el.classList.toggle('closed', !open);
    if (open) {
      const left = 1200 - mins;
      txt.textContent = left <= 60 ? `Aberto agora · fecha em ${left} min` : 'Aberto agora · até as 20h';
    } else {
      txt.textContent = weekday && mins < 420 ? 'Fechado · abrimos hoje às 7h' : (wd === 'Fri' || wd === 'Sat' || wd === 'Sun') ? 'Fechado · abrimos segunda às 7h' : 'Fechado · abrimos amanhã às 7h';
    }
  })();

  /* ---------------- SCROLL: nav, altímetro, perfil, parallax ---------------- */
  const alt = $('.altimeter'), altFill = $('.alt-fill'), altNum = $('.alt-num'), altStage = $('.alt-stage'), altTris = $$('.alt-tri');
  const sections = $$('[data-stage]');
  const summitImg = $('.summit-img'), summit = $('#cume');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    const p = Math.max(0, Math.min(1, y / max));
    nav.classList.toggle('scrolled', y > 40);
    alt.classList.toggle('on', y > vh * .4);
    altFill.style.height = (p * 100) + '%';
    altTris.forEach(t => t.classList.toggle('hit', p >= parseFloat(t.style.getPropertyValue('--p')) - .001));
    let cur = sections[0];
    sections.forEach(s => { if (s.getBoundingClientRect().top < vh * .5) cur = s; });
    altStage.textContent = cur.dataset.stage;
    altNum.textContent = String(Math.round(p * 1500)).padStart(4, '0');

    // perfil
    const r = profile.getBoundingClientRect();
    const pp = Math.max(0, Math.min(1, (vh * .85 - r.top) / (r.height + vh * .35)));
    pLine.style.strokeDashoffset = pLen * (1 - pp);
    const marks = [0.12, 0.38, 0.62, 0.9];
    wps.forEach((w, i) => w.classList.toggle('in', pp >= marks[i] * 0.95 || innerWidth <= 760));

    // parallax cume
    const sr = summit.getBoundingClientRect();
    if (sr.top < vh && sr.bottom > 0 && !reduce) summitImg.style.transform = `translateY(${(sr.top / vh) * -60}px)`;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------------- BOTÕES MAGNÉTICOS ---------------- */
  if (finePointer && !reduce) $$('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
  });

  /* ---------------- MODAL / FORMULÁRIO ---------------- */
  const modal = $('#modal'), form = $('#leadForm'), success = $('#success');
  const steps = $$('.m-step', form), bars = $$('.m-progress i');
  const prev = $('#prevBtn'), next = $('#nextBtn'), send = $('#sendBtn');
  let cur = 1, lastFocus = null;

  function openForm(motivo, modalidade) {
    lastFocus = document.activeElement;
    closeMenu();
    if (!success.hidden) resetForm();
    if (motivo) { const r = $(`input[name="motivo"][value="${motivo}"]`, form); if (r) r.checked = true; }
    if (modalidade) { const c = $(`input[name="modalidade"][value="${modalidade}"]`, form); if (c) c.checked = true; }
    modal.hidden = false; document.body.classList.add('lock');
    setTimeout(() => { const f = $('.m-step.is-active input', form); f && f.focus({ preventScroll: true }); }, 60);
  }
  function closeForm() {
    modal.hidden = true; document.body.classList.remove('lock');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open-form]');
    if (t) { e.preventDefault(); openForm(t.dataset.motivo, t.dataset.modalidade); }
    if (e.target.closest('[data-close]')) closeForm();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeForm(); });

  function show(n) {
    cur = n;
    steps.forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
    bars.forEach((b, i) => { b.classList.toggle('done', i < n - 1); b.classList.toggle('now', i === n - 1); });
    $('#stepNum').textContent = n;
    prev.style.visibility = n > 1 ? 'visible' : 'hidden';
    prev.classList.toggle('show', n > 1);
    next.style.display = n < 4 ? '' : 'none';
    send.style.display = n === 4 ? 'inline-flex' : 'none';
    $$('.m-error', form).forEach(e => e.classList.remove('show'));
    $('.modal-card').scrollTop = 0;
  }
  const val = n => { const r = $(`input[name="${n}"]:checked`, form); return r ? r.value : ''; };
  function valid(n) {
    let ok = true;
    if (n === 1) ok = !!val('motivo');
    if (n === 2) ok = $$('input[name="modalidade"]:checked', form).length > 0;
    if (n === 3) ok = !!val('pagamento') && !!val('periodo');
    if (n === 4) ok = form.nome.value.trim().length >= 2 && form.fone.value.replace(/\D/g, '').length >= 10;
    const err = $(`[data-error="${n}"]`, form);
    err.classList.remove('show'); if (!ok) { void err.offsetWidth; err.classList.add('show'); }
    return ok;
  }
  next.addEventListener('click', () => { if (valid(cur)) show(cur + 1); });
  prev.addEventListener('click', () => { if (cur > 1) show(cur - 1); });

  // avanço automático em escolhas únicas
  $$('input[name="motivo"]', form).forEach(r => r.addEventListener('change', () => setTimeout(() => cur === 1 && show(2), 260)));
  $$('input[name="pagamento"]', form).forEach(r => r.addEventListener('change', () => { $('#planField').hidden = val('pagamento') !== 'Convênio'; }));

  // máscara de telefone
  form.fone.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 10) d = d.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
    else if (d.length > 6) d = d.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    else if (d.length > 2) d = d.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    else if (d.length) d = d.replace(/^(\d{0,2})/, '($1');
    e.target.value = d;
  });

  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < 4) { e.preventDefault(); next.click(); }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!valid(4)) return;
    const mods = $$('input[name="modalidade"]:checked', form).map(c => c.value).join(', ');
    const pag = val('pagamento'), plano = form.plano.value.trim();
    const nome = form.nome.value.trim();
    const msg = [
      'Olá, Reabilitação Total! Vim pelo site e gostaria de agendar uma avaliação.',
      '',
      `*Nome:* ${nome}`,
      `*WhatsApp:* ${form.fone.value}`,
      `*Motivo:* ${val('motivo')}`,
      `*Modalidades de interesse:* ${mods}`,
      `*Atendimento:* ${pag}${pag === 'Convênio' && plano ? ' — ' + plano : ''}`,
      `*Melhor período:* ${val('periodo')}`
    ].join('\n');
    const link = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    window.open(link, '_blank', 'noopener');
    $('#waAgain').href = link;
    $('#okName').textContent = nome.split(' ')[0];
    form.hidden = true; success.hidden = false;
    // reinicia a animação do check
    $$('.check *', success).forEach(el => { el.style.animation = 'none'; void el.getBBox; el.offsetWidth; el.style.animation = ''; });
  });

  function resetForm() {
    form.reset(); $('#planField').hidden = true;
    success.hidden = true; form.hidden = false; show(1);
  }
  $('#restart').addEventListener('click', () => { resetForm(); setTimeout(() => $('input[name="motivo"]', form).focus(), 50); });

  show(1);
  $('#year').textContent = new Date().getFullYear();

  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
})();
