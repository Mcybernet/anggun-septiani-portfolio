/* Anggun Septiani — portfolio interactions */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Editable illustrative project data ---------- */
/* Sample/dummy only — no confidential company or client information. */
const projects = {
  'financial-report': {
    code: 'FIN / 01',
    category: 'Financial Report',
    title: 'Laporan Keuangan Ringkas',
    summary: 'Contoh penyusunan laporan keuangan dengan data dummy untuk menunjukkan kerapian format, ringkasan, dan penyajian angka.',
    points: [
      'Mengumpulkan transaksi contoh ke dalam satu ringkasan.',
      'Memisahkan pendapatan, biaya, dan laba bersih.',
      'Merapikan format laporan agar mudah dibaca reviewer.'
    ],
    meta: [
      ['Periode', 'Januari — Maret (contoh)'],
      ['Sumber data', 'Data dummy / ilustratif'],
      ['Output', 'Ringkasan pendapatan, biaya, laba bersih']
    ]
  },
  'excel-data': {
    code: 'DATA / 02',
    category: 'Excel Data Management',
    title: 'Rekap & Validasi Data',
    summary: 'Simulasi alur input data, pengecekan kelengkapan isian, dan rekap spreadsheet memakai angka ilustratif.',
    points: [
      'Memasukkan data contoh ke baris-baris tabel.',
      'Memeriksa kesesuaian antara data asal dan rekap.',
      'Menghitung total dengan formula =SUM(E2:E8).'
    ],
    meta: [
      ['Formula', '=SUM(E2:E8)'],
      ['Total contoh', '5.990.000'],
      ['Fokus', 'Akurasi & kerapian data']
    ]
  },
  'admin-docs': {
    code: 'DOC / 03',
    category: 'Administrative Documentation',
    title: 'Arsip Dokumen Administrasi',
    summary: 'Contoh pengelolaan berkas administrasi: penyiapan surat, pengecekan lampiran, dan penataan arsip.',
    points: [
      'Mengumpulkan surat dan dokumen pendukung contoh.',
      'Memeriksa kelengkapan sebelum berkas disimpan.',
      'Menata arsip agar mudah ditemukan kembali.'
    ],
    meta: [
      ['Jenis berkas', 'Surat & dokumen pendukung'],
      ['Status contoh', 'Lengkap / tertata'],
      ['Fokus', 'Document control']
    ]
  },
  claims: {
    code: 'CLM / 04',
    category: 'Insurance Claims Administration',
    title: 'Kelengkapan Berkas Klaim',
    summary: 'Simulasi penyiapan dan pemeriksaan berkas klaim asuransi dengan data contoh, tanpa menyebut data pasien atau klien nyata.',
    points: [
      'Menyiapkan daftar dokumen yang dibutuhkan.',
      'Memeriksa kelengkapan berkas satu per satu.',
      'Menandai berkas siap untuk tahap berikutnya.'
    ],
    meta: [
      ['Jenis klaim', 'Contoh administrasi'],
      ['Pemeriksaan', 'Kelengkapan dokumen'],
      ['Fokus', 'Verifikasi & kerapian']
    ]
  }
};

/* ---------- AOS ---------- */
const aosElements = document.querySelectorAll('[data-aos]');

if (prefersReducedMotion || !window.AOS) {
  // AOS CSS hides [data-aos] elements; reveal them if AOS cannot run.
  aosElements.forEach((el) => el.classList.add('aos-animate'));
} else {
  window.AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
    delay: 0
  });
  document.fonts?.ready.then(() => window.AOS.refresh());
}

/* ---------- Header ---------- */
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Theme toggle ---------- */
/* Tema dipilih lebih awal di <head>; di sini hanya sinkronisasi label + tombol. */
const themeToggle = document.getElementById('theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

const applyTheme = (theme, persist) => {
  document.documentElement.dataset.theme = theme;
  themeColorMeta?.setAttribute('content', theme === 'dark' ? '#0C1826' : '#F5F9FD');
  themeToggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle?.setAttribute('aria-label', theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
  if (persist) {
    try { localStorage.setItem('anggun-theme', theme); } catch (error) { /* file:// bisa memblokir storage */ }
  }
};

applyTheme(document.documentElement.dataset.theme || 'light', false);

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
});

darkSchemeQuery.addEventListener?.('change', (event) => {
  let saved = null;
  try { saved = localStorage.getItem('anggun-theme'); } catch (error) { /* diabaikan */ }
  if (!saved) applyTheme(event.matches ? 'dark' : 'light', false);
});

/* ---------- Mobile menu ---------- */
const nav = document.getElementById('site-nav');
const menuToggle = document.querySelector('.menu-toggle');

const closeMenu = () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu');
};

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMenu();
});

/* ---------- Active navigation link ---------- */
const navLinks = [...nav.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean)
    .forEach((section) => sectionObserver.observe(section));
}

/* ---------- Contact form: open mail client with a composed message ---------- */
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subjectInput = String(data.get('subject') || '').trim();
  const message = String(data.get('message') || '').trim();
  const subject = subjectInput ? `Portofolio — ${subjectInput}` : `Portofolio — ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subjectInput}`,
    '',
    'Message:',
    message
  ].join('\n');

  status.textContent = 'Membuka aplikasi email… Pesan belum terkirim otomatis.';
  window.location.href = `mailto:sptianianggun@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* ---------- Count-up KPI figures ---------- */
const counters = document.querySelectorAll('.count-up[data-target]');
const formatNumber = (value) => new Intl.NumberFormat('id-ID').format(Math.round(value));

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  counters.forEach((el) => { el.textContent = formatNumber(Number(el.dataset.target) || 0); });
} else {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target) || 0;
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatNumber(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = formatNumber(target);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });
  counters.forEach((el) => counterObserver.observe(el));
}

/* ---------- Excel: three looping sheets ---------- */
/* Illustrative data only — no confidential company or client information. */
const excelSheets = [
  {
    formula: '=SUM(E2:E8)',
    formulaWidth: '11ch',
    header: ['No', 'Deskripsi', 'Debet', 'Kredit', 'Jumlah'],
    rows: [
      ['01', 'Administrasi', '1.250.000', '—', '1.250.000'],
      ['02', 'Validasi data', '875.000', '—', '875.000'],
      ['03', 'Dokumen', '640.000', '—', '640.000'],
      ['04', 'Klaim asuransi', '1.120.000', '—', '1.120.000'],
      ['05', 'Reporting', '930.000', '—', '930.000'],
      ['06', 'Arsip', '410.000', '—', '410.000'],
      ['07', 'Review', '765.000', '—', '765.000']
    ],
    total: '5.990.000',
    chart: ['45%', '70%', '55%', '85%', '65%']
  },
  {
    formula: '=SUM(C2:C8)-SUM(D2:D8)',
    formulaWidth: '22ch',
    header: ['No', 'Keterangan', 'Masuk', 'Keluar', 'Saldo'],
    rows: [
      ['01', 'Penerimaan jasa', '2.100.000', '—', '2.100.000'],
      ['02', 'Klaim asuransi', '1.875.000', '—', '3.975.000'],
      ['03', 'Biaya operasional', '—', '640.000', '3.335.000'],
      ['04', 'Administrasi', '—', '325.000', '3.010.000'],
      ['05', 'Dokumen & arsip', '—', '210.000', '2.800.000'],
      ['06', 'Penyesuaian', '2.015.000', '—', '4.815.000'],
      ['07', 'Koreksi akhir', '—', '1.240.000', '3.575.000']
    ],
    total: '3.575.000',
    chart: ['55%', '62%', '78%', '60%', '88%']
  },
  {
    formula: '=COUNTA(B2:B8)',
    formulaWidth: '14ch',
    header: ['No', 'Dokumen', 'Sumber', 'Status', 'Item'],
    rows: [
      ['01', 'Data pasien', 'DMS', 'Sesuai', '1'],
      ['02', 'Berkas klaim', 'Internal', 'Lengkap', '1'],
      ['03', 'Surat pendukung', 'Internal', 'Lengkap', '1'],
      ['04', 'Formulir input', 'DMS', 'Sesuai', '1'],
      ['05', 'Lampiran identitas', 'Arsip', 'Lengkap', '1'],
      ['06', 'Riwayat transaksi', 'Sistem', 'Sesuai', '1'],
      ['07', 'Catatan arsip', 'Internal', 'Tertata', '1']
    ],
    total: '7 item',
    chart: ['30%', '48%', '66%', '82%', '94%']
  }
];

const excelSheet = document.getElementById('excel-sheet');
const formulaText = document.getElementById('formula-text');
const excelTabs = [...document.querySelectorAll('.excel-tab')];
const chartBars = [...document.querySelectorAll('.excel-chart i')];
let activeSheet = 0;
let sheetTimer = null;

const renderExcelSheet = (index) => {
  const sheet = excelSheets[index];
  if (!sheet) return;
  activeSheet = index;

  excelTabs.forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  excelSheet.classList.remove('is-switching');
  void excelSheet.offsetWidth;
  excelSheet.classList.add('is-switching');

  const head = `<div class="excel-row excel-col-head"><span></span>${sheet.header.map((cell) => `<span>${cell}</span>`).join('')}</div>`;
  const body = sheet.rows.map((cells, rowIndex) => `<div class="excel-row type-row" style="--i:${rowIndex + 1}">${cells.map((cell) => `<span>${cell}</span>`).join('')}</div>`).join('');
  const total = `<div class="excel-row excel-total"><span>9</span><span></span><span>JUMLAH</span><span></span><span></span><span class="active-cell">${sheet.total}</span></div>`;
  excelSheet.innerHTML = head + body + total;

  formulaText.textContent = sheet.formula;
  formulaText.style.setProperty('--formula-width', sheet.formulaWidth);
  formulaText.style.animation = 'none';
  formulaText.style.animationDelay = '0s';
  void formulaText.offsetWidth;
  formulaText.style.animation = '';

  chartBars.forEach((bar, barIndex) => {
    bar.style.animation = 'none';
    bar.style.animationDelay = '0s';
    bar.style.setProperty('--h', sheet.chart[barIndex]);
    void bar.offsetWidth;
    bar.style.animation = '';
  });
};

const restartSheetTimer = () => {
  if (prefersReducedMotion) return;
  if (sheetTimer) window.clearInterval(sheetTimer);
  sheetTimer = window.setInterval(() => renderExcelSheet((activeSheet + 1) % excelSheets.length), 5200);
};

excelTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    renderExcelSheet(Number(tab.dataset.sheet));
    restartSheetTimer();
  });
});
restartSheetTimer();

/* ---------- Dialogs: CV lightbox + project details ---------- */
const cvDialog = document.getElementById('cv-dialog');
const projectDialog = document.getElementById('project-dialog');

const updateScrollLock = () => {
  const locked = [cvDialog, projectDialog].some((dialog) => dialog && dialog.open);
  document.body.classList.toggle('no-scroll', locked);
};

const showDialog = (dialog) => {
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  updateScrollLock();
};

const hideDialog = (dialog) => {
  if (typeof dialog.close === 'function' && dialog.open) dialog.close();
  else dialog.removeAttribute('open');
  updateScrollLock();
};

document.querySelectorAll('.cv-open').forEach((button) => {
  button.addEventListener('click', () => showDialog(cvDialog));
});
cvDialog.querySelectorAll('.cv-close').forEach((button) => {
  button.addEventListener('click', () => hideDialog(cvDialog));
});
cvDialog.addEventListener('click', (event) => {
  if (event.target === cvDialog) hideDialog(cvDialog);
});
cvDialog.addEventListener('close', updateScrollLock);

const fillList = (element, items) => {
  const nodes = items.map((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  });
  element.replaceChildren(...nodes);
};

const fillMeta = (element, items) => {
  const nodes = items.map(([term, value]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = term;
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  });
  element.replaceChildren(...nodes);
};

document.querySelectorAll('.project-open').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    document.getElementById('project-dialog-code').textContent = project.code;
    document.getElementById('project-dialog-category').textContent = project.category;
    document.getElementById('project-dialog-title').textContent = project.title;
    document.getElementById('project-dialog-summary').textContent = project.summary;
    fillList(document.getElementById('project-dialog-points'), project.points);
    fillMeta(document.getElementById('project-dialog-meta'), project.meta);
    showDialog(projectDialog);
  });
});
projectDialog.querySelector('.project-close').addEventListener('click', () => hideDialog(projectDialog));
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) hideDialog(projectDialog);
});
projectDialog.addEventListener('close', updateScrollLock);

/* ---------- Back to top & footer year ---------- */
const backToTop = document.getElementById('back-to-top');
const siteFooter = document.querySelector('.site-footer');
const updateBackToTop = () => {
  const footerInView = siteFooter.getBoundingClientRect().top < window.innerHeight - 40;
  backToTop.classList.toggle('is-visible', window.scrollY > 560 && !footerInView);
};
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});
document.getElementById('year').textContent = String(new Date().getFullYear());
