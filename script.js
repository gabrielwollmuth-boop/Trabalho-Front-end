const $ = id => document.getElementById(id);

const assetsData = [
  {
    id: 'R-01', name: 'Robô Solda Ponto KUKA KR-210', sector: 'Solda Ponto', status: 'FALHA',
    subtitle: 'Célula principal de ponteamento estrutural do chassi — Linha Automotiva A.',
    alertText: 'Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.',
    temp: '94°C', tempLimit: 'Limite nominal: 80 °C', oee: '61.5%', vibration: '4.2', vibrationUnit: '4.2 mm/s',
    current: '48.5 A', cycles: '142.890',
    specs: {
      'Fabricante / Modelo': 'KUKA Robotics KR 210 R2700',
      'Carga Útil Máxima': '210 kg / Alcance 2.700 mm',
      'Controlador IHM': 'KR C4 Industrial Ethernet',
      'Ferramenta / Processo': 'Servo-pinça MFDC 1000Hz',
      'Protocolo IoT': 'OPC-UA / MQTT Broker Planta 01',
      'Última Preventiva': '12/10/2026'
    },
    history: [
      { type: 'FALHA', time: 'Hoje, 19:42', msg: 'Alarme E-402: Temperatura do transformador excedeu 90°C.' },
      { type: 'ATENÇÃO', time: 'Hoje, 18:15', msg: 'Pré-alarme térmico: 82°C detectado durante pico de ciclo.' },
      { type: 'OK', time: 'Ontem, 14:10', msg: 'Calibração de eletrodos concluída sem desvios.' }
    ]
  },
  {
    id: 'R-02', name: 'Robô Solda MIG ABB IRB-2600', sector: 'Solda MIG', status: 'ATENCAO',
    subtitle: 'Célula de cordão contínuo para longarinas traseiras — Linha B.',
    alertText: 'Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).',
    temp: '76°C', tempLimit: 'Limite nominal: 78 °C', oee: '83%', vibration: '3.1', vibrationUnit: '3.1 mm/s',
    current: '36.2 A', cycles: '98.410',
    specs: {
      'Fabricante / Modelo': 'ABB Robotics IRB 2600-20/1.65',
      'Carga Útil Máxima': '20 kg / Alcance 1.650 mm',
      'Controlador IHM': 'IRC5 Single Cabinet',
      'Ferramenta / Processo': 'Tocha Fronius TPS 400i',
      'Protocolo IoT': 'PROFINET / MQTT Broker Planta 01',
      'Última Preventiva': '03/11/2026'
    },
    history: [
      { type: 'ATENÇÃO', time: 'Hoje, 19:20', msg: 'Vazão de Argônio/CO2 oscilando entre 12 e 15 L/min.' },
      { type: 'OK', time: 'Hoje, 14:00', msg: 'Início de Turno 02 — Parâmetros dentro da faixa.' }
    ]
  },
  {
    id: 'P-04', name: 'Prensa Hidráulica Schuler 800T', sector: 'Estamparia', status: 'FALHA',
    subtitle: 'Estampagem profunda de painéis laterais — Ala de Estamparia Pesada.',
    alertText: 'Queda abrupta de pressão no circuito hidráulico secundário e vibração elevada.',
    temp: '88°C', tempLimit: 'Limite nominal: 65 °C', oee: '54%', vibration: '6.8', vibrationUnit: '6.8 mm/s',
    current: '112.0 A', cycles: '310.500',
    specs: {
      'Fabricante / Modelo': 'Schuler Pressen SMG 800T',
      'Carga Útil Máxima': '800 Toneladas / Mesa 3.200 mm',
      'Controlador IHM': 'Siemens S7-1500F Fail-Safe',
      'Ferramenta / Processo': 'Bloco Hidráulico Rexroth Dual-Valve',
      'Protocolo IoT': 'OPC-UA / Cortina NR-12 Integrada',
      'Última Preventiva': '28/09/2026'
    },
    history: [
      { type: 'FALHA', time: 'Hoje, 19:35', msg: 'Queda de pressão (<140 bar) no bloco distribuidor B. OS aberta.' },
      { type: 'ATENÇÃO', time: 'Hoje, 17:50', msg: 'Vibração acima de 5.5 mm/s registrada no mancai principal.' }
    ]
  },
  {
    id: 'R-05', name: 'Robô Solda Ponto FANUC R-2000iC', sector: 'Solda Ponto', status: 'OK',
    subtitle: 'Célula redundante de ponteamento estrutural — Linha Automotiva A.',
    alertText: 'Operando dentro dos parâmetros ideais.',
    temp: '58°C', tempLimit: 'Limite nominal: 80 °C', oee: '94.8%', vibration: '1.4', vibrationUnit: '1.4 mm/s',
    current: '41.0 A', cycles: '87.120',
    specs: {
      'Fabricante / Modelo': 'FANUC R-2000iC/210F',
      'Carga Útil Máxima': '210 kg / Alcance 2.655 mm',
      'Controlador IHM': 'R-30iB Plus',
      'Ferramenta / Processo': 'Pinça Obara Servo-Pneumática',
      'Protocolo IoT': 'EtherNet/IP / MQTT Broker Planta 01',
      'Última Preventiva': '15/11/2026'
    },
    history: [
      { type: 'OK', time: 'Hoje, 19:45', msg: 'Absorvendo lote #442 redirecionado da célula R-01.' },
      { type: 'OK', time: 'Hoje, 14:00', msg: 'Auto-diagnóstico de turno aprovado 100%.' }
    ]
  },
  {
    id: 'PT-02', name: 'Cabine Pintura Eletrostática Dürr', sector: 'Pintura', status: 'OK',
    subtitle: 'Aplicação automatizada de primer anticorrosivo — Linha Acabamento.',
    alertText: 'Pressão positiva da cabine e exaustão estabilizadas.',
    temp: '26°C', tempLimit: 'Limite nominal: 30 °C', oee: '91.5%', vibration: '0.9', vibrationUnit: '0.9 mm/s',
    current: '24.3 A', cycles: '54.300',
    specs: {
      'Fabricante / Modelo': 'Dürr Systems EcoRP E043i',
      'Carga Útil Máxima': 'Atomizador Rotativo EcoBell3',
      'Controlador IHM': 'EcoRCMP2 Process Control',
      'Ferramenta / Processo': 'Sistema Eletrostático 90kV',
      'Protocolo IoT': 'PROFINET / MQTT Broker Planta 01',
      'Última Preventiva': '01/11/2026'
    },
    history: [
      { type: 'OK', time: 'Hoje, 18:00', msg: 'Umidade relativa em 58% e fluxo laminar estável.' }
    ]
  },
  {
    id: 'R-08', name: 'Robô Solda MIG Yaskawa Motoman', sector: 'Solda MIG', status: 'ATENCAO',
    subtitle: 'Subconjunto de suspensão dianteira — Célula C.',
    alertText: 'Contador atingiu 96.6% da vida útil preventiva do redutor do eixo 3.',
    temp: '71°C', tempLimit: 'Limite nominal: 80 °C', oee: '85.4%', vibration: '2.7', vibrationUnit: '2.7 mm/s',
    current: '33.8 A', cycles: '144.900',
    specs: {
      'Fabricante / Modelo': 'Yaskawa Motoman AR2010',
      'Carga Útil Máxima': '12 kg / Alcance 2.010 mm',
      'Controlador IHM': 'YRC1000',
      'Ferramenta / Processo': 'Fonte Binzel iROB 500',
      'Protocolo IoT': 'OPC-UA / MQTT Broker Planta 01',
      'Última Preventiva': '25/09/2026'
    },
    history: [
      { type: 'ATENÇÃO', time: 'Hoje, 16:40', msg: 'Preventiva do redutor J3 recomendada nas próximas 5.000 ciclos.' }
    ]
  }
];

const STATUS_UI = {
  FALHA: {
    border: 'border-red-300', badgeBg: 'bg-red-50 text-red-700 border-red-200', badgeText: '● FALHA',
    alertBox: 'bg-red-50/70 border-red-100 text-red-700', tempColor: 'text-red-600',
    osBtn: 'bg-[#b91c1c] hover:bg-red-800 text-white', histIcon: ['bg-red-100 text-red-600', '✕', 'text-red-700']
  },
  ATENCAO: {
    border: 'border-amber-300', badgeBg: 'bg-amber-50 text-amber-700 border-amber-200', badgeText: '● ATENÇÃO',
    alertBox: 'bg-amber-50/70 border-amber-100 text-amber-800', tempColor: 'text-amber-600',
    osBtn: 'bg-blue-600 hover:bg-blue-700 text-white', histIcon: ['bg-amber-100 text-amber-600', '!', 'text-amber-700']
  },
  OK: {
    border: 'border-slate-200', badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200', badgeText: '● OK',
    alertBox: 'bg-slate-50 border-slate-100 text-slate-600', tempColor: 'text-slate-900',
    osBtn: 'bg-blue-600 hover:bg-blue-700 text-white', histIcon: ['bg-emerald-100 text-emerald-600', '✓', 'text-emerald-700']
  }
};

const MODES = {
  tech: {
    bodyClass: 'tech-mode',
    techBtn: 'bg-[#f59e0b] text-slate-950 font-bold shadow',
    engBtn: 'text-slate-300 hover:text-white font-semibold',
    title: 'Visão: Técnico de Manutenção (Tablet Chão de Fábrica)',
    desc: 'Controles ampliados para toque (touch-friendly), alertas críticos em destaque e acesso direto à Ordem de Serviço.',
    iconClass: 'bg-amber-100 text-amber-700'
  },
  eng: {
    bodyClass: 'eng-mode',
    techBtn: 'text-slate-300 hover:text-white font-semibold',
    engBtn: 'bg-blue-600 text-white font-bold shadow',
    title: 'Visão: Engenheiro de Produção & Confiabilidade (Gestão)',
    desc: 'Visualização analítica compacta focada em OEE, indicadores preditivos, histórico de falhas e diretrizes de turno.',
    iconClass: 'bg-blue-100 text-blue-700'
  }
};

const activeOrders = [{
  code: 'OS-2026-089', assetId: 'P-04', assetName: '[P-04] Prensa Hidráulica Schuler 800T',
  priority: 'Critica', priorityLabel: 'Crítica (Linha Parada)',
  description: 'Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.',
  requester: 'Marcos Oliveira (Mat. 3104)', time: 'Hoje, 19:35'
}];

const boardNotices = [
  {
    category: 'Decisão de Engenharia',
    title: 'Redirecionamento Temporário de Lote — Célula R-01 para R-05',
    body: 'Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço.',
    author: 'Eng. Rodrigo Rabenhorst', time: 'Hoje, 19:45'
  },
  {
    category: 'Segurança / NR-12',
    title: 'Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)',
    body: 'Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno.',
    author: 'Segurança do Trabalho', time: 'Hoje, 14:00'
  }
];

let statusFilter = 'ALL';
let selectedAssetId = 'R-01';

// =========================================================
// NAVEGAÇÃO E MODO
// =========================================================
function switchTab(tab) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.toggle('hidden', el.id !== `tab-${tab}`));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.dataset.tab === String(tab);
    btn.classList.toggle('bg-blue-600', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('shadow', active);
    btn.classList.toggle('text-slate-300', !active);
    btn.classList.toggle('hover:bg-slate-800/80', !active);
  });
  if (Number(tab) === 2) renderAssetDetail(selectedAssetId);
}

function setMode(mode) {
  const cfg = MODES[mode];
  document.body.classList.remove('tech-mode', 'eng-mode');
  document.body.classList.add(cfg.bodyClass);
  $('btnModeTech').className = `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition ${cfg.techBtn}`;
  $('btnModeEng').className = `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition ${cfg.engBtn}`;
  $('visionTitle').textContent = cfg.title;
  $('visionDesc').textContent = cfg.desc;
  $('visionIconBox').className = `w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${cfg.iconClass}`;
}

function showToast(msg) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

// =========================================================
// RENDERIZAÇÃO DE COMPONENTES
// =========================================================
function renderAssetsGrid() {
  const search = $('searchInput').value.toLowerCase();
  const sector = $('sectorFilter').value;

  const filtered = assetsData.filter(a =>
    (a.id.toLowerCase().includes(search) || a.name.toLowerCase().includes(search) || a.sector.toLowerCase().includes(search)) &&
    (sector === 'ALL' || a.sector === sector) &&
    (statusFilter === 'ALL' || a.status === statusFilter)
  );

  $('assetsGrid').innerHTML = filtered.length ? filtered.map(a => {
    const st = STATUS_UI[a.status];
    return `
      <div class="bg-white border ${st.border} rounded-xl p-4 shadow-sm flex flex-col justify-between transition hover:shadow-md">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="font-mono-code px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">${a.id}</span>
            <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${st.badgeBg}">${st.badgeText}</span>
          </div>
          <h3 class="text-sm font-bold text-slate-900">${a.name}</h3>
          <p class="text-xs text-slate-500 mb-3">Setor: ${a.sector}</p>
          <div class="p-2.5 rounded-lg border text-xs mb-3.5 min-h-[54px] flex items-center ${st.alertBox}">${a.alertText}</div>
          <div class="grid grid-cols-3 divide-x divide-slate-200 border border-slate-200 rounded-lg py-2 text-center mb-3.5 bg-slate-50/50">
            <div><span class="block text-[10px] font-bold text-slate-400">TEMP.</span><span class="text-xs font-extrabold ${st.tempColor}">${a.temp}</span></div>
            <div><span class="block text-[10px] font-bold text-slate-400">OEE</span><span class="text-xs font-extrabold text-slate-800">${a.oee}</span></div>
            <div><span class="block text-[10px] font-bold text-slate-400">VIBRAÇÃO</span><span class="text-xs font-extrabold text-slate-800">${a.vibration}</span></div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button data-inspect="${a.id}" class="touch-target px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 transition">
            <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
            Detalhes
          </button>
          <button data-open-os="${a.id}" class="touch-target px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${st.osBtn}">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
            Abrir OS
          </button>
        </div>
      </div>`;
  }).join('') : `<div class="col-span-full bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">Nenhum equipamento encontrado para os filtros aplicados.</div>`;
}

function renderAssetDetail(id) {
  selectedAssetId = id;
  $('assetDetailSelect').value = id;
  const a = assetsData.find(item => item.id === id) || assetsData[0];
  const st = STATUS_UI[a.status];

  const metrics = [
    ['🌡️ TEMPERATURA', a.temp.replace('°C', ' °C'), a.tempLimit, st.tempColor],
    ['⚡ CORRENTE ELÉTRICA', a.current, 'Trifásico 380V', 'text-slate-900'],
    ['🔄 CICLOS OPERADOS', a.cycles, 'Revisão a cada 150k', 'text-slate-900'],
    ['〰️ VIBRAÇÃO EIXO', a.vibrationUnit, 'ISO 10816-3', 'text-slate-900']
  ];

  $('assetDetailContainer').innerHTML = `
    <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-xl bg-[#0b132b] text-blue-400 flex items-center justify-center shrink-0 shadow">
            <svg class="w-9 h-9" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <span class="font-mono-code px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-bold">${a.id}</span>
              <span class="px-2.5 py-0.5 rounded-full border text-xs font-bold ${st.badgeBg}">${st.badgeText.replace('● ', '')}</span>
              <span class="px-2.5 py-0.5 rounded bg-slate-100 text-slate-600 text-xs font-medium">Setor: ${a.sector}</span>
            </div>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${a.name}</h2>
            <p class="text-xs text-slate-500 mt-0.5">${a.subtitle}</p>
          </div>
        </div>
        <button data-open-os="${a.id}" class="touch-target px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow transition shrink-0">
          Abrir Ordem de Serviço para este Ativo
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
        ${metrics.map(([label, val, sub, color]) => `
          <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/40">
            <span class="text-[11px] font-bold text-slate-500 uppercase">${label}</span>
            <p class="text-2xl font-extrabold ${color} mt-1">${val}</p>
            <span class="text-[11px] text-slate-400">${sub}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h3 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2"><span class="text-blue-600">📋</span> Especificações Técnicas do Equipamento</h3>
        <table class="w-full text-xs text-left border-collapse">
          <thead><tr class="bg-slate-50 border-y border-slate-200 text-[11px] text-slate-500 uppercase"><th class="py-2.5 px-3 font-bold">Parâmetro Técnico</th><th class="py-2.5 px-3 font-bold">Especificação</th></tr></thead>
          <tbody class="divide-y divide-slate-100">
            ${Object.entries(a.specs).map(([k, v]) => `<tr><td class="py-2.5 px-3 text-slate-500">${k}</td><td class="py-2.5 px-3 font-semibold text-slate-900">${v}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h3 class="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2"><span class="text-amber-500">🕒</span> Histórico de Alertas e Telemetria IoT</h3>
        <div>
          ${a.history.map(h => {
            const key = h.type === 'ATENÇÃO' ? 'ATENCAO' : h.type;
            const [bg, symbol, txt] = STATUS_UI[key].histIcon;
            return `
              <div class="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0">
                <span class="mt-0.5 shrink-0 w-6 h-6 rounded-full ${bg} flex items-center justify-center text-xs font-bold">${symbol}</span>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold uppercase ${txt}">${h.type}</span>
                    <span class="font-mono-code text-[11px] text-slate-400">${h.time}</span>
                  </div>
                  <p class="text-xs text-slate-700 mt-0.5">${h.msg}</p>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
}

function renderActiveOrders() {
  $('osActiveCount').textContent = `${activeOrders.length} ativa(s)`;
  $('badgeOS').textContent = activeOrders.length;
  const pStyles = {
    Critica: 'bg-red-50 text-red-700 border-red-200',
    Alta: 'bg-amber-50 text-amber-700 border-amber-200',
    Media: 'bg-blue-50 text-blue-700 border-blue-200'
  };

  $('osListContainer').innerHTML = activeOrders.map(os => `
    <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/40 space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="font-mono-code px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">${os.code}</span>
        <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${pStyles[os.priority]}">${os.priorityLabel}</span>
      </div>
      <h4 class="text-xs sm:text-sm font-bold text-slate-900">${os.assetName}</h4>
      <p class="text-xs text-slate-600 leading-relaxed">${os.description}</p>
      <div class="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
        <span>Solicitante: <strong class="font-medium text-slate-700">${os.requester}</strong></span>
        <span class="font-mono-code">${os.time}</span>
      </div>
    </div>`).join('');
}

function renderNotices() {
  $('noticesList').innerHTML = boardNotices.map(n => {
    const badge = n.category.includes('Segurança') ? 'bg-amber-100 text-amber-800 border-amber-200'
      : n.category.includes('Manutenção') ? 'bg-purple-100 text-purple-800 border-purple-200'
      : 'bg-blue-100 text-blue-800 border-blue-200';
    return `
      <article class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${badge}">${n.category}</span>
          <span class="font-mono-code text-xs text-slate-400">${n.time}</span>
        </div>
        <h4 class="text-sm sm:text-base font-bold text-slate-900">${n.title}</h4>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${n.body}</p>
        <div class="pt-2 text-xs text-slate-500">@ Publicado por: <strong class="text-slate-800">${n.author}</strong></div>
      </article>`;
  }).join('');
}

// =========================================================
// AÇÕES E EVENTOS CENTRALIZADOS
// =========================================================
const OS_FIELDS = ['osAsset', 'osPriority', 'osRequester', 'osDescription'];

function clearOSForm() {
  OS_FIELDS.forEach(id => $(id).value = '');
}

function init() {
  assetsData.forEach(a => {
    const label = `[${a.id}] ${a.name}`;
    $('assetDetailSelect').add(new Option(label, a.id));
    $('osAsset').add(new Option(label, a.id));
  });

  // Delegação de cliques global
  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    if (btn.dataset.tab) switchTab(btn.dataset.tab);
    if (btn.dataset.mode) setMode(btn.dataset.mode);
    if (btn.dataset.inspect) { switchTab(2); renderAssetDetail(btn.dataset.inspect); }
    if (btn.dataset.openOs) {
      switchTab(3);
      $('osAsset').value = btn.dataset.openOs;
      const asset = assetsData.find(a => a.id === btn.dataset.openOs);
      if (asset?.status === 'FALHA') $('osPriority').value = 'Critica';
    }
    if (btn.dataset.status) {
      statusFilter = btn.dataset.status;
      document.querySelectorAll('.status-filter-btn').forEach(b => b.classList.remove('bg-slate-900', 'text-white'));
      btn.classList.add('bg-slate-900', 'text-white');
      renderAssetsGrid();
    }
    if (btn.id === 'btnResetFilters') {
      $('searchInput').value = '';
      $('sectorFilter').value = 'ALL';
      document.querySelector('[data-status="ALL"]').click();
    }
    if (btn.id === 'btnSaveDraft') {
      const draft = Object.fromEntries(OS_FIELDS.map(id => [id, $(id).value]));
      localStorage.setItem('ihm_os_draft', JSON.stringify(draft));
      showToast('💾 Rascunho salvo localmente no navegador.');
    }
    if (btn.id === 'btnClearOS') clearOSForm();
  });

  $('searchInput').addEventListener('input', renderAssetsGrid);
  $('sectorFilter').addEventListener('change', renderAssetsGrid);
  $('assetDetailSelect').addEventListener('change', e => renderAssetDetail(e.target.value));

  $('osForm').addEventListener('submit', e => {
    e.preventDefault();
    const asset = assetsData.find(a => a.id === $('osAsset').value);
    const pSel = $('osPriority');
    const code = `OS-2026-${String(89 + activeOrders.length).padStart(3, '0')}`;

    activeOrders.unshift({
      code, assetId: asset.id, assetName: `[${asset.id}] ${asset.name}`,
      priority: pSel.value, priorityLabel: pSel.options[pSel.selectedIndex].text,
      description: $('osDescription').value, requester: $('osRequester').value, time: 'Agora'
    });

    localStorage.removeItem('ihm_os_draft');
    renderActiveOrders();
    clearOSForm();
    showToast(`✅ Ordem de Serviço ${code} emitida com sucesso!`);
  });

  $('boardForm').addEventListener('submit', e => {
    e.preventDefault();
    boardNotices.unshift({
      category: $('noticeCategory').value, title: $('noticeTitle').value,
      body: $('noticeBody').value, author: $('noticeAuthor').value, time: 'Agora'
    });
    e.target.reset();
    renderNotices();
    showToast('📡 Comunicado publicado no mural da planta!');
  });

  // Carregar rascunho e renderizar telas iniciais
  const draft = JSON.parse(localStorage.getItem('ihm_os_draft') || '{}');
  OS_FIELDS.forEach(id => { if (draft[id]) $(id).value = draft[id]; });

  renderAssetsGrid();
  renderAssetDetail('R-01');
  renderActiveOrders();
  renderNotices();
}

init();