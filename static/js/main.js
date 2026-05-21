// ===== Data =====

const docbenchLang = {
  models: [
    { name: 'MinerU2.5', type: 'Pipeline' },
    { name: 'Dolphin-1.5', type: 'Pipeline' },
    { name: 'MonkeyOCR-1.2B', type: 'Pipeline' },
    { name: 'MonkeyOCR-3B', type: 'Pipeline' },
    { name: 'PaddleOCR-VL', type: 'Pipeline' },
    { name: 'POINTS-Reader', type: 'Expert' },
    { name: 'DeepSeek-OCR', type: 'Expert' },
    { name: 'dots.ocr', type: 'Expert' },
    { name: 'InternVL3.5-38B', type: 'General' },
    { name: 'Qwen2.5-VL-72B', type: 'General' },
    { name: 'Qwen3-VL-32B', type: 'General' },
    { name: 'GPT-4o', type: 'General' },
    { name: 'Gemini2.5-Pro', type: 'General' },
  ],
  langs: ['EN','FIL','ID','KM','LO','MS','MY','PT','TH','VI','ZH','Avg'],
  rows: [
    [0.187,0.106,0.194,0.693,0.730,0.213,0.520,0.209,0.592,0.278,0.218,0.358],
    [0.156,0.089,0.166,0.689,0.736,0.165,0.479,0.150,0.549,0.167,0.204,0.323],
    [0.128,0.094,0.212,0.668,0.697,0.209,0.468,0.207,0.574,0.457,0.162,0.352],
    [0.135,0.092,0.171,0.659,0.688,0.159,0.488,0.157,0.578,0.370,0.151,0.331],
    [0.108,0.065,0.099,0.634,0.648,0.087,0.456,0.107,0.133,0.148,0.131,0.238],
    [0.121,0.046,0.092,0.845,0.815,0.075,0.755,0.115,0.709,0.184,0.170,0.357],
    [0.197,0.073,0.113,0.673,0.252,0.133,0.499,0.151,0.329,0.216,0.172,0.255],
    [0.144,0.065,0.116,0.311,0.386,0.096,0.313,0.121,0.158,0.152,0.181,0.186],
    [0.416,0.450,0.483,0.734,0.752,0.503,0.618,0.521,0.695,0.587,0.675,0.585],
    [0.159,0.080,0.115,0.783,0.612,0.091,0.579,0.149,0.112,0.122,0.188,0.272],
    [0.133,0.067,0.098,0.727,0.406,0.085,0.479,0.099,0.114,0.107,0.160,0.225],
    [0.197,0.097,0.189,0.611,0.610,0.162,0.423,0.235,0.218,0.244,0.461,0.313],
    [0.154,0.083,0.124,0.278,0.195,0.122,0.214,0.134,0.107,0.132,0.203,0.159],
  ]
};

const docbenchPage = {
  models: docbenchLang.models,
  pages: ['Academic','Book','Exam','Magazine','Newspaper','Note','Report','Slide','Textbook','Avg'],
  rows: [
    [0.301,0.348,0.369,0.301,0.446,0.289,0.335,0.303,0.360,0.339],
    [0.235,0.304,0.377,0.221,0.158,0.319,0.281,0.297,0.285,0.275],
    [0.272,0.348,0.391,0.340,0.291,0.353,0.340,0.328,0.349,0.335],
    [0.245,0.325,0.371,0.478,0.232,0.361,0.314,0.315,0.326,0.330],
    [0.156,0.205,0.265,0.148,0.119,0.255,0.214,0.204,0.217,0.198],
    [0.240,0.329,0.328,0.208,0.318,0.374,0.318,0.289,0.317,0.302],
    [0.194,0.269,0.253,0.200,0.313,0.324,0.219,0.221,0.268,0.251],
    [0.141,0.160,0.206,0.204,0.192,0.250,0.169,0.195,0.198,0.190],
    [0.604,0.586,0.549,0.641,0.720,0.519,0.598,0.427,0.525,0.574],
    [0.195,0.229,0.254,0.180,0.211,0.308,0.242,0.252,0.255,0.236],
    [0.163,0.175,0.243,0.144,0.212,0.330,0.202,0.225,0.220,0.213],
    [0.283,0.333,0.249,0.273,0.436,0.269,0.299,0.184,0.276,0.289],
    [0.143,0.162,0.217,0.123,0.116,0.099,0.145,0.278,0.146,0.159],
  ]
};

const vqaData = {
  models: [
    { name: 'GPT-4o', type: 'Closed' },
    { name: 'Gemini2.5-Pro', type: 'Closed' },
    { name: 'Qwen2.5-VL-72B', type: 'Open' },
    { name: 'Qwen3-VL-32B', type: 'Open' },
    { name: 'InternVL3-78B', type: 'Open' },
    { name: 'InternVL3.5-38B', type: 'Open' },
    { name: 'MiniCPM-V-4.5', type: 'Open' },
    { name: 'MiniCPM-V-2.6', type: 'Open' },
    { name: 'Ovis2-34B', type: 'Open' },
    { name: 'DeepSeek-VL2-27B', type: 'Open' },
    { name: 'DeepSeek-VL2-3B', type: 'Open' },
    { name: 'LLaVA-OV-1.5-8B', type: 'Open' },
  ],
  langs: ['EN','ZH','ID','PT','MS','VI','TH','FIL','LO','KM','MY','Avg'],
  rows: [
    [60.97,42.80,49.02,31.43,30.09,25.76,28.57,21.84,19.68,16.92,14.25,35.49],
    [69.14,56.40,47.98,33.95,29.44,26.46,29.89,20.10,27.49,28.92,25.70,39.49],
    [71.09,57.80,49.28,35.29,30.41,26.23,24.06,20.35,18.06,12.00,8.66,37.43],
    [71.69,64.40,49.67,37.82,32.58,28.81,28.48,24.07,22.64,15.69,11.73,40.14],
    [58.35,47.40,42.50,30.42,27.16,22.13,17.48,18.11,11.59,10.46,5.59,30.94],
    [60.67,51.40,46.28,32.44,29.87,26.93,16.73,21.84,12.67,10.77,9.22,33.38],
    [63.30,51.40,44.72,30.76,25.97,21.08,12.78,18.86,11.59,9.23,5.87,31.40],
    [58.28,41.80,35.72,26.55,23.38,15.22,8.93,13.90,5.39,6.15,1.40,26.16],
    [67.27,52.40,47.20,33.78,31.28,25.29,17.11,19.35,12.40,11.38,6.98,34.63],
    [54.76,47.40,39.77,24.87,22.51,15.81,11.75,14.89,3.23,4.00,1.68,26.41],
    [54.31,39.40,30.77,23.87,18.29,12.18,8.18,10.92,2.70,1.54,1.68,23.01],
    [64.42,39.40,40.42,28.07,26.95,20.37,11.09,18.11,12.67,8.00,5.31,29.88],
  ]
};

// ===== Color helpers =====

function nedColor(v) {
  // NED: 0=best(teal/green), 1=worst(warm red) — more distinct palette
  const t = Math.min(1, Math.max(0, v));
  if (t < 0.25) {
    // 0→0.25: deep teal to green
    const s = t / 0.25;
    const r = Math.round(20 + s * (74 - 20));
    const g = Math.round(184 + s * (222 - 184));
    const b = Math.round(166 - s * (166 - 128));
    return `rgb(${r},${g},${b})`;
  } else if (t < 0.55) {
    // 0.25→0.55: green to amber
    const s = (t - 0.25) / 0.30;
    const r = Math.round(74 + s * (251 - 74));
    const g = Math.round(222 - s * (222 - 191));
    const b = Math.round(128 - s * (128 - 36));
    return `rgb(${r},${g},${b})`;
  } else {
    // 0.55→1: amber to deep red
    const s = (t - 0.55) / 0.45;
    const r = Math.round(251 - s * (251 - 185));
    const g = Math.round(191 - s * (191 - 28));
    const b = Math.round(36 - s * (36 - 26));
    return `rgb(${r},${g},${b})`;
  }
}

function accColor(v) {
  // Accuracy: 0=light, 100=blue
  const t = Math.min(1, Math.max(0, v / 100));
  const r = Math.round(239 - t * (239 - 37));
  const g = Math.round(246 - t * (246 - 99));
  const b = Math.round(255 - t * (255 - 235));
  return `rgb(${r},${g},${b})`;
}

function textColor(bg, v, max) {
  return v / max > 0.55 ? '#fff' : '#1e293b';
}

// ===== Heatmap builder =====

function buildHeatmap(tableId, data, cols, isNed) {
  const table = document.getElementById(tableId);
  if (!table) return;

  // Sort rows by Avg column: NED ascending (best=low first), Acc descending (best=high first)
  const avgIdx = cols.length - 1;
  const modelRows = data.models.map((m, i) => ({ model: m, row: data.rows[i] }));
  modelRows.sort((a, b) => isNed
    ? a.row[avgIdx] - b.row[avgIdx]   // NED: low=good → best at top
    : b.row[avgIdx] - a.row[avgIdx]   // Acc: high=good → best at top
  );

  // Find best per column after sort
  const best = cols.map((_, ci) => {
    const vals = modelRows.map(r => r.row[ci]);
    return isNed ? Math.min(...vals) : Math.max(...vals);
  });

  // Header
  const thead = table.createTHead();
  const hr = thead.insertRow();
  const th0 = document.createElement('th');
  th0.className = 'row-header';
  th0.textContent = 'Model';
  hr.appendChild(th0);
  const th1 = document.createElement('th');
  th1.className = 'row-header type-label';
  th1.textContent = 'Type';
  hr.appendChild(th1);
  cols.forEach(c => {
    const th = document.createElement('th');
    th.textContent = c;
    hr.appendChild(th);
  });

  // Body
  const tbody = table.createTBody();
  modelRows.forEach(({ model: m, row }, ri) => {
    const tr = tbody.insertRow();
    const td0 = tr.insertCell();
    td0.className = 'row-label';
    td0.textContent = m.name;
    const td1 = tr.insertCell();
    td1.className = 'type-label';
    td1.textContent = m.type;

    row.forEach((v, ci) => {
      const td = tr.insertCell();
      const isBest = Math.abs(v - best[ci]) < 0.0001;
      const bg = isNed ? nedColor(v) : accColor(v);
      td.style.background = bg;
      td.style.color = isNed
        ? (v > 0.5 ? '#fff' : '#1e293b')
        : (v > 55 ? '#fff' : '#1e293b');
      td.textContent = isNed ? v.toFixed(3) : v.toFixed(1) + '%';
      if (isBest) td.classList.add('best');
    });
  });
}

// ===== Tab switching =====

function initTabs() {
  document.querySelectorAll('.tab-bar').forEach(bar => {
    bar.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.group;
        const target = btn.dataset.tab;
        bar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p => {
          p.classList.toggle('active', p.dataset.tab === target);
        });
      });
    });
  });
}

// ===== Stat counters =====

function animateCounter(el) {
  const target = parseInt(el.dataset.target.replace(/,/g, ''), 10);
  const duration = 1400;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.round(ease * target);
    el.textContent = val.toLocaleString();
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-number[data-target]').forEach(el => obs.observe(el));
}

// ===== VQA Bar Chart =====

function buildVQABar() {
  const ctx = document.getElementById('vqaBarChart');
  if (!ctx) return;
  const avgs = vqaData.models.map((m, i) => ({ name: m.name, type: m.type, avg: vqaData.rows[i][11] }));
  avgs.sort((a, b) => b.avg - a.avg);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: avgs.map(m => m.name),
      datasets: [{
        data: avgs.map(m => m.avg),
        backgroundColor: avgs.map(m => m.type === 'Closed' ? '#7c3aed' : '#2563eb'),
        borderRadius: 6,
        borderSkipped: false,
        barPercentage: 0.5,
        categoryPercentage: 0.92,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.raw.toFixed(2)}% avg accuracy` }
        }
      },
      scales: {
        x: {
          min: 0, max: 50,
          title: { display: true, text: 'Accuracy (%)' },
          grid: { color: '#f1f5f9' }
        },
        y: {
          grid: { display: false },
          ticks: { font: { size: 12 } }
        }
      },
    }
  });
}

// ===== VQA Radar Chart =====

function buildVQARadar() {
  const ctx = document.getElementById('vqaRadarChart');
  if (!ctx) return;
  const langs = vqaData.langs.slice(0, 11);
  // Show top 4 models for clarity
  const topModels = [
    { idx: 3, name: 'Qwen3-VL-32B', color: '#2563eb' },
    { idx: 1, name: 'Gemini2.5-Pro', color: '#7c3aed' },
    { idx: 0, name: 'GPT-4o', color: '#f59e0b' },
    { idx: 10, name: 'DeepSeek-VL2-3B', color: '#94a3b8' },
  ];

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: langs,
      datasets: topModels.map(m => ({
        label: m.name,
        data: vqaData.rows[m.idx].slice(0, 11),
        borderColor: m.color,
        backgroundColor: m.color + '18',
        borderWidth: 2,
        pointRadius: 3,
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12 } }
      },
      scales: {
        r: {
          min: 0, max: 80,
          ticks: { stepSize: 20, font: { size: 10 } },
          pointLabels: { font: { size: 11 } },
          grid: { color: '#e2e8f0' }
        }
      }
    }
  });
}

// ===== DocBench Page Type Bar =====

function buildDocBenchBar() {
  const ctx = document.getElementById('docBenchPageBar');
  if (!ctx) return;
  const pages = docbenchPage.pages.slice(0, 9);
  // Avg NED per page type across all models
  const avgPerPage = pages.map((p, ci) => {
    const vals = docbenchPage.rows.map(r => r[ci]);
    return { label: p, val: vals.reduce((a, b) => a + b, 0) / vals.length };
  });
  // Sort low→high (easiest first, hardest last)
  avgPerPage.sort((a, b) => a.val - b.val);

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: avgPerPage.map(d => d.label),
      datasets: [{
        label: 'Avg NED↓',
        data: avgPerPage.map(d => d.val),
        backgroundColor: avgPerPage.map(d => nedColor(d.val)),
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => ` NED: ${ctx.raw.toFixed(3)}` }
        }
      },
      layout: { padding: { left: 20, right: 20 } },
      scales: {
        y: {
          min: 0, max: 0.7,
          title: { display: true, text: 'NED↓ (lower = better)' },
          grid: { color: '#f1f5f9' }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 12 } }
        }
      }
    }
  });
}

// ===== BibTeX copy =====

function initBibtex() {
  const btn = document.getElementById('copyBibtex');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const text = document.getElementById('bibtexContent').textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
    });
  });
}

// ===== Case Studies filter =====

function initSectionFilter(filterContainerId, galleryId) {
  const container = document.getElementById(filterContainerId);
  const gallery   = document.getElementById(galleryId);
  if (!container || !gallery) return;
  const btns  = container.querySelectorAll('.cases-filter-btn');
  const items = gallery.querySelectorAll('.case-item');

  function applyFilter(lang) {
    items.forEach(item => {
      item.classList.toggle('hidden', item.dataset.lang !== lang);
    });
  }

  // Apply initial active button filter on load
  const initialActive = container.querySelector('.cases-filter-btn.active');
  if (initialActive) applyFilter(initialActive.dataset.lang);

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.lang);
    });
  });
}

function initCasesFilter() {
  initSectionFilter('docbenchFilter', 'docbenchGallery');
  initSectionFilter('casesFilter',    'casesGallery');
}

// ===== Init =====

document.addEventListener('DOMContentLoaded', () => {
  buildHeatmap('heatmapLang', docbenchLang, docbenchLang.langs, true);
  buildHeatmap('heatmapAcc', vqaData, vqaData.langs, false);
  initTabs();
  initCounters();
  buildVQABar();
  buildVQARadar();
  buildDocBenchBar();
  initBibtex();
  initCasesFilter();
});
