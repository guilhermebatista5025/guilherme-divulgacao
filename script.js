const formConfig = {
  site:       { title: '🌐 Site / Landing Page', subtitle: 'Vamos construir sua presença online', color: 'linear-gradient(90deg,#6c63ff,#a78bfa)', successColor: 'rgba(108,99,255,0.15)' },
  ecommerce:  { title: '🛒 E-commerce', subtitle: 'Sua loja virtual do zero', color: 'linear-gradient(90deg,#ff6b9d,#f472b6)', successColor: 'rgba(255,107,157,0.15)' },
  sistema:    { title: '⚙️ Sistema Web', subtitle: 'Aplicação personalizada para seu negócio', color: 'linear-gradient(90deg,#00d4aa,#34d399)', successColor: 'rgba(0,212,170,0.15)' },
  manutencao: { title: '🔧 Manutenção & Suporte', subtitle: 'Resolve rápido, sem dor de cabeça', color: 'linear-gradient(90deg,#ffb347,#fcd34d)', successColor: 'rgba(255,179,71,0.15)' },
  outro:      { title: '💡 Tenho uma ideia', subtitle: 'Sem filtros — me conta tudo', color: 'linear-gradient(90deg,#6c63ff,#ff6b9d)', successColor: 'rgba(108,99,255,0.15)' }
};

let currentForm = null;

function openForm(type) {
  const cfg = formConfig[type];
  currentForm = type;

  document.getElementById('main-view').style.display = 'none';
  const fv = document.getElementById('form-view');
  fv.style.display = 'block';

  document.getElementById('form-title').textContent = cfg.title;
  document.getElementById('form-subtitle').textContent = cfg.subtitle;
  document.getElementById('form-accent').style.background = cfg.color;

  document.querySelectorAll('.form-card').forEach(c => c.style.display = 'none');
  document.getElementById('success-screen').style.display = 'none';
  document.getElementById('form-header').style.display = 'flex';
  document.getElementById('form-accent').style.display = 'block';

  const target = document.getElementById('form-' + type);
  if (target) target.style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  document.getElementById('form-view').style.display = 'none';
  document.getElementById('main-view').style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  goBack();
}

function submitForm() {
  const cfg = formConfig[currentForm];
  const activeForm = document.getElementById('form-' + currentForm);

  // ─── Helpers ───────────────────────────────────────────────────
  const val = (placeholder) => {
    const el = activeForm.querySelector(`[placeholder="${placeholder}"]`);
    return el ? (el.value.trim() || 'Não informado') : 'Não informado';
  };

  const selectVal = (index) => {
    const selects = activeForm.querySelectorAll('select');
    return selects[index] ? selects[index].value.trim() : 'Não informado';
  };

  const getRadio = () => {
    const selected = activeForm.querySelector('.radio-item.selected');
    return selected ? selected.textContent.trim() : 'Não informado';
  };

  const getChecks = () => {
    const checked = activeForm.querySelectorAll('.checkbox-item.selected');
    return checked.length
      ? [...checked].map(c => c.textContent.trim()).join(', ')
      : 'Nenhuma';
  };

  // ─── Montagem da mensagem por tipo ─────────────────────────────
  let msg = '';

  if (currentForm === 'site') {
    msg =
      `🌐 *Nova Solicitação — Site / Landing Page*\n\n` +
      `👤 Nome: ${val('Como devo te chamar?')}\n` +
      `📬 Contato: ${val('Para eu entrar em contato')}\n` +
      `🖥️ Tipo de site: ${getRadio()}\n` +
      `⚙️ Funcionalidades: ${getChecks()}\n` +
      `⏱️ Prazo: ${selectVal(0)}\n` +
      `📝 Detalhes: ${val('Segmento, referências, cores preferidas...')}`;

  } else if (currentForm === 'ecommerce') {
    msg =
      `🛒 *Nova Solicitação — E-commerce*\n\n` +
      `👤 Nome: ${val('Como devo te chamar?')}\n` +
      `📬 Contato: ${val('Para eu entrar em contato')}\n` +
      `📦 Produto/serviço: ${val('Ex: roupas femininas, eletrônicos...')}\n` +
      `🔢 Qtd de produtos: ${getRadio()}\n` +
      `⚙️ Recursos: ${getChecks()}\n` +
      `📝 Observações: ${val('Ex: Preciso de integração com transportadora X...')}`;

  } else if (currentForm === 'sistema') {
    msg =
      `⚙️ *Nova Solicitação — Sistema Web*\n\n` +
      `👤 Nome/Empresa: ${val('Quem está solicitando?')}\n` +
      `📬 Contato: ${val('Para eu entrar em contato')}\n` +
      `💻 Tipo de sistema: ${getRadio()}\n` +
      `🎯 Problema a resolver: ${val('Quanto mais detalhes sobre o fluxo de trabalho, melhor!')}\n` +
      `👥 Usuários simultâneos: ${val('Ex: 5 funcionários, 100 clientes...')}`;

  } else if (currentForm === 'manutencao') {
    msg =
      `🔧 *Nova Solicitação — Manutenção & Suporte*\n\n` +
      `👤 Nome: ${val('Como devo te chamar?')}\n` +
      `🌐 URL do site: ${val('https://www.seusite.com.br')}\n` +
      `🛠️ O que precisa: ${getChecks()}\n` +
      `🚨 Urgência: ${getRadio()}`;

  } else if (currentForm === 'outro') {
    msg =
      `💡 *Nova Solicitação — Ideia*\n\n` +
      `👤 Contato: ${val('Como te encontro?')}\n` +
      `💬 Ideia: ${val('Não se preocupe com termos técnicos, apenas descreva o que você imagina!')}`;
  }

  // ─── Abre WhatsApp ─────────────────────────────────────────────
  const phone = '5527998803770'; // ← troca pelo seu número: DDI + DDD + número, ex: 5527999999999
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');

  // ─── Exibe tela de sucesso ─────────────────────────────────────
  document.querySelectorAll('.form-card').forEach(c => c.style.display = 'none');
  document.getElementById('form-header').style.display = 'none';
  document.getElementById('form-accent').style.display = 'none';

  const ss = document.getElementById('success-screen');
  ss.style.display = 'block';
  document.getElementById('success-icon').style.background = cfg.successColor;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectRadio(el) {
  const group = el.closest('.radio-group');
  group.querySelectorAll('.radio-item').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleCheck(el) {
  el.classList.toggle('selected');
}

function openProjects() {
  document.getElementById('main-view').style.display = 'none';

  const projectsView = document.getElementById('projects-view');
  projectsView.style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProjects() {
  document.getElementById('projects-view').style.display = 'none';
  document.getElementById('main-view').style.display = 'flex';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterProjects(category, btn) {
  document.querySelectorAll('.project-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const projects = document.querySelectorAll('.p-item');

  projects.forEach(project => {
    const projectCat = project.getAttribute('data-category');

    if (category === 'todos' || projectCat === category) {
      project.style.display = 'flex';
    } else {
      project.style.display = 'none';
    }
  });
}