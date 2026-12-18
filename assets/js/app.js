(function () {
  'use strict';

  const professionals = [
    { id: 1, name: 'Cláudia Reis', initials: 'CR', job: 'Eletricista', location: 'Centro', distance: '2,4 km', price: 'A partir de R$ 80', rating: 4.9, reviews: 28, response: 'Responde em cerca de 15 min', color: '#c73547', woman: true, services: ['Instalações', 'Reparos', 'Manutenção'], catalog: [{ name: 'Visita técnica', price: 80 }, { name: 'Troca de tomada', price: 90 }, { name: 'Instalação de chuveiro', price: 160 }, { name: 'Serviço elétrico complexo', price: null }], portfolio: ['Instalação de iluminação', 'Organização de quadro elétrico', 'Troca de tomadas'], bio: 'Eletricista residencial com 8 anos de experiência. Atendimento rápido, seguro e com orçamento transparente.', experience: 'Instalação de tomadas, chuveiros, iluminação, quadros elétricos e manutenção preventiva.', reply: 'Olá! Posso ajudar. Você consegue me contar mais detalhes do serviço elétrico?' },
    { id: 2, name: 'Mariana Souza', initials: 'MS', job: 'Limpeza', location: 'Região Sul', distance: '3,1 km', price: 'A partir de R$ 140', rating: 5.0, reviews: 47, response: 'Costuma responder rapidamente', color: '#ae3f68', woman: true, services: ['Residencial', 'Comercial', 'Pós-obra'], catalog: [{ name: 'Limpeza residencial', price: 160 }, { name: 'Limpeza comercial', price: 220 }, { name: 'Limpeza pós-obra', price: 320 }], portfolio: ['Cozinha organizada', 'Limpeza detalhada', 'Ambiente pós-obra'], bio: 'Limpeza residencial e comercial com materiais próprios, atendimento cuidadoso e pontual.', experience: 'Atendimento de apartamentos, casas, escritórios e limpezas detalhadas após pequenas reformas.', reply: 'Oi! Obrigada pelo contato. Qual é o tamanho do local e para qual dia você precisa?' },
    { id: 3, name: 'Roberto Dias', initials: 'RD', job: 'Encanador', location: 'Região Norte', distance: '4,8 km', price: 'A partir de R$ 85', rating: 4.7, reviews: 19, response: 'Responde em cerca de 30 min', color: '#315f8a', woman: false, services: ['Vazamentos', 'Torneiras', 'Instalações'], catalog: [{ name: 'Visita e diagnóstico', price: 85 }, { name: 'Troca de torneira', price: 110 }, { name: 'Reparo de vazamento', price: null }], portfolio: ['Reparo hidráulico', 'Instalação de torneira', 'Manutenção residencial'], bio: 'Reparos hidráulicos e instalações com diagnóstico e preço combinados antes do início.', experience: 'Manutenção de torneiras, registros, caixas acopladas e identificação de vazamentos.', reply: 'Olá! Posso avaliar. O vazamento é contínuo ou acontece somente quando você abre a torneira?' },
    { id: 4, name: 'Ana Paula', initials: 'AP', job: 'Tecnologia', location: 'Região Oeste', distance: '4,1 km', price: 'A partir de R$ 100', rating: 4.9, reviews: 35, response: 'Costuma responder rapidamente', color: '#7049a9', woman: true, services: ['Computadores', 'Wi-Fi', 'Instalações'], catalog: [{ name: 'Formatação de computador', price: 140 }, { name: 'Configuração de Wi-Fi', price: 120 }, { name: 'Suporte técnico', price: 100 }], portfolio: ['Rede Wi-Fi residencial', 'Manutenção de notebook', 'Configuração de impressora'], bio: 'Suporte para computadores, redes Wi-Fi e equipamentos em residências e pequenos negócios.', experience: 'Configuração de redes, manutenção de computadores, instalação de impressoras e orientação digital.', reply: 'Olá! Me diga qual equipamento está com problema e o que aparece na tela.' },
    { id: 5, name: 'João Pedro', initials: 'JP', job: 'Pintura', location: 'Região Leste', distance: '5,2 km', price: 'Sob orçamento', rating: 4.8, reviews: 31, response: 'Responde no mesmo dia', color: '#c98122', woman: false, services: ['Interna', 'Externa', 'Acabamento'], catalog: [{ name: 'Pintura de cômodo', price: 500 }, { name: 'Preparação de parede', price: null }, { name: 'Pintura externa', price: null }], portfolio: ['Pintura interna', 'Preparação de parede', 'Acabamento residencial'], bio: 'Pintura residencial interna e externa, pequenos reparos e acabamento.', experience: 'Preparação de paredes, correção de imperfeições e pintura de ambientes residenciais.', reply: 'Olá! Para calcular melhor, você sabe quantos cômodos serão pintados?' },
    { id: 6, name: 'Luana Martins', initials: 'LM', job: 'Beleza', location: 'Distritos de Rio Preto', distance: '7,8 km', price: 'A partir de R$ 60', rating: 4.9, reviews: 52, response: 'Responde em cerca de 20 min', color: '#bd3f78', woman: true, services: ['Corte', 'Escova', 'Coloração'], catalog: [{ name: 'Corte feminino', price: 70 }, { name: 'Escova', price: 60 }, { name: 'Coloração', price: null }], portfolio: ['Corte feminino', 'Escova e finalização', 'Coloração personalizada'], bio: 'Cabeleireira com atendimento em domicílio, horário marcado e orçamento combinado antes do serviço.', experience: 'Cortes, escovas, finalização e coloração, com valor ajustado conforme comprimento e técnica.', reply: 'Oi! Tenho alguns horários disponíveis. Qual serviço você deseja e qual é o comprimento do cabelo?' }
  ];

  const professionalDetails = {
    1: { availability: 'Hoje após 14h', completed: 64, verified: ['Identidade', 'Telefone', 'Dados profissionais'] },
    2: { availability: 'Amanhã pela manhã', completed: 92, verified: ['Identidade', 'Telefone', 'Endereço de atendimento'] },
    3: { availability: 'Hoje após 17h', completed: 41, verified: ['Identidade', 'Telefone'] },
    4: { availability: 'Amanhã à tarde', completed: 73, verified: ['Identidade', 'Telefone', 'Dados profissionais'] },
    5: { availability: 'Próxima segunda-feira', completed: 58, verified: ['Identidade', 'Telefone'] },
    6: { availability: 'Amanhã após 10h', completed: 108, verified: ['Identidade', 'Telefone', 'Dados profissionais'] }
  };
  professionals.forEach((professional) => Object.assign(professional, professionalDetails[professional.id]));

  const reviewSamples = {
    1: [{ name: 'Paula M.', service: 'Troca de tomada', text: 'Explicou o problema com clareza e combinou o valor antes de começar.', date: 'Outubro de 2026' }, { name: 'Carlos R.', service: 'Visita técnica', text: 'Chegou no horário e deixou orientações para evitar novo problema.', date: 'Setembro de 2026' }],
    2: [{ name: 'Renata S.', service: 'Limpeza residencial', text: 'Atendimento cuidadoso e resultado exatamente como combinado.', date: 'Outubro de 2026' }, { name: 'Bruno A.', service: 'Limpeza comercial', text: 'Boa comunicação e organização durante todo o serviço.', date: 'Setembro de 2026' }],
    3: [{ name: 'Marcelo T.', service: 'Reparo de vazamento', text: 'Identificou a origem do vazamento e explicou as opções antes do reparo.', date: 'Outubro de 2026' }],
    4: [{ name: 'Lívia C.', service: 'Configuração de Wi-Fi', text: 'Resolveu os pontos sem sinal e explicou como usar a nova rede.', date: 'Outubro de 2026' }],
    5: [{ name: 'Patrícia G.', service: 'Pintura de cômodo', text: 'O acabamento ficou uniforme e o espaço foi entregue organizado.', date: 'Setembro de 2026' }],
    6: [{ name: 'Fernanda L.', service: 'Corte feminino', text: 'Conversou sobre o resultado esperado e respeitou todas as preferências.', date: 'Outubro de 2026' }]
  };

  const categories = [
    ['⚡', 'Eletricista'], ['◉', 'Encanador'], ['✦', 'Limpeza'],
    ['♡', 'Beleza'], ['▣', 'Tecnologia'], ['◒', 'Pintura']
  ];
  const regions = ['Centro', 'Região Norte', 'Região Sul', 'Região Leste', 'Região Oeste', 'Distritos de Rio Preto'];
  const orderStatuses = ['Solicitação enviada', 'Orçamento recebido', 'Orçamento aceito', 'Pagamento protegido', 'Em andamento', 'Aguardando confirmação', 'Concluído'];

  const app = document.getElementById('app');
  const navLinks = document.getElementById('navLinks');
  const menuButton = document.getElementById('menuButton');
  const toast = document.getElementById('toast');
  let toastTimer;
  let typingTimer;

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch (_) {
      return fallback;
    }
  }

  const state = {
    favorites: readStore('quemfaz_favorites', []),
    compare: readStore('quemfaz_compare', []),
    requests: readStore('quemfaz_requests', []),
    account: readStore('quemfaz_account', { name: 'Visitante', email: '', role: 'Cliente', accountType: 'cliente', isRegistered: false }),
    providerDraft: readStore('quemfaz_provider_draft', null),
    conversationSettings: readStore('quemfaz_conversation_settings', {}),
    conversations: readStore('quemfaz_conversations', {
      2: [
        { mine: false, sender: 'Mariana Souza', text: 'Olá! Posso ajudar com sua limpeza. Qual é o tamanho do local?', at: 'Hoje, 09:40' },
        { mine: true, sender: 'Você', text: 'É um apartamento de dois quartos.', at: 'Hoje, 09:43' }
      ]
    })
  };

  function saveState() {
    try {
      localStorage.setItem('quemfaz_favorites', JSON.stringify(state.favorites));
      localStorage.setItem('quemfaz_compare', JSON.stringify(state.compare));
      localStorage.setItem('quemfaz_conversations', JSON.stringify(state.conversations));
      localStorage.setItem('quemfaz_requests', JSON.stringify(state.requests));
      localStorage.setItem('quemfaz_account', JSON.stringify(state.account));
      localStorage.setItem('quemfaz_provider_draft', JSON.stringify(state.providerDraft));
      localStorage.setItem('quemfaz_conversation_settings', JSON.stringify(state.conversationSettings));
    } catch (_) {
      showToast('O navegador não conseguiu salvar todos os arquivos.');
    }
    updateConversationCount();
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }

  function formatCurrency(value) {
    return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function commissionRate(value) {
    const amount = Number(value || 0);
    if (amount <= 100) return .20;
    if (amount <= 300) return .15;
    if (amount <= 800) return .12;
    if (amount <= 2000) return .10;
    return .08;
  }

  function servicePriceLabel(service) {
    return service.price == null ? 'Valor definido após conversa' : formatCurrency(service.price);
  }

  function portfolioTile(label, index) {
    return `<div class="portfolio-tile"><span aria-hidden="true">${['▧','◇','◫'][index % 3]}</span><strong>${escapeHtml(label)}</strong><small>Trabalho realizado</small></div>`;
  }

  function reviewCard(review) {
    return `<article class="review-card"><div><strong>${escapeHtml(review.name)}</strong><span>★★★★★</span></div><p>${escapeHtml(review.text)}</p><small>${escapeHtml(review.service)} · ${escapeHtml(review.date)}</small></article>`;
  }

  function renderComparisonBar() {
    if (!state.compare.length) return '';
    const selected = state.compare.map((id) => professionals.find((professional) => professional.id === id)).filter(Boolean);
    return `<aside class="compare-bar" aria-label="Profissionais selecionados para comparação"><div><strong>${selected.length} de 3 selecionado${selected.length === 1 ? '' : 's'}</strong><span>${selected.map((professional) => professional.name.split(' ')[0]).join(' · ')}</span></div><div class="compare-bar-actions"><button class="btn btn-outline" type="button" id="clearComparison">Limpar</button><a class="btn btn-primary${selected.length < 2 ? ' disabled' : ''}" href="${selected.length < 2 ? '#profissionais' : '#comparar'}" aria-disabled="${selected.length < 2}">Comparar</a></div></aside>`;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function parseRoute() {
    const hash = location.hash.slice(1) || 'inicio';
    const [path, query = ''] = hash.split('?');
    const parts = path.split('/').filter(Boolean);
    return { name: parts[0] || 'inicio', id: Number(parts[1] || 0), params: new URLSearchParams(query) };
  }

  function setActiveNavigation(routeName) {
    document.querySelectorAll('[data-route]').forEach((link) => {
      const active = link.dataset.route === routeName
        || (routeName === 'perfil' && link.dataset.route === 'profissionais')
        || (routeName === 'comparar' && link.dataset.route === 'profissionais')
        || (routeName === 'conversa' && link.dataset.route === 'conversas')
        || (['solicitar', 'pedido', 'entrar', 'criar-conta', 'cadastro-profissional'].includes(routeName) && link.dataset.route === 'conta');
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }

  function updateConversationCount() {
    const count = Object.keys(state.conversations).length;
    document.querySelectorAll('[data-conversation-count]').forEach((element) => { element.textContent = count; });
  }

  function avatar(professional, small = false) {
    return `<div class="avatar${small ? ' small' : ''}" style="background:${professional.color}">${professional.initials}<i class="online" aria-hidden="true"></i></div>`;
  }

  function professionalCard(professional) {
    const saved = state.favorites.includes(professional.id);
    const comparing = state.compare.includes(professional.id);
    const servicePreview = professional.catalog.slice(0, 2).map((service) => service.name).join(' · ');
    return `
      <article class="pro-card">
        <button class="heart${saved ? ' saved' : ''}" data-favorite="${professional.id}" aria-label="${saved ? 'Remover' : 'Adicionar'} ${escapeHtml(professional.name)} dos favoritos">${saved ? '♥' : '♡'}</button>
        <div class="pro-top">${avatar(professional)}<div><h3>${escapeHtml(professional.name)} <span class="verified" title="Dados conferidos" aria-label="Dados conferidos">✓</span></h3><div class="job">${escapeHtml(professional.job)}</div><div class="rating"><span class="star">★</span> ${professional.rating.toFixed(1).replace('.', ',')} <span class="muted">(${professional.reviews} avaliações)</span></div></div></div>
        <div class="badges"><span class="badge">✓ Dados conferidos</span>${professional.woman ? '<span class="badge woman">♀ Profissional mulher</span><span class="badge credit">5% em créditos</span>' : ''}</div>
        <p class="service-preview"><strong>Serviços:</strong> ${escapeHtml(servicePreview)}</p>
        <div class="pro-meta"><span>⌖ ${escapeHtml(professional.location)} · Rio Preto · ${professional.distance}</span><span class="price">${escapeHtml(professional.price)}</span></div>
        <div class="response-time">${escapeHtml(professional.response)}</div>
        <div class="availability-line"><span>Próximo horário</span><strong>${escapeHtml(professional.availability)}</strong></div>
        <label class="compare-check"><input type="checkbox" data-compare="${professional.id}"${comparing ? ' checked' : ''}><span>Comparar profissional</span></label>
        <div class="card-actions"><a class="btn btn-outline" href="#perfil/${professional.id}">Ver perfil</a><a class="btn btn-primary" href="#conversa/${professional.id}">Conversar</a></div>
      </article>`;
  }

  function pageHead(title, description, breadcrumb = '') {
    return `<section class="page-head"><div class="container">${breadcrumb ? `<div class="breadcrumbs">${breadcrumb}</div>` : ''}<h1>${title}</h1><p>${description}</p></div></section>`;
  }

  function renderHome() {
    const regionOptions = regions.map((region) => `<option>${region}</option>`).join('');
    return `
      <section class="hero"><div class="container hero-inner"><div class="hero-content"><span class="eyebrow">Serviços em São José do Rio Preto</span><h1>Encontre quem faz. <span>Converse antes de contratar.</span></h1><p class="hero-copy">Compare profissionais, valores iniciais e disponibilidade. Tire dúvidas e peça um orçamento organizado antes de decidir.</p><form class="search-box" id="homeSearch"><label class="search-field">⌕<input id="homeQuery" list="serviceSuggestions" placeholder="Ex.: eletricista, corte, limpeza" aria-label="Serviço"></label><datalist id="serviceSuggestions">${professionals.map((professional) => `<option value="${escapeHtml(professional.job)}"></option>`).join('')}</datalist><label class="search-field">⌖<select id="homeLocation" aria-label="Região de Rio Preto"><option value="">Todas as regiões</option>${regionOptions}</select></label><button class="btn btn-primary">Encontrar profissional</button></form><div class="quick-links">${categories.slice(0,4).map(([, name]) => `<a href="#profissionais?categoria=${encodeURIComponent(name)}">${name}</a>`).join('')}</div></div><aside class="hero-demo" aria-label="Prévia de uma conversa"><div class="demo-person">${avatar(professionals[0], true)}<div class="demo-person-copy"><strong>Cláudia Reis</strong><small>Eletricista · Centro</small></div><span class="demo-online">Disponível</span></div><div class="demo-messages"><div class="demo-bubble mine">Oi, preciso trocar duas tomadas. Você atende no Centro?</div><div class="demo-bubble">Atendo sim. A troca começa em R$ 90. Posso confirmar o valor depois dos detalhes.</div><a class="demo-action" href="#conversa/1"><span>Continuar esta conversa</span><span>→</span></a></div></aside></div></section>
      <div class="container"><aside class="trust-card"><div class="trust-icon">🛡</div><div><strong>Mais segurança do primeiro contato à conclusão</strong><p>O fluxo organiza conversa, orçamento, privacidade do endereço e a futura proteção do pagamento.</p></div><a class="pill" href="#seguranca">Conhecer as proteções →</a></aside></div>

      <section class="section section-alt"><div class="container"><div class="section-head"><div><span class="eyebrow dark">Encontre mais rápido</span><h2>Qual serviço você procura?</h2><p>Comece pelas categorias mais buscadas ou veja todas as opções.</p></div><a class="btn btn-outline" href="#profissionais">Ver todas</a></div><div class="category-grid">${categories.slice(0,4).map(([icon, name]) => `<a class="category" href="#profissionais?categoria=${encodeURIComponent(name)}"><span>${icon}</span><strong>${name}</strong><small>Ver profissionais</small></a>`).join('')}</div></div></section>

      <section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow dark">Compare com clareza</span><h2>Profissionais em destaque</h2><p>Veja serviço, região, preço inicial e tempo de resposta antes de conversar.</p></div><a class="btn btn-outline" href="#profissionais">Ver todos os perfis</a></div><div class="pro-grid">${professionals.slice(0,3).map(professionalCard).join('')}</div></div></section>

      <section class="section section-alt"><div class="container"><div class="section-head"><div><span class="eyebrow dark">Do pedido à conclusão</span><h2>Contrate em três passos</h2><p>Um caminho simples para decidir com mais informação e menos improviso.</p></div><a class="btn btn-primary" href="#perfil/1">Testar a jornada</a></div><div class="steps"><article class="step"><b>1</b><h3>Encontre e compare</h3><p>Filtre por serviço e região, confira preços e avaliações.</p></article><article class="step"><b>2</b><h3>Converse e combine</h3><p>Tire dúvidas e receba um orçamento com escopo e prazo.</p></article><article class="step"><b>3</b><h3>Acompanhe</h3><p>Consulte cada etapa até a confirmação do serviço.</p></article></div><aside class="provider-callout"><div><span class="eyebrow dark">Você é profissional?</span><h3>Divulgue seu trabalho em Rio Preto</h3><p>Crie um perfil com serviços, preços e portfólio para ser encontrado por novos clientes.</p></div><a class="btn btn-dark" href="#cadastro-profissional">Criar perfil profissional</a></aside></div></section>`;
  }

  function renderProfessionals(route) {
    const rawQuery = route.params.get('q') || '';
    const query = normalizeText(rawQuery);
    const category = route.params.get('categoria') || '';
    const locationValue = route.params.get('local') || '';
    const womenOnly = route.params.get('mulher') === 'sim';
    const order = route.params.get('ordem') || 'relevancia';
    const filtered = professionals.filter((professional) => {
      const searchable = normalizeText(`${professional.name} ${professional.job} ${professional.services.join(' ')} ${professional.catalog.map((service) => service.name).join(' ')}`);
      const compactQuery = query.replace(/\s/g, '');
      const matchesQuery = !query || searchable.includes(query) || searchable.replace(/\s/g, '').includes(compactQuery);
      return matchesQuery
        && (!category || professional.job === category)
        && (!locationValue || professional.location === locationValue)
        && (!womenOnly || professional.woman);
    });
    const ordered = filtered.slice().sort((a, b) => {
      if (order === 'avaliacao') return b.rating - a.rating || b.reviews - a.reviews;
      if (order === 'distancia') return Number(a.distance.replace(',', '.').replace(/[^0-9.]/g, '')) - Number(b.distance.replace(',', '.').replace(/[^0-9.]/g, ''));
      if (order === 'preco') return Math.min(...a.catalog.map((service) => service.price ?? Infinity)) - Math.min(...b.catalog.map((service) => service.price ?? Infinity));
      if (order === 'resposta') return a.id - b.id;
      return 0;
    });
    const activeFilters = [rawQuery && `Busca: ${rawQuery}`, category, locationValue, womenOnly && 'Profissional mulher'].filter(Boolean);
    return `${pageHead('Profissionais em São José do Rio Preto', 'Compare serviços, valores e disponibilidade antes de começar uma conversa.', '<a href="#inicio">Início</a> / Profissionais')}<section class="content"><div class="container"><form class="filter-shell panel${activeFilters.length ? ' open' : ''}" id="filterForm"><div class="filter-top"><div class="field"><label for="filterQuery">O que você precisa?</label><input class="control" id="filterQuery" name="q" value="${escapeHtml(rawQuery)}" placeholder="Serviço ou nome"></div><button class="btn btn-outline filter-toggle" id="filterToggle" type="button" aria-expanded="${activeFilters.length ? 'true' : 'false'}" aria-controls="advancedFilters">Filtros</button></div><div class="filters filters-advanced" id="advancedFilters"><div class="field"><label for="filterCategory">Categoria</label><select class="control" id="filterCategory" name="categoria"><option value="">Todas</option>${categories.map(([, name]) => `<option${category === name ? ' selected' : ''}>${name}</option>`).join('')}</select></div><div class="field"><label for="filterLocation">Região</label><select class="control" id="filterLocation" name="local"><option value="">Todas</option>${regions.map((name) => `<option${locationValue === name ? ' selected' : ''}>${name}</option>`).join('')}</select></div><div class="field"><label for="filterOrder">Ordenar por</label><select class="control" id="filterOrder" name="ordem"><option value="relevancia"${order === 'relevancia' ? ' selected' : ''}>Relevância</option><option value="avaliacao"${order === 'avaliacao' ? ' selected' : ''}>Melhor avaliados</option><option value="distancia"${order === 'distancia' ? ' selected' : ''}>Mais próximos</option><option value="preco"${order === 'preco' ? ' selected' : ''}>Menor preço</option><option value="resposta"${order === 'resposta' ? ' selected' : ''}>Resposta mais rápida</option></select></div><label class="check-filter"><input type="checkbox" name="mulher" value="sim"${womenOnly ? ' checked' : ''}><span>Prefiro profissional mulher</span></label><button class="btn btn-primary">Ver resultados</button></div></form>${activeFilters.length ? `<div class="active-filters" aria-label="Filtros ativos">${activeFilters.map((label) => `<span class="filter-chip">${escapeHtml(label)}</span>`).join('')}<a class="filter-chip" href="#profissionais">× Limpar todos</a></div>` : ''}<div class="section-head results-head"><div><h2>${ordered.length} ${ordered.length === 1 ? 'profissional encontrado' : 'profissionais encontrados'}</h2><p>Atendimento em São José do Rio Preto</p></div></div><div class="pro-grid">${ordered.length ? ordered.map(professionalCard).join('') : '<div class="empty"><h3>Nenhum profissional encontrado</h3><p>Tente remover algum filtro ou buscar outro serviço.</p><a class="btn btn-primary" href="#profissionais">Limpar filtros</a></div>'}</div></div></section>`;
  }

  function renderProfile(professional) {
    if (!professional) return renderNotFound();
    const saved = state.favorites.includes(professional.id);
    const catalog = professional.catalog.map((service) => `<div class="service-row"><div><strong>${escapeHtml(service.name)}</strong><small>${service.price == null ? 'O valor depende dos detalhes informados na conversa.' : 'Preço inicial informado pelo profissional.'}</small></div><span>${servicePriceLabel(service)}</span></div>`).join('');
    const verificationItems = professional.verified.map((item) => `<li>✓ ${escapeHtml(item)}</li>`).join('');
    const reviews = (reviewSamples[professional.id] || []).map(reviewCard).join('');
    return `${pageHead('Perfil profissional', 'Conheça serviços, valores e experiência antes de contratar.', '<a href="#inicio">Início</a> / <a href="#profissionais">Profissionais</a> / Perfil')}<section class="content"><div class="container profile-layout"><div><section class="profile-cover">${avatar(professional)}<div><span class="pill">✓ Dados conferidos</span><h1>${escapeHtml(professional.name)}</h1><p>${escapeHtml(professional.job)} · ${escapeHtml(professional.location)} · São José do Rio Preto</p></div></section><div class="profile-stats"><div><strong>${professional.rating.toFixed(1).replace('.', ',')} ★</strong><span>Avaliação</span></div><div><strong>${professional.reviews}</strong><span>Avaliações</span></div><div><strong>${professional.completed}</strong><span>Serviços concluídos</span></div><div><strong>Disponível</strong><span>${escapeHtml(professional.availability)}</span></div></div><article class="panel profile-copy"><h2>Sobre</h2><p class="muted">${escapeHtml(professional.bio)}</p><div class="availability-card"><span>Próxima disponibilidade</span><strong>${escapeHtml(professional.availability)}</strong><small>Confirme o horário na conversa antes de contratar.</small></div><h3>Experiência profissional</h3><p class="muted">${escapeHtml(professional.experience)}</p><h3>Serviços e preços iniciais</h3><div class="service-list">${catalog}</div><h3>Portfólio</h3><div class="portfolio-grid">${professional.portfolio.map(portfolioTile).join('')}</div><h3>Avaliações recentes</h3><div class="review-list">${reviews}</div><details class="verification-card"><summary>✓ O que foi conferido neste perfil?</summary><ul>${verificationItems}</ul><p>Confira quais dados foram validados para entender o alcance do selo.</p></details><button class="report-button" type="button" data-report-profile="${professional.id}">⚑ Denunciar ou informar um problema</button></article></div><aside class="panel hire-card"><span class="muted">Atendimento em Rio Preto</span><div class="price-big">${escapeHtml(professional.price)}</div><div class="response-time">${escapeHtml(professional.response)}</div><div class="availability-line prominent"><span>Próximo horário</span><strong>${escapeHtml(professional.availability)}</strong></div>${professional.woman ? '<div class="women-benefit"><strong>♀ Profissional mulher</strong><span>Benefício proposto: 5% em créditos após a conclusão, limitado a R$ 15.</span></div>' : ''}<p class="muted" style="margin-top:16px">Converse para esclarecer o serviço ou envie os detalhes para receber um orçamento organizado.</p><a class="btn btn-primary" href="#conversa/${professional.id}">Conversar agora</a><a class="btn btn-outline" href="#solicitar/${professional.id}">Pedir orçamento</a><button class="btn btn-outline" data-favorite="${professional.id}">${saved ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}</button><a class="trust-link" href="#seguranca">Como protegemos seus dados →</a></aside></div><nav class="profile-mobile-actions" aria-label="Ações do perfil"><a class="btn btn-outline" href="#conversa/${professional.id}">Conversar</a><a class="btn btn-primary" href="#solicitar/${professional.id}">Pedir orçamento</a></nav></section>`;
  }

  function conversationMessages(id) {
    return state.conversations[id] || [];
  }

  function conversationIsMuted(id) {
    return Boolean(state.conversationSettings[id]?.muted);
  }

  function deleteConversation(id) {
    delete state.conversations[id];
    delete state.conversationSettings[id];
    saveState();
  }

  function toggleConversationMute(id) {
    const muted = !conversationIsMuted(id);
    state.conversationSettings[id] = { ...state.conversationSettings[id], muted };
    saveState();
    return muted;
  }

  function renderConversations() {
    const entries = Object.entries(state.conversations).map(([id, messages]) => ({ professional: professionals.find((item) => item.id === Number(id)), messages })).filter((item) => item.professional).sort((a, b) => b.messages.length - a.messages.length);
    return `${pageHead('Suas conversas', 'Continue de onde parou e consulte o histórico quando quiser.', '<a href="#inicio">Início</a> / Conversas')}<section class="content"><div class="container"><div class="section-head"><div><h2>Mensagens</h2><p>${entries.length} conversa(s)</p></div><a class="btn btn-primary" href="#profissionais">Nova conversa</a></div><div class="conversation-list">${entries.length ? entries.map(({ professional, messages }) => { const last = messages[messages.length - 1]; const muted = conversationIsMuted(professional.id); return `<article class="conversation-row${muted ? ' is-muted' : ''}">${avatar(professional, true)}<a class="conversation-main" href="#conversa/${professional.id}"><h3>${escapeHtml(professional.name)} ${muted ? '<span class="muted-mark" aria-label="Conversa silenciada">🔕</span>' : ''}</h3><p>${escapeHtml(last?.text || 'Conversa iniciada. Envie uma mensagem.')}</p><time>${escapeHtml(last?.at || 'Agora')}</time></a><div class="conversation-row-actions"><button class="chat-icon-button" type="button" data-conversation-action="mute" data-conversation-id="${professional.id}" aria-label="${muted ? 'Reativar notificações' : 'Silenciar conversa'}" title="${muted ? 'Reativar notificações' : 'Silenciar conversa'}">${muted ? '🔔' : '🔕'}</button><button class="chat-icon-button danger" type="button" data-conversation-action="delete" data-conversation-id="${professional.id}" aria-label="Apagar conversa com ${escapeHtml(professional.name)}" title="Apagar conversa">🗑</button></div></article>`; }).join('') : '<div class="empty"><h3>Nenhuma conversa ainda</h3><p>Escolha um profissional para começar.</p><a class="btn btn-primary" href="#profissionais">Ver profissionais</a></div>'}</div></div></section>`;
  }

  function renderChat(professional) {
    if (!professional) return renderNotFound();
    const messages = conversationMessages(professional.id);
    const muted = conversationIsMuted(professional.id);
    const quickReplies = ['Você atende na minha região?', 'Qual é o valor estimado?', 'Tem horário esta semana?'];
    const emojis = ['😀', '😊', '👍', '🙏', '❤️', '👏', '✅', '📍', '📅', '💰'];
    return `${pageHead(professional.name, `${escapeHtml(professional.job)} · ${escapeHtml(professional.location)}`, '<a href="#conversas">Conversas</a> / Chat')}<section class="content"><div class="container chat-layout"><aside class="panel chat-person">${avatar(professional)}<h2>${escapeHtml(professional.name)}</h2><p class="muted">${escapeHtml(professional.job)} · ${escapeHtml(professional.location)}</p><div class="response-time">${escapeHtml(professional.response)}</div><a class="btn btn-outline" href="#perfil/${professional.id}">Ver perfil completo</a><a class="btn btn-primary" href="#solicitar/${professional.id}">Pedir orçamento</a><a class="btn btn-outline" href="#conversas">Todas as conversas</a></aside><section class="panel chat-card"><div class="chat-mobile-header"><a class="back-button" href="#conversas" aria-label="Voltar às conversas">←</a>${avatar(professional, true)}<div><strong>${escapeHtml(professional.name)}</strong><small>${escapeHtml(professional.job)} · disponível para conversar</small></div></div><div class="chat-toolbar"><div><h2>Conversa com ${escapeHtml(professional.name.split(' ')[0])}</h2><p class="muted">${muted ? 'Notificações silenciadas.' : 'Converse e organize os detalhes antes do orçamento.'}</p></div><div class="chat-toolbar-actions"><a class="pill" href="#solicitar/${professional.id}">Pedir orçamento</a><button class="chat-action-button" type="button" id="muteConversation" aria-pressed="${muted}" aria-label="${muted ? 'Reativar notificações' : 'Silenciar conversa'}">${muted ? '🔔 Reativar' : '🔕 Silenciar'}</button><button class="chat-action-button danger" type="button" id="deleteConversation" aria-label="Apagar conversa">🗑 Apagar</button></div></div><div class="messages" id="messageList" aria-live="polite">${messages.length ? messages.map((message) => `<article class="message${message.mine ? ' mine' : ''}"><strong>${escapeHtml(message.sender)}</strong><p>${escapeHtml(message.text)}</p><time>${escapeHtml(message.at)}${message.mine ? ' · ✓ Enviada' : ''}</time></article>`).join('') : '<div class="empty chat-empty"><h3>Comece a conversa</h3><p>Use uma sugestão ou conte o que precisa, onde e para quando.</p></div>'}</div><div class="typing" id="typing" hidden>${escapeHtml(professional.name)} está digitando...</div><form class="chat-compose" id="chatForm"><div class="quick-replies" aria-label="Sugestões de mensagem">${quickReplies.map((reply) => `<button type="button" data-quick-message="${escapeHtml(reply)}">${escapeHtml(reply)}</button>`).join('')}</div><div class="emoji-tools"><button class="emoji-toggle" type="button" id="emojiToggle" aria-expanded="false" aria-controls="emojiPicker">😊 Adicionar emoji</button><div class="emoji-picker" id="emojiPicker" hidden aria-label="Escolher emoji">${emojis.map((emoji) => `<button type="button" data-emoji="${emoji}" aria-label="Adicionar ${emoji}">${emoji}</button>`).join('')}</div></div><label class="field" for="chatMessage"><span>Sua mensagem</span><textarea class="control" id="chatMessage" maxlength="1000" inputmode="text" enterkeyhint="send" placeholder="Conte o que precisa..." required></textarea></label><div class="compose-actions"><div class="compose-meta"><output id="messageCount">0/1000</output><span>Disponível no histórico da conversa.</span></div><button class="btn btn-primary">Enviar →</button></div></form></section></div></section>`;
  }

  function renderComparison() {
    const selected = state.compare.map((id) => professionals.find((professional) => professional.id === id)).filter(Boolean).slice(0, 3);
    if (selected.length < 2) return `${pageHead('Comparar profissionais', 'Selecione pelo menos dois profissionais para comparar.')}<section class="content"><div class="container"><div class="empty"><h2>Escolha dois ou três profissionais</h2><p>Use a opção “Comparar profissional” nos resultados da busca.</p><a class="btn btn-primary" href="#profissionais">Encontrar profissionais</a></div></div></section>`;
    const comparisonRow = (label, renderValue) => `<div class="comparison-table-row"><strong>${label}</strong>${selected.map((professional) => `<div>${renderValue(professional)}</div>`).join('')}</div>`;
    return `${pageHead('Comparar profissionais', 'Veja os principais critérios lado a lado antes de conversar.', '<a href="#profissionais">Profissionais</a> / Comparação')}<section class="content"><div class="container"><div class="comparison-table" style="--comparison-count:${selected.length}"><div class="comparison-table-row comparison-head"><strong>Profissional</strong>${selected.map((professional) => `<div>${avatar(professional, true)}<h2>${escapeHtml(professional.name)}</h2><span>${escapeHtml(professional.job)}</span></div>`).join('')}</div>${comparisonRow('Avaliação', (professional) => `<strong>★ ${professional.rating.toFixed(1).replace('.', ',')}</strong><small>${professional.reviews} avaliações</small>`)}${comparisonRow('Preço inicial', (professional) => `<strong>${escapeHtml(professional.price)}</strong>`)}${comparisonRow('Próximo horário', (professional) => `<strong>${escapeHtml(professional.availability)}</strong>`)}${comparisonRow('Região e distância', (professional) => `${escapeHtml(professional.location)}<small>${professional.distance}</small>`)}${comparisonRow('Experiência na plataforma', (professional) => `<strong>${professional.completed} serviços</strong>`)}${comparisonRow('Tempo de resposta', (professional) => escapeHtml(professional.response))}${comparisonRow('Serviços principais', (professional) => professional.services.map((service) => `<span class="comparison-service">${escapeHtml(service)}</span>`).join(''))}<div class="comparison-table-row comparison-actions"><strong>Próximo passo</strong>${selected.map((professional) => `<div><a class="btn btn-outline btn-block" href="#perfil/${professional.id}">Ver perfil</a><a class="btn btn-primary btn-block" href="#conversa/${professional.id}">Conversar</a></div>`).join('')}</div></div><div class="comparison-note">Use os critérios acima para escolher o profissional mais adequado ao seu serviço.</div></div></section>`;
  }

  function renderSafety() {
    return `${pageHead('Segurança e confiança', 'Entenda as proteções planejadas para clientes e profissionais.', '<a href="#inicio">Início</a> / Segurança')}<section class="content"><div class="container safety-layout"><div class="safety-grid"><article class="panel safety-card"><span>✓</span><h2>Antes de contratar</h2><p>Confira o que foi verificado, avaliações vinculadas a serviços e valores iniciais. Tire dúvidas antes de aceitar um orçamento.</p></article><article class="panel safety-card"><span>⌖</span><h2>Privacidade do endereço</h2><p>Região e bairro bastam para o orçamento inicial. O endereço completo só deve ser compartilhado depois do aceite e quando for necessário.</p></article><article class="panel safety-card"><span>🛡</span><h2>Pagamento protegido</h2><p>Antes de pagar, confira as condições de cobrança, cancelamento e reembolso combinadas para o serviço.</p></article><article class="panel safety-card"><span>!</span><h2>Ajuda e denúncias</h2><p>Perfis e conversas deverão permitir denúncia, bloqueio e análise de comportamentos abusivos, fraude ou serviços proibidos.</p></article></div><article class="panel safety-faq"><span class="eyebrow dark">Dúvidas frequentes</span><h2>Como a experiência deve funcionar</h2><details><summary>O que significa “Dados conferidos”?</summary><p>O perfil deve informar exatamente quais itens foram verificados, como identidade, telefone ou dados profissionais. O selo nunca deve ser uma promessa genérica.</p></details><details><summary>Quando devo informar meu endereço?</summary><p>Use apenas região, bairro ou uma referência na etapa de orçamento. Informe o endereço completo somente quando o serviço estiver combinado.</p></details><details><summary>Como avaliações devem ser publicadas?</summary><p>Apenas depois de uma solicitação concluída, identificando o tipo de serviço e permitindo resposta do profissional.</p></details><details><summary>Como combinar o pagamento?</summary><p>Defina com o profissional o valor, a forma de pagamento e as condições de cancelamento antes do início do serviço.</p></details><details><summary>Como denunciar um problema?</summary><p>Use o botão de denúncia no perfil para informar fraude, comportamento abusivo ou outro problema de segurança.</p></details></article></div></section>`;
  }

  function renderFavorites() {
    const saved = professionals.filter((professional) => state.favorites.includes(professional.id));
    return `${pageHead('Seus favoritos', 'Guarde os profissionais que deseja consultar novamente.', '<a href="#inicio">Início</a> / Favoritos')}<section class="content"><div class="container"><div class="pro-grid">${saved.length ? saved.map(professionalCard).join('') : '<div class="empty"><h3>Nenhum favorito ainda</h3><p>Toque no coração de um profissional para salvar.</p><a class="btn btn-primary" href="#profissionais">Encontrar profissionais</a></div>'}</div></div></section>`;
  }

  function requestStatusPosition(status) {
    if (status === 'Reembolso solicitado') return 5;
    return orderStatuses.indexOf(status);
  }

  function buildBudget(request, professional) {
    const service = professional.catalog.find((item) => item.name === request.serviceName) || professional.catalog[0];
    const amount = Number(request.estimatedPrice || service?.price || 180);
    return {
      service: request.serviceName || service?.name || request.title,
      scope: request.details,
      materials: 'Materiais básicos de execução incluídos quando descritos no serviço.',
      excluded: 'Peças especiais e alterações não descritas precisam de novo aceite.',
      duration: professional.job === 'Limpeza' ? 'Até 1 diária' : 'Até 2 horas',
      value: amount,
      validFor: '48 horas',
      payment: 'Processamento por provedor autorizado · etapa futura'
    };
  }

  function renderRequestForm(professional) {
    if (!professional) return renderNotFound();
    const serviceOptions = professional.catalog.map((service) => `<option value="${escapeHtml(service.name)}" data-price="${service.price ?? ''}">${escapeHtml(service.name)} · ${servicePriceLabel(service)}</option>`).join('');
    return `${pageHead('Pedir orçamento', `Envie as informações essenciais para ${escapeHtml(professional.name)} preparar uma proposta.`, '<a href="#profissionais">Profissionais</a> / Orçamento')}<section class="content"><div class="container form-layout"><form class="panel" id="requestForm" data-professional="${professional.id}" data-current-step="1"><div class="form-title"><div>${avatar(professional, true)}<div><h2>${escapeHtml(professional.name)}</h2><p>${escapeHtml(professional.job)} · ${escapeHtml(professional.location)} · Rio Preto</p></div></div><span class="pill">Orçamento</span></div><div class="request-progress" aria-label="Etapas do pedido"><span class="active" data-progress-step="1" data-step="1">Serviço</span><span data-progress-step="2" data-step="2">Data e local</span><span data-progress-step="3" data-step="3">Detalhes</span></div><section class="request-step active" data-request-step="1"><h3>Qual serviço você precisa?</h3><p>Escolha uma opção e dê um título curto para o pedido.</p><div class="form-grid"><label class="field full"><span>Serviço desejado</span><select class="control" name="serviceName" id="requestService">${serviceOptions}<option value="Outro serviço" data-price="">Outro serviço · valor após conversa</option></select><small class="field-help" id="serviceEstimate">O profissional poderá ajustar o valor depois de entender os detalhes.</small></label><label class="field full"><span>Título do pedido</span><input class="control" name="title" maxlength="100" placeholder="Ex.: trocar duas tomadas da cozinha" required></label></div><div class="step-actions"><a class="btn btn-outline" href="#perfil/${professional.id}">Voltar ao perfil</a><button class="btn btn-primary" type="button" data-request-next>Continuar →</button></div></section><section class="request-step" data-request-step="2"><h3>Quando e onde?</h3><p>Informe uma preferência. O horário final poderá ser combinado na conversa.</p><div class="form-grid"><label class="field"><span>Data desejada</span><input class="control" name="date" type="date" required></label><label class="field"><span>Período</span><select class="control" name="period"><option>Manhã</option><option>Tarde</option><option>Noite</option><option>A combinar</option></select></label><label class="field"><span>Cidade</span><input class="control" name="city" value="São José do Rio Preto" readonly></label><label class="field"><span>Região</span><select class="control" name="region">${regions.map((region) => `<option>${region}</option>`).join('')}</select></label><label class="field full"><span>Bairro ou referência</span><input class="control" name="neighborhood" placeholder="Ex.: Boa Vista, próximo à avenida..." required></label></div><div class="step-actions"><button class="btn btn-outline" type="button" data-request-prev>← Voltar</button><button class="btn btn-primary" type="button" data-request-next>Continuar →</button></div></section><section class="request-step" data-request-step="3"><h3>Explique os detalhes</h3><p>Descreva o resultado esperado para receber um orçamento mais preciso.</p><div class="form-grid"><label class="field full"><span>Detalhes e resultado esperado</span><textarea class="control" name="details" maxlength="800" placeholder="Descreva o local, o problema, as medidas ou qualquer condição importante." required></textarea></label><label class="field full"><span>Foto do local ou problema (opcional)</span><input class="control file-control" name="requestPhoto" type="file" accept="image/png,image/jpeg,image/webp"><small class="field-help">Envie uma imagem em PNG, JPG ou WebP.</small></label></div><div class="demo-note">Revise as informações antes de criar o pedido.</div><div class="step-actions"><button class="btn btn-outline" type="button" data-request-prev>← Voltar</button><button class="btn btn-primary">Criar solicitação</button></div></section></form><aside class="panel flow-summary"><h2>O que acontece depois?</h2><ol><li>O profissional analisa os detalhes.</li><li>Envia escopo, prazo, materiais e valor.</li><li>Você aceita ou pede um ajuste.</li><li>Acompanhe o serviço pela sua conta.</li></ol><a class="btn btn-outline btn-block" href="#conversa/${professional.id}">Tirar uma dúvida primeiro</a></aside></div></section>`;
  }

  function renderOrder(request) {
    if (!request) return renderNotFound();
    const professional = professionals.find((item) => item.id === request.professionalId);
    if (!professional) return renderNotFound();
    const current = Math.max(0, requestStatusPosition(request.status));
    const budget = request.budget || buildBudget(request, professional);
    const showBudget = current >= 1 || request.status === 'Reembolso solicitado';
    const showProtection = current >= 2 || request.status === 'Reembolso solicitado';
    let actions = '';
    if (request.status === 'Solicitação enviada') actions = `<button class="btn btn-primary btn-block" data-order-action="receive-budget" data-request-id="${request.id}">Simular orçamento recebido</button>`;
    else if (request.status === 'Orçamento recebido') actions = `<button class="btn btn-primary btn-block" data-order-action="accept-budget" data-request-id="${request.id}">Aceitar orçamento</button><a class="btn btn-outline btn-block" href="#conversa/${professional.id}">Pedir ajuste pelo chat</a>`;
    else if (request.status === 'Orçamento aceito') actions = `<button class="btn btn-primary btn-block" data-order-action="protect-payment" data-request-id="${request.id}">Simular pagamento protegido</button>`;
    else if (request.status === 'Pagamento protegido') actions = `<button class="btn btn-primary btn-block" data-order-action="start-service" data-request-id="${request.id}">Simular início do serviço</button>`;
    else if (request.status === 'Em andamento') actions = `<button class="btn btn-primary btn-block" data-order-action="finish-service" data-request-id="${request.id}">Profissional marcou como finalizado</button>`;
    else if (request.status === 'Aguardando confirmação') actions = `<form id="confirmationForm" data-request-id="${request.id}"><label class="field"><span>Foto do serviço (opcional)</span><input class="control file-control" name="completionPhoto" type="file" accept="image/png,image/jpeg,image/webp"><small class="field-help">Envie uma imagem nítida do serviço realizado.</small></label><button class="btn btn-primary btn-block" style="margin-top:10px">Confirmar serviço realizado</button></form><button class="btn btn-outline btn-block danger-action" data-order-action="request-refund" data-request-id="${request.id}">Serviço não foi realizado</button>`;
    else if (request.status === 'Reembolso solicitado') actions = '<div class="refund-note"><strong>Reembolso solicitado</strong><span>A solicitação será analisada conforme os registros do pedido e as condições de pagamento.</span></div>';
    else actions = '<div class="safe-note">Serviço confirmado. O pedido foi concluído.</div>';
    return `${pageHead('Acompanhar solicitação', `Pedido #${request.id}`, '<a href="#conta">Minha conta</a> / Pedido')}<section class="content"><div class="container order-layout"><div><article class="panel order-card"><div class="order-heading"><div><span class="eyebrow dark">Status do pedido</span><h2>${escapeHtml(request.title)}</h2><p>${escapeHtml(professional.name)} · ${escapeHtml(professional.job)}</p></div><span class="status-badge${request.status === 'Reembolso solicitado' ? ' refund' : ''}">${escapeHtml(request.status)}</span></div><div class="status-track">${orderStatuses.map((status, index) => `<div class="status-step${index <= current ? ' done' : ''}"><i>${index < current ? '✓' : index + 1}</i><span>${status}</span></div>`).join('')}</div><dl class="order-details"><div><dt>Serviço</dt><dd>${escapeHtml(request.serviceName || request.title)}</dd></div><div><dt>Data e período</dt><dd>${escapeHtml(request.date)} · ${escapeHtml(request.period)}</dd></div><div><dt>Local</dt><dd>${escapeHtml(request.neighborhood || request.location || '')} · ${escapeHtml(request.region || 'Rio Preto')}</dd></div><div><dt>Foto da solicitação</dt><dd>${escapeHtml(request.requestPhotoName || 'Nenhuma foto selecionada')}</dd></div></dl></article>${showBudget ? `<article class="panel budget-card"><div class="budget-head"><div><span class="eyebrow dark">Orçamento formal</span><h2>${escapeHtml(budget.service)}</h2></div><strong>${formatCurrency(budget.value)}</strong></div><dl class="budget-details"><div><dt>Escopo</dt><dd>${escapeHtml(budget.scope)}</dd></div><div><dt>Materiais</dt><dd>${escapeHtml(budget.materials)}</dd></div><div><dt>Não incluído</dt><dd>${escapeHtml(budget.excluded)}</dd></div><div><dt>Data e duração</dt><dd>${escapeHtml(request.date)} · ${escapeHtml(budget.duration)}</dd></div><div><dt>Validade</dt><dd>${escapeHtml(budget.validFor)}</dd></div><div><dt>Pagamento</dt><dd>${escapeHtml(budget.payment)}</dd></div></dl></article>` : ''}${showProtection ? `<article class="panel protection-card"><span class="protection-icon">🛡</span><div><h2>Como funciona o pagamento protegido</h2><p>Confira o valor, o escopo e as condições de pagamento antes de aceitar. Após o serviço, confirme a conclusão ou informe qualquer problema pelo pedido.</p><div class="demo-note">Revise as condições antes de aceitar o orçamento.</div></div></article>` : ''}</div><aside class="panel flow-summary"><h2>Ações do pedido</h2><p class="muted">Escolha a próxima ação para continuar o atendimento.</p>${actions}<a class="btn btn-outline btn-block" href="#conversa/${professional.id}">Abrir conversa</a><a class="btn btn-outline btn-block" href="#conta">Voltar à conta</a></aside></div></section>`;
  }

  function renderAuth(createAccount, route) {
    const title = createAccount ? 'Crie sua conta' : 'Entre na sua conta';
    const selectedType = route?.params.get('tipo') === 'profissional' ? 'profissional' : 'cliente';
    const accountTypes = createAccount ? `<fieldset class="account-type-picker"><legend>Como você quer usar o Quem Faz?!</legend><div class="account-type-grid"><label class="account-type-card${selectedType === 'cliente' ? ' selected' : ''}"><input type="radio" name="role" value="cliente"${selectedType === 'cliente' ? ' checked' : ''}><span class="account-type-icon" aria-hidden="true">⌂</span><span><strong>Sou cliente</strong><small>Quero encontrar e contratar profissionais.</small></span></label><label class="account-type-card${selectedType === 'profissional' ? ' selected' : ''}"><input type="radio" name="role" value="profissional"${selectedType === 'profissional' ? ' checked' : ''}><span class="account-type-icon" aria-hidden="true">✦</span><span><strong>Sou profissional</strong><small>Quero divulgar meus serviços e receber pedidos.</small></span></label></div></fieldset>` : '';
    const createFields = createAccount ? `<label class="field full"><span>Nome completo</span><input class="control" name="name" autocomplete="name" maxlength="80" value="${escapeHtml(state.account.isRegistered ? state.account.name : '')}" placeholder="Como podemos chamar você?" required></label>` : '';
    const confirmField = createAccount ? `<label class="field full"><span>Confirme sua senha</span><span class="password-control"><input class="control" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" placeholder="Digite a senha novamente" required><button type="button" data-toggle-password="confirmPassword" aria-label="Mostrar senha">◉</button></span></label><div class="password-feedback full" id="passwordFeedback" aria-live="polite"><div class="password-meter"><i></i></div><div><strong id="passwordStrength">Digite uma senha segura</strong><ul id="passwordRules"><li data-password-rule="length">8 ou mais caracteres</li><li data-password-rule="letter">Pelo menos uma letra</li><li data-password-rule="number">Pelo menos um número</li></ul></div></div><label class="check-field full auth-consent"><input type="checkbox" name="terms" required><span>Li e aceito os <a href="#termos">Termos de uso</a> e a <a href="#privacidade">Política de privacidade</a>.</span></label>` : `<label class="check-field full auth-consent"><input type="checkbox" name="remember"><span>Manter minha conta conectada neste dispositivo</span></label>`;
    return `${pageHead(title, createAccount ? 'Escolha seu perfil e preencha seus dados para começar.' : 'Acesse sua conta e continue de onde parou.')}<section class="content auth-section"><div class="container auth-shell"><aside class="auth-intro"><span class="auth-intro-mark" aria-hidden="true">✓</span><span class="eyebrow">Sua conta Quem Faz?!</span><h2>${createAccount ? 'Tudo organizado em um só lugar.' : 'Que bom ter você de volta.'}</h2><p>${createAccount ? 'Crie uma conta para conversar, salvar profissionais e acompanhar cada solicitação.' : 'Entre para consultar conversas, favoritos, solicitações e seu perfil.'}</p><ul><li><i>✓</i> Perfil de cliente ou profissional</li><li><i>✓</i> Conversas e pedidos organizados</li><li><i>✓</i> Seus dados sob seu controle</li></ul>${createAccount ? '<small>Leva menos de 2 minutos.</small>' : ''}</aside><form class="panel auth-panel" id="authForm" data-mode="${createAccount ? 'create' : 'login'}"><div class="auth-panel-head"><span>${createAccount ? 'Comece agora' : 'Acessar conta'}</span><h2>${createAccount ? 'Cadastre-se gratuitamente' : 'Informe seus dados'}</h2></div>${accountTypes}<div class="form-grid">${createFields}<label class="field full"><span>E-mail</span><input class="control" name="email" type="email" autocomplete="email" value="${escapeHtml(state.account.isRegistered ? state.account.email || '' : '')}" placeholder="seuemail@exemplo.com" required></label><label class="field full"><span>Senha</span><span class="password-control"><input class="control" name="password" type="password" autocomplete="${createAccount ? 'new-password' : 'current-password'}" minlength="${createAccount ? '8' : '4'}" placeholder="Digite sua senha" required><button type="button" data-toggle-password="password" aria-label="Mostrar senha">◉</button></span></label>${confirmField}</div><button class="btn btn-primary btn-block auth-submit">${createAccount ? 'Criar minha conta' : 'Entrar na minha conta'} →</button><p class="auth-switch">${createAccount ? 'Já tem uma conta?' : 'Ainda não tem conta?'} <a href="#${createAccount ? 'entrar' : 'criar-conta'}">${createAccount ? 'Entrar' : 'Criar conta'}</a></p></form></div></section>`;
  }

  function renderProviderSignup() {
    const draft = state.providerDraft || {};
    const draftCatalog = Array.isArray(draft.catalog) && draft.catalog.length ? draft.catalog : [{ name: '', price: '' }, { name: '', price: '' }];
    const serviceRows = draftCatalog.map((service) => `<div class="service-editor-row"><input class="control" name="serviceName" value="${escapeHtml(service.name || '')}" placeholder="Ex.: Corte feminino" aria-label="Nome do serviço"><input class="control" name="servicePrice" type="number" min="0" step="0.01" value="${escapeHtml(service.price ?? '')}" placeholder="Valor em R$" aria-label="Preço do serviço"><button type="button" class="icon-button" data-remove-service aria-label="Remover serviço">×</button></div>`).join('');
    const savedPortfolio = Array.isArray(draft.portfolio) ? draft.portfolio.filter((src) => String(src).startsWith('data:image/')) : [];
    return `${pageHead('Divulgue seu trabalho em Rio Preto', 'Crie um perfil claro para os clientes entenderem seus serviços e valores.')}<section class="content"><div class="container form-layout"><form class="panel" id="providerForm"><div class="form-grid"><div class="form-section-head"><h3>1. Informações básicas</h3><p>Como os clientes encontrarão você.</p></div><label class="field"><span>Nome profissional</span><input class="control" name="name" value="${escapeHtml(draft.name || '')}" required></label><label class="field"><span>Profissão</span><input class="control" name="job" value="${escapeHtml(draft.job || '')}" placeholder="Ex.: Eletricista ou cabeleireira" required></label><label class="field"><span>Cidade</span><input class="control" name="city" value="São José do Rio Preto" readonly></label><label class="field"><span>Região de atendimento</span><select class="control" name="location">${regions.map((region) => `<option${draft.location === region ? ' selected' : ''}>${region}</option>`).join('')}</select></label><div class="form-section-head"><h3>2. Apresentação</h3><p>Explique sua experiência e os diferenciais do atendimento.</p></div><label class="field full"><span>Apresentação</span><textarea class="control" name="bio" maxlength="500" placeholder="Conte sua experiência, forma de atendimento e diferenciais." required>${escapeHtml(draft.bio || '')}</textarea></label><label class="check-field full"><input type="checkbox" name="woman" value="sim"${draft.woman ? ' checked' : ''}><span>Sou uma profissional mulher e desejo aparecer no filtro de preferência</span></label><div class="form-section-head"><h3>3. Serviços e preços</h3><p>Informe valores iniciais sempre que possível.</p></div><div class="field full"><span>Serviços e preços iniciais</span><div class="service-editor" id="serviceRows">${serviceRows}</div><button class="text-button" id="addServiceRow" type="button">＋ Adicionar outro serviço</button><small class="field-help">Deixe o valor em branco quando depender de avaliação ou conversa.</small></div><div class="form-section-head"><h3>4. Portfólio e experiência</h3><p>Adicione materiais que ajudem o cliente a confiar no seu trabalho.</p></div><label class="field full"><span>Fotos do portfólio</span><input class="control file-control" id="portfolioFiles" name="portfolioFiles" type="file" accept="image/png,image/jpeg,image/webp" multiple><small class="field-help">Até 3 imagens de 450 KB cada.</small><div class="portfolio-upload-preview" id="portfolioPreview">${savedPortfolio.map((src, index) => `<img src="${escapeHtml(src)}" alt="Foto ${index + 1} do portfólio">`).join('')}</div></label><label class="field full"><span>Currículo ou apresentação profissional</span><input class="control file-control" name="resumeFile" type="file" accept=".pdf,.doc,.docx"><small class="field-help">${draft.resumeName ? `Arquivo atual: ${escapeHtml(draft.resumeName)}. ` : ''}Arquivo selecionado para o perfil profissional.</small></label></div><div class="demo-note">Revise as informações antes de salvar o perfil.</div><div class="form-actions"><a class="btn btn-outline" href="#conta?modo=profissional">Cancelar</a><button class="btn btn-primary">Salvar perfil</button></div></form><aside class="panel flow-summary"><h2>Para o profissional</h2><ol><li>Perfil com serviços, preços e portfólio.</li><li>Sem compra antecipada de contatos.</li><li>Conversa antes de enviar orçamento.</li><li>Comissão somente após serviço concluído.</li></ol><div class="commission-box"><label for="commissionValue">Valor do serviço</label><input class="control" id="commissionValue" type="number" min="1" step="10" value="200"><div id="commissionResult" class="commission-result" aria-live="polite"></div></div><p class="muted">Veja a estimativa de comissão e o valor líquido do profissional.</p></aside></div></section>`;
  }

  function renderAccount(route) {
    const requestItems = state.requests.slice().reverse();
    const draft = state.providerDraft;
    const requestedMode = route?.params.get('modo');
    const professionalMode = requestedMode ? requestedMode === 'profissional' : state.account?.accountType === 'profissional';
    if (!state.account?.isRegistered) {
      return `${pageHead('Sua conta', 'Crie uma conta para aproveitar todos os recursos do Quem Faz?!')}<section class="content"><div class="container account-onboarding"><div><span class="eyebrow dark">Comece por aqui</span><h2>Como você quer usar o Quem Faz?!</h2><p>Escolha a opção que combina com você. Depois, basta informar nome, e-mail e criar uma senha.</p><div class="onboarding-actions"><a class="account-start-card" href="#criar-conta?tipo=cliente"><span aria-hidden="true">⌂</span><div><strong>Quero contratar</strong><small>Encontre profissionais e acompanhe seus pedidos.</small></div><b>→</b></a><a class="account-start-card" href="#criar-conta?tipo=profissional"><span aria-hidden="true">✦</span><div><strong>Quero trabalhar</strong><small>Divulgue serviços e receba solicitações de clientes.</small></div><b>→</b></a></div><p class="auth-switch">Já tem uma conta? <a href="#entrar">Entrar agora</a></p></div></div></section>`;
    }
    const modeSwitch = `<nav class="account-mode-switch" aria-label="Modo da conta"><a class="${professionalMode ? '' : 'active'}" href="#conta?modo=cliente">Modo cliente</a><a class="${professionalMode ? 'active' : ''}" href="#conta?modo=profissional">Modo profissional</a></nav>`;
    const accountTools = `<aside class="panel account-tools"><span class="account-role">${escapeHtml(state.account.role || 'Cliente')}</span><h2>${escapeHtml(state.account.name || 'Minha conta')}</h2><p class="account-email">${escapeHtml(state.account.email || '')}</p><p class="muted">Gerencie seus dados, pedidos e preferências.</p><div class="stacked-actions"><a class="btn btn-outline btn-block" href="#criar-conta">Trocar conta</a><button class="btn btn-outline btn-block" id="clearDemo">Sair e limpar dados</button></div></aside>`;
    if (professionalMode) {
      const providerContent = draft ? `<section><div class="section-head"><div><span class="eyebrow dark">Seu perfil profissional</span><h2>${escapeHtml(draft.name)}</h2><p>${escapeHtml(draft.job)} · ${escapeHtml(draft.location)} · São José do Rio Preto</p></div><a class="btn btn-primary" href="#cadastro-profissional">Editar perfil</a></div><div class="provider-summary panel"><div><h3>Apresentação</h3><p class="muted">${escapeHtml(draft.bio)}</p><h3>Serviços e preços</h3><div class="service-list">${(draft.catalog || []).map((service) => `<div class="service-row"><strong>${escapeHtml(service.name)}</strong><span>${service.price === '' || service.price == null ? 'A combinar' : formatCurrency(service.price)}</span></div>`).join('') || '<p class="muted">Nenhum serviço informado.</p>'}</div><p class="resume-line"><strong>Currículo:</strong> ${escapeHtml(draft.resumeName || 'não selecionado')}</p></div><div><h3>Portfólio</h3><div class="portfolio-upload-preview account-portfolio">${(draft.portfolio || []).map((src, index) => `<img src="${escapeHtml(src)}" alt="Foto ${index + 1} do portfólio">`).join('') || '<p class="muted">Nenhuma foto salva.</p>'}</div><div class="demo-note">Revise o perfil e mantenha seus serviços e valores atualizados.</div></div></div></section>` : '<div class="empty provider-empty"><h2>Crie seu perfil profissional</h2><p>Apresente serviços, preços, região de atendimento e portfólio para os clientes.</p><a class="btn btn-primary" href="#cadastro-profissional">Começar meu perfil</a></div>';
      return `${pageHead('Área profissional', 'Gerencie como seu trabalho aparece para os clientes.')}<section class="content"><div class="container">${modeSwitch}<div class="account-grid professional-dashboard"><section class="panel"><h2>Acessos profissionais</h2><div class="shortcut-list"><a class="shortcut" href="#cadastro-profissional"><span>＋ ${draft ? 'Editar meu perfil' : 'Criar meu perfil'}</span><strong>→</strong></a><a class="shortcut" href="#conversas"><span>💬 Conversas com clientes</span><strong>→</strong></a><a class="shortcut" href="#profissionais"><span>⌕ Ver experiência do cliente</span><strong>→</strong></a></div></section>${accountTools}</div><section class="account-section">${providerContent}</section></div></section>`;
    }
    return `${pageHead(`Olá, ${escapeHtml(state.account.name || 'visitante')}!`, 'Encontre profissionais e acompanhe suas solicitações.')}<section class="content"><div class="container">${modeSwitch}<div class="metric-grid"><article class="metric"><span>Conversas</span><strong>${Object.keys(state.conversations).length}</strong></article><article class="metric"><span>Favoritos</span><strong>${state.favorites.length}</strong></article><article class="metric"><span>Solicitações</span><strong>${state.requests.length}</strong></article></div><div class="account-grid"><section class="panel"><h2>Acessos do cliente</h2><div class="shortcut-list"><a class="shortcut" href="#profissionais"><span>⌕ Encontrar profissional</span><strong>→</strong></a><a class="shortcut" href="#conversas"><span>💬 Minhas conversas</span><strong>→</strong></a><a class="shortcut" href="#favoritos"><span>♥ Profissionais favoritos</span><strong>→</strong></a></div></section>${accountTools}</div><section class="account-section"><div class="section-head"><div><h2>Minhas solicitações</h2><p>Acompanhe orçamento, execução e confirmação.</p></div><a class="btn btn-primary" href="#profissionais">Nova solicitação</a></div><div class="request-list">${requestItems.length ? requestItems.map((request) => { const professional = professionals.find((item) => item.id === request.professionalId); return `<a class="request-row" href="#pedido/${request.id}"><div><span class="badge">${escapeHtml(request.status)}</span><h3>${escapeHtml(request.title)}</h3><p>${escapeHtml(professional?.name || 'Profissional')} · ${escapeHtml(request.date)}</p></div><strong>Ver pedido →</strong></a>`; }).join('') : '<div class="empty"><h3>Nenhuma solicitação criada</h3><p>Escolha um profissional e peça um orçamento.</p><a class="btn btn-primary" href="#profissionais">Ver profissionais</a></div>'}</div></section></div></section>`;
  }

  function renderLegal(type) {
    const privacy = type === 'privacidade';
    return `${pageHead(privacy ? 'Política de privacidade' : 'Termos de uso', privacy ? 'Saiba como suas informações são utilizadas e protegidas.' : 'Regras para usar a plataforma com segurança.')}<section class="content"><article class="container panel legal">${privacy ? '<h2>Dados e finalidade</h2><p>Usamos as informações fornecidas para organizar conversas, pedidos, perfis profissionais e preferências da conta.</p><h2>Segurança e compartilhamento</h2><p>Compartilhe somente os dados necessários para o atendimento e informe o endereço completo apenas depois de combinar o serviço.</p><h2>Seus controles</h2><p>Você pode revisar e atualizar suas informações pela página “Minha conta”.</p>' : '<h2>Uso responsável</h2><p>Use a plataforma com informações verdadeiras, respeito e atenção às condições combinadas com o profissional.</p><h2>Contratação e pagamento</h2><p>Confirme escopo, prazo, valor e forma de pagamento antes do início do serviço.</p>'}</article></section>`;
  }

  function renderNotFound() {
    return `${pageHead('Página não encontrada', 'O endereço informado não existe.')}<section class="content"><div class="container"><div class="empty"><h3>Vamos voltar?</h3><p>Acesse a página inicial para continuar.</p><a class="btn btn-primary" href="#inicio">Ir para o início</a></div></div></section>`;
  }

  function bindCommonEvents() {
    const requestedDate = document.querySelector('input[type="date"][name="date"]');
    if (requestedDate) requestedDate.min = new Date().toISOString().slice(0, 10);

    document.querySelectorAll('[data-favorite]').forEach((button) => button.addEventListener('click', () => {
      const id = Number(button.dataset.favorite);
      const position = state.favorites.indexOf(id);
      if (position >= 0) state.favorites.splice(position, 1); else state.favorites.push(id);
      saveState();
      showToast(position >= 0 ? 'Removido dos favoritos.' : 'Adicionado aos favoritos.');
      render({ preserveScroll: true });
    }));

    document.querySelectorAll('[data-compare]').forEach((input) => input.addEventListener('change', () => {
      const id = Number(input.dataset.compare);
      const selected = state.compare.indexOf(id);
      if (input.checked && selected < 0) {
        if (state.compare.length >= 3) {
          input.checked = false;
          showToast('Você pode comparar até 3 profissionais.');
          return;
        }
        state.compare.push(id);
      } else if (!input.checked && selected >= 0) state.compare.splice(selected, 1);
      saveState();
      render({ preserveScroll: true });
    }));

    const clearComparison = document.getElementById('clearComparison');
    if (clearComparison) clearComparison.addEventListener('click', () => {
      state.compare.length = 0;
      saveState();
      render({ preserveScroll: true });
    });

    document.querySelectorAll('[data-report-profile]').forEach((button) => button.addEventListener('click', () => {
      const professional = professionals.find((item) => item.id === Number(button.dataset.reportProfile));
      showToast(`Denúncia iniciada para ${professional?.name || 'este perfil'}. Consulte as orientações de segurança para continuar.`);
    }));

    const homeSearch = document.getElementById('homeSearch');
    if (homeSearch) homeSearch.addEventListener('submit', (event) => {
      event.preventDefault();
      const params = new URLSearchParams();
      const query = document.getElementById('homeQuery').value.trim();
      const locationValue = document.getElementById('homeLocation').value;
      if (query) params.set('q', query);
      if (locationValue) params.set('local', locationValue);
      location.hash = `profissionais${params.toString() ? `?${params}` : ''}`;
    });

    const filterForm = document.getElementById('filterForm');
    if (filterForm) filterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(filterForm);
      const params = new URLSearchParams();
      for (const [key, value] of data.entries()) if (String(value).trim()) params.set(key, String(value).trim());
      location.hash = `profissionais${params.toString() ? `?${params}` : ''}`;
    });
    const filterToggle = document.getElementById('filterToggle');
    if (filterToggle && filterForm) filterToggle.addEventListener('click', () => {
      const open = filterForm.classList.toggle('open');
      filterToggle.setAttribute('aria-expanded', String(open));
      filterToggle.textContent = open ? 'Fechar filtros' : 'Filtros';
    });

    document.querySelectorAll('[data-conversation-action]').forEach((button) => button.addEventListener('click', () => {
      const id = Number(button.dataset.conversationId);
      const professional = professionals.find((item) => item.id === id);
      if (!professional) return;
      if (button.dataset.conversationAction === 'delete') {
        if (!window.confirm(`Apagar toda a conversa com ${professional.name}? Esta ação não pode ser desfeita.`)) return;
        deleteConversation(id);
        showToast('Conversa apagada deste dispositivo.');
      } else {
        const muted = toggleConversationMute(id);
        showToast(muted ? 'Conversa silenciada.' : 'Notificações reativadas.');
      }
      render({ preserveScroll: true });
    }));

    const clearDemo = document.getElementById('clearDemo');
    if (clearDemo) clearDemo.addEventListener('click', () => {
      state.favorites.length = 0;
      state.compare.length = 0;
      state.conversations = {};
      state.conversationSettings = {};
      state.requests.length = 0;
      state.account = { name: 'Visitante', email: '', role: 'Cliente', accountType: 'cliente', isRegistered: false };
      state.providerDraft = null;
      saveState();
      showToast('Dados da conta removidos.');
      render();
    });

    const requestService = document.getElementById('requestService');
    const serviceEstimate = document.getElementById('serviceEstimate');
    const updateServiceEstimate = () => {
      if (!requestService || !serviceEstimate) return;
      const option = requestService.options[requestService.selectedIndex];
      serviceEstimate.textContent = option.dataset.price
        ? `Referência inicial: ${formatCurrency(option.dataset.price)}. O orçamento final pode mudar conforme os detalhes.`
        : 'O valor será definido depois da conversa e da avaliação dos detalhes.';
    };
    if (requestService) {
      requestService.addEventListener('change', updateServiceEstimate);
      updateServiceEstimate();
    }

    const requestForm = document.getElementById('requestForm');
    const neighborhoodField = requestForm?.querySelector('input[name="neighborhood"]');
    if (neighborhoodField && !neighborhoodField.parentElement.querySelector('.privacy-help')) {
      neighborhoodField.insertAdjacentHTML('afterend', '<small class="field-help privacy-help">Informe somente o bairro ou uma referência. O endereço completo deve ser compartilhado apenas depois do aceite.</small>');
    }
    const setRequestStep = (nextStep) => {
      if (!requestForm) return;
      const step = Math.min(3, Math.max(1, Number(nextStep)));
      requestForm.dataset.currentStep = String(step);
      requestForm.querySelectorAll('[data-request-step]').forEach((section) => section.classList.toggle('active', Number(section.dataset.requestStep) === step));
      requestForm.querySelectorAll('[data-progress-step]').forEach((item) => {
        const itemStep = Number(item.dataset.progressStep);
        item.classList.toggle('active', itemStep === step);
        item.classList.toggle('done', itemStep < step);
      });
      requestForm.querySelector(`[data-request-step="${step}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (requestForm) {
      requestForm.querySelectorAll('[data-request-next]').forEach((button) => button.addEventListener('click', () => {
        const current = requestForm.querySelector('.request-step.active');
        const invalid = Array.from(current?.querySelectorAll('input, select, textarea') || []).find((field) => !field.checkValidity());
        if (invalid) {
          invalid.reportValidity();
          invalid.focus();
          return;
        }
        setRequestStep(Number(requestForm.dataset.currentStep) + 1);
      }));
      requestForm.querySelectorAll('[data-request-prev]').forEach((button) => button.addEventListener('click', () => setRequestStep(Number(requestForm.dataset.currentStep) - 1)));
    }
    if (requestForm) requestForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(requestForm);
      const selectedOption = requestService?.options[requestService.selectedIndex];
      const request = {
        id: Date.now(),
        professionalId: Number(requestForm.dataset.professional),
        serviceName: String(data.get('serviceName') || '').trim(),
        estimatedPrice: selectedOption?.dataset.price ? Number(selectedOption.dataset.price) : null,
        title: String(data.get('title') || '').trim(),
        details: String(data.get('details') || '').trim(),
        date: String(data.get('date') || ''),
        period: String(data.get('period') || ''),
        city: 'São José do Rio Preto',
        region: String(data.get('region') || ''),
        neighborhood: String(data.get('neighborhood') || '').trim(),
        requestPhotoName: data.get('requestPhoto') instanceof File ? data.get('requestPhoto').name : '',
        status: 'Solicitação enviada'
      };
      state.requests.push(request);
      saveState();
      showToast('Solicitação criada.');
      location.hash = `pedido/${request.id}`;
    });

    const authForm = document.getElementById('authForm');
    if (authForm) {
      const passwordField = authForm.querySelector('input[name="password"]');
      const confirmPasswordField = authForm.querySelector('input[name="confirmPassword"]');
      const strengthLabel = document.getElementById('passwordStrength');
      const ruleElements = authForm.querySelectorAll('[data-password-rule]');
      const passwordChecks = (value) => ({
        length: value.length >= 8,
        letter: /[A-Za-zÀ-ÿ]/.test(value),
        number: /\d/.test(value)
      });
      const updatePasswordFeedback = () => {
        if (!passwordField || authForm.dataset.mode !== 'create') return;
        const checks = passwordChecks(passwordField.value);
        const score = Object.values(checks).filter(Boolean).length;
        authForm.dataset.passwordStrength = String(score);
        ruleElements.forEach((item) => item.classList.toggle('valid', Boolean(checks[item.dataset.passwordRule])));
        if (strengthLabel) strengthLabel.textContent = !passwordField.value ? 'Digite uma senha segura' : score === 3 ? 'Senha forte' : score === 2 ? 'Senha razoável' : 'Senha fraca';
        passwordField.setCustomValidity('');
        if (confirmPasswordField) confirmPasswordField.setCustomValidity('');
      };
      document.querySelectorAll('[data-toggle-password]').forEach((button) => button.addEventListener('click', () => {
        const field = authForm.querySelector(`input[name="${button.dataset.togglePassword}"]`);
        if (!field) return;
        const show = field.type === 'password';
        field.type = show ? 'text' : 'password';
        button.textContent = show ? '◌' : '◉';
        button.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
      }));
      authForm.querySelectorAll('.account-type-card input').forEach((input) => input.addEventListener('change', () => {
        authForm.querySelectorAll('.account-type-card').forEach((card) => card.classList.toggle('selected', card.contains(input)));
      }));
      passwordField?.addEventListener('input', updatePasswordFeedback);
      confirmPasswordField?.addEventListener('input', () => confirmPasswordField.setCustomValidity(''));
      updatePasswordFeedback();
      authForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(authForm);
        const creating = authForm.dataset.mode === 'create';
        if (creating && passwordField) {
          const checks = passwordChecks(passwordField.value);
          if (!Object.values(checks).every(Boolean)) {
            passwordField.setCustomValidity('Use pelo menos 8 caracteres, uma letra e um número.');
            passwordField.reportValidity();
            passwordField.focus();
            return;
          }
          if (confirmPasswordField && confirmPasswordField.value !== passwordField.value) {
            confirmPasswordField.setCustomValidity('As senhas precisam ser iguais.');
            confirmPasswordField.reportValidity();
            confirmPasswordField.focus();
            return;
          }
        }
        if (!authForm.checkValidity()) {
          authForm.reportValidity();
          return;
        }
        const email = String(data.get('email') || '').trim().toLowerCase();
        const fallbackName = email.split('@')[0] || 'Visitante';
        const accountType = creating ? String(data.get('role') || 'cliente') : (state.account.accountType || 'cliente');
        state.account = {
          name: creating ? String(data.get('name') || '').trim() || fallbackName : (state.account.name || fallbackName),
          email,
          role: accountType === 'profissional' ? 'Profissional' : 'Cliente',
          accountType,
          isRegistered: true,
          createdAt: state.account.createdAt || new Date().toISOString()
        };
        saveState();
        showToast(creating ? 'Conta criada com sucesso!' : 'Bem-vindo de volta!');
        location.hash = creating && accountType === 'profissional' ? 'cadastro-profissional' : 'conta';
      });
    }

    const serviceRows = document.getElementById('serviceRows');
    const addServiceRow = document.getElementById('addServiceRow');
    const bindRemoveServiceButtons = () => {
      document.querySelectorAll('[data-remove-service]').forEach((button) => {
        button.onclick = () => {
          if (serviceRows && serviceRows.children.length > 1) button.closest('.service-editor-row')?.remove();
          else showToast('Mantenha pelo menos um serviço no perfil.');
        };
      });
    };
    if (addServiceRow && serviceRows) {
      addServiceRow.addEventListener('click', () => {
        const row = document.createElement('div');
        row.className = 'service-editor-row';
        row.innerHTML = '<input class="control" name="serviceName" placeholder="Ex.: Corte feminino" aria-label="Nome do serviço"><input class="control" name="servicePrice" type="number" min="0" step="0.01" placeholder="Valor em R$" aria-label="Preço do serviço"><button type="button" class="icon-button" data-remove-service aria-label="Remover serviço">×</button>';
        serviceRows.append(row);
        bindRemoveServiceButtons();
        row.querySelector('input')?.focus();
      });
      bindRemoveServiceButtons();
    }

    const commissionValue = document.getElementById('commissionValue');
    const commissionResult = document.getElementById('commissionResult');
    const updateCommission = () => {
      if (!commissionValue || !commissionResult) return;
      const amount = Math.max(0, Number(commissionValue.value || 0));
      const rate = commissionRate(amount);
      const fee = amount * rate;
      commissionResult.innerHTML = `<span>Comissão da plataforma <strong>${formatCurrency(fee)} (${Math.round(rate * 100)}%)</strong></span><span>Profissional recebe <strong>${formatCurrency(amount - fee)}</strong></span>`;
    };
    if (commissionValue) {
      commissionValue.addEventListener('input', updateCommission);
      updateCommission();
    }

    const portfolioFiles = document.getElementById('portfolioFiles');
    const portfolioPreview = document.getElementById('portfolioPreview');
    if (portfolioFiles && portfolioPreview) portfolioFiles.addEventListener('change', () => {
      const files = Array.from(portfolioFiles.files || []).slice(0, 3);
      if (files.some((file) => file.size > 450 * 1024)) {
        portfolioFiles.value = '';
        showToast('Cada imagem deve ter no máximo 450 KB.');
        return;
      }
      portfolioPreview.innerHTML = '';
      files.forEach((file, index) => {
        const image = document.createElement('img');
        image.src = URL.createObjectURL(file);
        image.alt = `Prévia da foto ${index + 1}`;
        portfolioPreview.append(image);
      });
    });

    const providerForm = document.getElementById('providerForm');
    if (providerForm) providerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(providerForm);
      const names = data.getAll('serviceName').map((value) => String(value).trim());
      const prices = data.getAll('servicePrice').map((value) => String(value).trim());
      const catalog = names.map((name, index) => ({ name, price: prices[index] === '' ? null : Number(prices[index]) })).filter((service) => service.name);
      if (!catalog.length) {
        showToast('Informe pelo menos um serviço.');
        return;
      }
      const selectedFiles = Array.from(portfolioFiles?.files || []).slice(0, 3);
      if (selectedFiles.some((file) => file.size > 450 * 1024)) {
        showToast('Cada imagem deve ter no máximo 450 KB.');
        return;
      }
      let portfolio = state.providerDraft?.portfolio || [];
      try {
        if (selectedFiles.length) portfolio = await Promise.all(selectedFiles.map(readFileAsDataUrl));
      } catch (_) {
        showToast('Não foi possível ler uma das imagens.');
        return;
      }
      const resumeFile = data.get('resumeFile');
      state.providerDraft = {
        name: String(data.get('name') || '').trim(),
        job: String(data.get('job') || '').trim(),
        city: 'São José do Rio Preto',
        location: String(data.get('location') || ''),
        bio: String(data.get('bio') || '').trim(),
        woman: data.get('woman') === 'sim',
        catalog,
        portfolio,
        resumeName: resumeFile instanceof File && resumeFile.name ? resumeFile.name : (state.providerDraft?.resumeName || '')
      };
      state.account = { ...state.account, name: state.providerDraft.name, role: `Profissional · ${state.providerDraft.job}`, accountType: 'profissional', isRegistered: true };
      saveState();
      showToast('Perfil profissional salvo.');
      location.hash = 'conta?modo=profissional';
    });

    document.querySelectorAll('[data-order-action]').forEach((button) => button.addEventListener('click', () => {
      const request = state.requests.find((item) => item.id === Number(button.dataset.requestId));
      if (!request) return;
      const professional = professionals.find((item) => item.id === request.professionalId);
      const action = button.dataset.orderAction;
      if (action === 'receive-budget') {
        request.budget = buildBudget(request, professional);
        request.status = 'Orçamento recebido';
      } else if (action === 'accept-budget') request.status = 'Orçamento aceito';
      else if (action === 'protect-payment') request.status = 'Pagamento protegido';
      else if (action === 'start-service') request.status = 'Em andamento';
      else if (action === 'finish-service') request.status = 'Aguardando confirmação';
      else if (action === 'request-refund') request.status = 'Reembolso solicitado';
      saveState();
      showToast(`Pedido atualizado: ${request.status}.`);
      render();
    }));

    const confirmationForm = document.getElementById('confirmationForm');
    if (confirmationForm) confirmationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const request = state.requests.find((item) => item.id === Number(confirmationForm.dataset.requestId));
      if (!request) return;
      const data = new FormData(confirmationForm);
      const photo = data.get('completionPhoto');
      request.completionPhotoName = photo instanceof File ? photo.name : '';
      request.status = 'Concluído';
      saveState();
      showToast('Serviço confirmado.');
      render();
    });
  }

  function appendChatMessage(message) {
    const messageList = document.getElementById('messageList');
    if (!messageList) return;
    const emptyState = messageList.querySelector('.empty');
    if (emptyState) emptyState.remove();
    const article = document.createElement('article');
    const sender = document.createElement('strong');
    const copy = document.createElement('p');
    const time = document.createElement('time');
    article.className = `message${message.mine ? ' mine' : ''}`;
    sender.textContent = message.sender;
    copy.textContent = message.text;
    time.textContent = `${message.at}${message.mine ? ' · ✓ Enviada na simulação' : ''}`;
    article.append(sender, copy, time);
    messageList.append(article);
    messageList.scrollTop = messageList.scrollHeight;
  }

  function bindChat(professional) {
    const form = document.getElementById('chatForm');
    const messageList = document.getElementById('messageList');
    const field = document.getElementById('chatMessage');
    const count = document.getElementById('messageCount');
    const emojiToggle = document.getElementById('emojiToggle');
    const emojiPicker = document.getElementById('emojiPicker');
    const muteButton = document.getElementById('muteConversation');
    const deleteButton = document.getElementById('deleteConversation');
    if (messageList) messageList.scrollTop = messageList.scrollHeight;
    if (!form) return;
    if (emojiToggle && emojiPicker) emojiToggle.addEventListener('click', () => {
      const willOpen = emojiPicker.hidden;
      emojiPicker.hidden = !willOpen;
      emojiToggle.setAttribute('aria-expanded', String(willOpen));
    });
    document.querySelectorAll('[data-emoji]').forEach((button) => button.addEventListener('click', () => {
      const emoji = button.dataset.emoji || '';
      const start = field.selectionStart ?? field.value.length;
      const end = field.selectionEnd ?? field.value.length;
      field.setRangeText(emoji, start, end, 'end');
      field.dispatchEvent(new Event('input'));
      field.focus();
    }));
    if (muteButton) muteButton.addEventListener('click', () => {
      const muted = toggleConversationMute(professional.id);
      showToast(muted ? 'Conversa silenciada.' : 'Notificações reativadas.');
      render({ preserveScroll: true });
    });
    if (deleteButton) deleteButton.addEventListener('click', () => {
      if (!window.confirm(`Apagar toda a conversa com ${professional.name}? Esta ação não pode ser desfeita.`)) return;
      deleteConversation(professional.id);
      showToast('Conversa apagada deste dispositivo.');
      location.hash = 'conversas';
    });
    document.querySelectorAll('[data-quick-message]').forEach((button) => button.addEventListener('click', () => {
      field.value = button.dataset.quickMessage || '';
      field.dispatchEvent(new Event('input'));
      field.focus();
    }));
    field.addEventListener('input', () => { count.textContent = `${field.value.length}/1000`; });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = field.value.trim();
      if (!text) return;
      const messages = state.conversations[professional.id] || [];
      const sentMessage = { mine: true, sender: 'Você', text, at: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) };
      messages.push(sentMessage);
      state.conversations[professional.id] = messages;
      saveState();
      appendChatMessage(sentMessage);
      field.value = '';
      field.dispatchEvent(new Event('input'));
      const typing = document.getElementById('typing');
      if (typing) typing.hidden = false;
      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => {
        const current = state.conversations[professional.id] || [];
        const replyMessage = { mine: false, sender: professional.name, text: professional.reply, at: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) };
        current.push(replyMessage);
        state.conversations[professional.id] = current;
        saveState();
        if (parseRoute().name === 'conversa' && parseRoute().id === professional.id) {
          appendChatMessage(replyMessage);
          const activeTyping = document.getElementById('typing');
          if (activeTyping) activeTyping.hidden = true;
        }
        if (!conversationIsMuted(professional.id)) showToast(`Nova resposta de ${professional.name}.`);
      }, 900);
    });
  }

  function render(options = {}) {
    const previousScrollY = window.scrollY;
    const route = parseRoute();
    clearTimeout(typingTimer);
    let html;
    if (route.name === 'inicio') html = renderHome();
    else if (route.name === 'profissionais') html = renderProfessionals(route);
    else if (route.name === 'perfil') html = renderProfile(professionals.find((item) => item.id === route.id));
    else if (route.name === 'solicitar') html = renderRequestForm(professionals.find((item) => item.id === route.id));
    else if (route.name === 'pedido') html = renderOrder(state.requests.find((item) => item.id === route.id));
    else if (route.name === 'conversas') html = renderConversations();
    else if (route.name === 'conversa') html = renderChat(professionals.find((item) => item.id === route.id));
    else if (route.name === 'favoritos') html = renderFavorites();
    else if (route.name === 'comparar') html = renderComparison();
    else if (route.name === 'seguranca') html = renderSafety();
    else if (route.name === 'conta') html = renderAccount(route);
    else if (route.name === 'entrar') html = renderAuth(false, route);
    else if (route.name === 'criar-conta') html = renderAuth(true, route);
    else if (route.name === 'cadastro-profissional') html = renderProviderSignup();
    else if (route.name === 'termos' || route.name === 'privacidade') html = renderLegal(route.name);
    else html = renderNotFound();
    app.dataset.route = route.name;
    document.body.dataset.route = route.name;
    app.innerHTML = html + (['profissionais', 'favoritos'].includes(route.name) ? renderComparisonBar() : '');
    setActiveNavigation(route.name);
    bindCommonEvents();
    if (route.name === 'conversa') bindChat(professionals.find((item) => item.id === route.id));
    window.scrollTo(0, options.preserveScroll ? previousScrollY : 0);
  }

  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.focus();
    }
  });
  window.addEventListener('hashchange', render);
  updateConversationCount();
  render();
})();
