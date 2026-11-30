// Registre opératoire — toutes les données restent sur l'appareil (localStorage), rien n'est envoyé en ligne.
const STORAGE_KEY = 'registre-operatoire-v1';
const BACKUP_KEY = 'registre-operatoire-sauvegarde';

// Préférences propres à cet appareil (apparence, rappel de sauvegarde) : hors des données, donc hors des sauvegardes.
const PREFS_KEY = 'registre-operatoire-reglages';
const ACCENTS = [['Bleu', '#2f8fed'], ['Turquoise', '#12a5a5'], ['Vert', '#2fa56a'], ['Violet', '#7c5ce6'],
  ['Rose', '#e6508f'], ['Orange', '#ef8a24'], ['Rouge', '#e5484d'], ['Graphite', '#5f6f82']];
const prefs = {
  data: { theme: 'auto', accent: ACCENTS[0][1], rappel: 10 }, // theme : auto | light | dark ; rappel : tous les n patients, 0 = jamais
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
      if (['auto', 'light', 'dark'].includes(saved.theme)) this.data.theme = saved.theme;
      if (ACCENTS.some(([, color]) => color === saved.accent)) this.data.accent = saved.accent;
      if ([0, 5, 10, 20].includes(saved.rappel)) this.data.rappel = saved.rappel;
      if (typeof saved.motDePasse === 'string') this.data.motDePasse = saved.motDePasse;
    } catch (e) { /* préférences illisibles : valeurs par défaut */ }
    this.apply();
  },
  set(changes) {
    Object.assign(this.data, changes);
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(this.data)); } catch (e) { /* stockage indisponible */ }
    this.apply();
  },
  apply() {
    const root = document.documentElement;
    if (this.data.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = this.data.theme;
    root.style.setProperty('--accent', this.data.accent);
    // l'aide est en violet : si l'appli elle-même passe en violet, l'aide passe en orange pour rester distincte
    if (this.data.accent === '#7c5ce6') root.style.setProperty('--aide', '#ef8a24'); else root.style.removeProperty('--aide');
    // barre d'état de la couleur du fond (l'en-tête n'est plus coloré)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim() || '#f5f5f7');
  },
};
prefs.load();

const store = {
  data: { patients: [], fiches: [], astuces: {}, ficheImages: {}, ficheEdits: {}, autoFiches: false },
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) this.data = { patients: saved.patients || [], fiches: saved.fiches || [], astuces: saved.astuces || {}, ficheImages: saved.ficheImages || {}, ficheEdits: saved.ficheEdits || {}, autoFiches: !!saved.autoFiches };
    } catch (e) { /* données illisibles : on repart de zéro sans les écraser tant que rien n'est modifié */ }
  },
  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    versions.schedule();
  },
};

// Suivi des sauvegardes : nombre de patients ajoutés depuis la dernière, et sa date.
const backup = {
  get state() {
    try {
      const saved = JSON.parse(localStorage.getItem(BACKUP_KEY));
      if (saved) return saved;
    } catch (e) { /* on repart du nombre de patients */ }
    return { ajouts: store.data.patients.length, date: null };
  },
  set state(value) { localStorage.setItem(BACKUP_KEY, JSON.stringify(value)); },
  patientAdded() { const s = this.state; this.state = { ...s, ajouts: s.ajouts + 1 }; },
  done() { this.state = { ajouts: 0, date: new Date().toISOString() }; },
  // rappel tous les n patients, ou dès qu'une semaine passe avec des patients non sauvegardés
  get due() {
    const { ajouts, date } = this.state;
    if (prefs.data.rappel <= 0 || ajouts <= 0) return false;
    return ajouts >= prefs.data.rappel || (!!date && Date.now() - new Date(date) > 7 * 864e5);
  },
};
let backupSnoozed = false;

// Radios post-op : images trop lourdes pour localStorage, rangées dans IndexedDB (toujours sur l'appareil).
const RADIO_MAX = 1600; // plus grand côté, en pixels
const radios = {
  db: null,
  open() {
    if (!this.db) this.db = new Promise((resolve, reject) => {
      const req = indexedDB.open('registre-operatoire', 3);
      req.onupgradeneeded = () => {
        for (const name of ['radios', 'versions', 'atlas']) if (!req.result.objectStoreNames.contains(name)) req.result.createObjectStore(name);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this.db;
  },
  async run(mode, fn, name = 'radios') {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(name, mode);
      const req = fn(tx.objectStore(name));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  },
  put(id, blob) { return this.run('readwrite', s => s.put(blob, id)); },
  get(id) { return this.run('readonly', s => s.get(id)); },
  remove(id) { return this.run('readwrite', s => s.delete(id)).catch(() => {}); },
  clear() { return this.run('readwrite', s => s.clear()); },
};

// Versions automatiques : une copie des données par jour (la dernière de la journée), les 14 derniers jours gardés,
// sur l'appareil seulement. Protège d'une suppression par erreur ; ne remplace pas la sauvegarde dans iCloud.
const VERSIONS_MAX = 14;
const versions = {
  timer: null,
  schedule() { clearTimeout(this.timer); this.timer = setTimeout(() => this.add().catch(() => {}), 1500); },
  async add() {
    const date = new Date();
    await radios.run('readwrite', s => s.put({ date: date.toISOString(), patients: store.data.patients.length, data: JSON.stringify(store.data) }, today()), 'versions');
    const keys = (await this.keys()).sort().reverse();
    for (const old of keys.slice(VERSIONS_MAX)) await radios.run('readwrite', s => s.delete(old), 'versions');
  },
  keys() { return radios.run('readonly', s => s.getAllKeys(), 'versions'); },
  get(key) { return radios.run('readonly', s => s.get(key), 'versions'); },
};

// Chiffrement des sauvegardes (AES-GCM 256 bits, clé tirée du mot de passe par PBKDF2) : un fichier .registre illisible sans le mot de passe.
const MAGIC = 'RGOP1';
async function cryptoKey(password, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function encrypt(text, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await cryptoKey(password, salt), new TextEncoder().encode(text));
  return new Blob([new TextEncoder().encode(MAGIC), salt, iv, new Uint8Array(data)]);
}
async function decrypt(buffer, password) {
  const bytes = new Uint8Array(buffer);
  const salt = bytes.slice(5, 21), iv = bytes.slice(21, 33);
  const data = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await cryptoKey(password, salt), bytes.slice(33));
  return new TextDecoder().decode(data);
}
const isEncrypted = buffer => new TextDecoder().decode(new Uint8Array(buffer).slice(0, 5)) === MAGIC;

// Réduit la photo (les photos d'iPhone font plusieurs Mo) et la convertit en JPEG.
async function shrinkImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, RADIO_MAX / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('conversion')), 'image/jpeg', 0.8));
  } finally {
    URL.revokeObjectURL(url);
  }
}

const toDataUrl = blob => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(blob);
});

// Adresses temporaires des images affichées dans la fenêtre de saisie, libérées à sa fermeture.
let sheetUrls = [];
const objectUrl = blob => { const url = URL.createObjectURL(blob); sheetUrls.push(url); return url; };

// Images ajoutées aux fiches (rangées avec les radios, sur l'appareil) : ficheImages = { idFiche: [idImage, …] }.
const ficheImages = id => (store.data.ficheImages ||= {})[id] || [];
let ficheUrls = [];

// Visionneuse plein écran : toutes les images de la série, on passe de l'une à l'autre en glissant (ou avec les flèches).
function openViewer(srcs, index = 0) {
  const viewer = document.createElement('div');
  viewer.className = 'viewer';
  viewer.innerHTML = `
    <div class="viewer-track">${srcs.map(src => `<div class="viewer-slide"><img src="${src}" alt="Image" draggable="false"></div>`).join('')}</div>
    <button type="button" class="viewer-close" aria-label="Fermer">✕</button>
    ${srcs.length > 1 ? `<span class="viewer-count"></span>
    <button type="button" class="viewer-nav prev" aria-label="Image précédente">‹</button>
    <button type="button" class="viewer-nav next" aria-label="Image suivante">›</button>` : ''}`;
  document.body.append(viewer);
  const track = $('.viewer-track', viewer);
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const paint = () => {
    if (srcs.length < 2) return;
    $('.viewer-count', viewer).textContent = `${current() + 1} / ${srcs.length}`;
    $('.prev', viewer).hidden = current() === 0;
    $('.next', viewer).hidden = current() === srcs.length - 1;
  };
  const go = (i, smooth = true) => track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  go(index, false);
  paint();
  track.addEventListener('scroll', paint);

  // Glisser vers le haut referme la visionneuse, comme on quitte une appli sur iPhone : l'image suit le doigt.
  let start = null;
  let dragged = false;
  const release = () => { viewer.style.transform = ''; viewer.style.opacity = ''; };
  track.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; dragged = false; });
  track.addEventListener('pointermove', e => {
    if (!start) return;
    const dy = e.clientY - start.y;
    if (dy > -8 || Math.abs(dy) < Math.abs(e.clientX - start.x)) return;
    dragged = true;
    viewer.style.transform = `translateY(${dy}px)`;
    viewer.style.opacity = String(Math.max(0.35, 1 + dy / 500));
  });
  track.addEventListener('pointerup', e => {
    if (!start) return;
    const dy = e.clientY - start.y;
    start = null;
    if (dragged && dy < -90) {
      viewer.classList.add('leaving');
      setTimeout(() => viewer.remove(), 200);
    } else release();
  });
  track.addEventListener('pointercancel', () => { start = null; release(); });

  viewer.addEventListener('click', e => {
    if (dragged) { dragged = false; return; } // fin d'un glissement trop court : on reste dans la visionneuse
    if (e.target.closest('.prev')) go(current() - 1);
    else if (e.target.closest('.next')) go(current() + 1);
    else if (e.target.tagName !== 'IMG') viewer.remove(); // la croix, ou le fond noir autour de l'image
  });
}

// Ouvre la visionneuse sur l'image touchée, avec toutes les vignettes de la même grille.
function viewGrid(grid, img) {
  const imgs = [...grid.querySelectorAll('img')];
  openViewer(imgs.map(i => i.src), imgs.indexOf(img));
}

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const sheet = $('#sheet');
const sheetBody = $('#sheet-body');
let currentTab = 'patients';
let search = '';
let openFicheId = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const frDate = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const key = s => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const stars = n => `<span class="stars" aria-label="${n} sur 5">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span></span>`;
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

const allFiches = () => [
  // une fiche fournie avec l'appli peut avoir été renommée sur l'appareil
  ...FICHES_INTEGREES.map(f => ({ ...f, titre: store.data.ficheEdits?.[f.id]?.titre || f.titre, integree: true })),
  ...store.data.fiches,
].sort((a, b) => a.titre.localeCompare(b.titre, 'fr'));

// Regroupe les patients par opération (sans tenir compte des majuscules ni des accents).
// Rôle au bloc : opérateur (par défaut, y compris pour les patients saisis avant ce choix) ou aide.
const isAide = p => p.role === 'aide';

// Lecture d'étiquette (reconnaissance de texte) : moteur Tesseract hébergé avec l'appli dans ocr/, chargé au premier scan.
// Tout se passe sur l'appareil : la photo n'est ni envoyée ni conservée.
let ocrWorker = null;
let ocrProgress = null;
async function ocrLines(image) {
  if (!window.Tesseract) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'ocr/tesseract.min.js';
      script.onload = resolve;
      script.onerror = () => reject(new Error('moteur de lecture indisponible'));
      document.head.append(script);
    });
  }
  const base = new URL('ocr/', location.href).href;
  ocrWorker ||= Tesseract.createWorker('fra', 1, {
    workerPath: `${base}worker.min.js`, corePath: base, langPath: base, gzip: true,
    logger: m => { if (m.status === 'recognizing text') ocrProgress?.(m.progress); },
  });
  let worker;
  try { worker = await ocrWorker; } catch (e) { ocrWorker = null; throw e; }
  const { data } = await worker.recognize(image);
  return data.text.split('\n').map(line => line.replace(/\s+/g, ' ').trim()).filter(line => line.length > 1);
}

// Cherche nom, prénom et âge dans les lignes lues sur une étiquette (formats courants des étiquettes d'hôpital).
function parseLabel(lines, refDate) {
  const text = lines.join('\n');
  const found = { nom: '', prenom: '', age: '' };
  const tidy = value => value.split(/\s{2,}|[0-9:;|]|\b(?:n[ée]e?|sexe|ipp|iep|nip|ddn)\b/i)[0].replace(/[^\p{L}'’ -]/gu, '').trim();
  const capitalize = value => value.toLowerCase().replace(/(^|[ -])\p{L}/gu, c => c.toUpperCase());

  // Date de naissance : celle qui suit « né(e) le » / « naissance » / « DDN », sinon la plus ancienne des dates lues.
  const thisYear = new Date().getFullYear();
  const dates = [...text.matchAll(/(\d{1,2})\s?[\/.\-]\s?(\d{1,2})\s?[\/.\-]\s?(\d{4}|\d{2})(?!\d)/g)].map(m => {
    let year = Number(m[3]);
    if (year < 100) year += year > thisYear % 100 ? 1900 : 2000;
    const date = new Date(year, m[2] - 1, Number(m[1]));
    return { index: m.index, date, valid: date.getMonth() === m[2] - 1 && year > thisYear - 121 && date <= new Date() };
  }).filter(d => d.valid);
  const bornAt = text.search(/n[ée]e?\s*(?:\(e\))?\s*le|naissance|\bddn\b|\bn[ée]\(e\)/i);
  const birth = (bornAt >= 0 && dates.find(d => d.index > bornAt)) || [...dates].sort((a, b) => a.date - b.date)[0];
  if (birth) {
    const ref = refDate ? new Date(`${refDate}T12:00:00`) : new Date();
    let age = ref.getFullYear() - birth.date.getFullYear();
    if (ref < new Date(ref.getFullYear(), birth.date.getMonth(), birth.date.getDate())) age--;
    if (age >= 0 && age <= 120) found.age = age;
  }

  // Nom et prénom : champs étiquetés (« Nom : », « Prénom : »), sinon une ligne « NOM Prénom », sinon une ligne en majuscules.
  const nomLabel = text.match(/(?:^|\n)\s*nom(?: de naissance| d[’']usage| usuel| marital| de famille)?\s*[:.]\s*([^\n]+)/i);
  const prenomLabel = text.match(/pr[ée]noms?\s*[:.]\s*([^\n]+)/i);
  if (nomLabel) found.nom = tidy(nomLabel[1].split(/pr[ée]nom/i)[0]);
  if (prenomLabel) found.prenom = capitalize(tidy(prenomLabel[1]).split(' ')[0]);
  const civilite = /^(?:M\.?|MME\.?|MLLE\.?|MR\.?|MONSIEUR|MADAME|ENFANT)\s+/i;
  if (!found.nom || !found.prenom) {
    for (const raw of lines) {
      const line = raw.replace(civilite, '');
      const mixed = line.match(/^([A-ZÀ-Ý][A-ZÀ-Ý' -]*[A-ZÀ-Ý])\s+([A-ZÀ-Ý][a-zà-ÿ]+(?:-[A-ZÀ-Ý][a-zà-ÿ]+)?)(?![a-zà-ÿ])/);
      if (mixed) { found.nom ||= tidy(mixed[1]); found.prenom ||= mixed[2]; break; }
    }
  }
  if (!found.nom) {
    const caps = lines.map(l => tidy(l.replace(civilite, ''))).find(l => /^[A-ZÀ-Ý'’ -]{3,}$/.test(l) && l.includes(' ') && !/^(?:CENTRE|HOPITAL|HÔPITAL|CLINIQUE|SERVICE|CHU|CHR|CH)\b/.test(l));
    if (caps) { const words = caps.split(' '); found.nom = words[0]; found.prenom ||= capitalize(words.slice(1).join(' ')); }
  }
  found.nom = found.nom.toUpperCase();
  return found;
}

// Opérations d'un patient : la première (operation / commentaire, format d'origine) puis les suivantes (autres).
const opsOf = p => [{ operation: p.operation || '', commentaire: p.commentaire || '' }, ...(p.autres || [])].filter(o => key(o.operation));

function operationsStats(patients = store.data.patients) {
  const map = new Map();
  for (const p of patients) {
    for (const o of opsOf(p)) {
      const k = key(o.operation);
      if (!map.has(k)) map.set(k, { label: o.operation.trim(), count: 0, noteSum: 0, noted: 0 });
      const op = map.get(k);
      op.count++;
      if (p.note) { op.noteSum += p.note; op.noted++; }
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'fr'));
}

function render() {
  ficheUrls.forEach(url => URL.revokeObjectURL(url));
  ficheUrls = [];
  const n = store.data.patients.length;
  $('#counter').textContent = plural(n, 'patient');
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === currentTab));
  $('#title').textContent = { patients: 'Patients', stats: 'Statistiques', fiches: 'Fiches', voies: 'Voies d’abord', classif: 'Classifications', atlas: 'Atlas' }[currentTab];
  ({ patients: renderPatients, stats: renderStats, fiches: openFicheId ? renderFiche : renderFiches, voies: renderVoies, classif: renderClassif, atlas: renderAtlas })[currentTab]();
}

/* ---------- Patients ---------- */

function renderPatients() {
  const reminder = backup.due && !backupSnoozed ? `
    <div class="backup-banner">
      <p>💾 <b>${backup.state.ajouts} ${backup.state.ajouts > 1 ? 'nouveaux patients' : 'nouveau patient'}</b> depuis la dernière sauvegarde.</p>
      <div class="actions"><button class="btn ghost" id="backup-later">Plus tard</button><button class="btn primary" id="backup-now">Sauvegarder</button></div>
    </div>` : '';
  view.innerHTML = `${reminder}
    <input type="search" id="q" class="search" placeholder="Rechercher un patient, une opération…" value="${esc(search)}">
    <ul class="list" id="patient-list"></ul>
    <button class="fab" id="add-patient" aria-label="Ajouter un patient">+</button>`;
  $('#q').addEventListener('input', e => { search = e.target.value; renderPatientList(); });
  $('#add-patient').addEventListener('click', () => openPatientForm());
  $('#backup-now')?.addEventListener('click', exportData);
  $('#backup-later')?.addEventListener('click', () => { backupSnoozed = true; render(); });
  renderPatientList();
}

function renderPatientList() {
  const list = $('#patient-list');
  const q = key(search);
  const patients = store.data.patients
    .filter(p => !q || key(`${p.nom} ${p.prenom} ${opsOf(p).map(o => `${o.operation} ${o.commentaire}`).join(' ')}`).includes(q))
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.id.localeCompare(a.id));
  if (!patients.length) {
    list.innerHTML = `<li class="empty">${store.data.patients.length
      ? 'Aucun patient ne correspond à la recherche.'
      : 'Aucun patient pour l’instant.<br>Touchez le bouton <b>+</b> pour ajouter votre première opération.'}</li>`;
    return;
  }
  list.innerHTML = patients.map(p => `
    <li class="card patient${isAide(p) ? ' aide' : ''}" data-id="${esc(p.id)}">
      ${isAide(p) ? '<span class="badge-aide">Aide</span>' : ''}
      <div class="card-head">
        <strong>${esc((p.nom || '').toUpperCase())} ${esc(p.prenom)}${p.age ? `<span class="age"> · ${esc(p.age)} ans</span>` : ''}</strong>
        ${p.note ? stars(p.note) : ''}
      </div>
      ${opsOf(p).map(o => `<div class="card-op">${esc(o.operation)}</div>`).join('')}
      <div class="card-date">${esc(frDate(p.date))}${p.cote ? ` · côté ${p.cote === 'G' ? 'gauche' : 'droit'}` : ''}</div>
      ${opsOf(p).some(o => o.commentaire) ? `<p class="card-comment">${esc(opsOf(p).map(o => o.commentaire).filter(Boolean).join(' · '))}</p>` : ''}
      ${p.radios?.length ? `<button type="button" class="open-radios" data-radios="${esc(p.id)}">🩻 Voir ${p.radios.length > 1 ? `les ${p.radios.length} radios` : 'la radio'}</button>` : ''}
    </li>`).join('');
  list.querySelectorAll('.card').forEach(li => li.addEventListener('click', () => openPatientForm(li.dataset.id)));
  // Bouton « Voir les radios » : ouvre directement la visionneuse, sans passer par la fiche du patient.
  list.querySelectorAll('.open-radios').forEach(btn => btn.addEventListener('click', async e => {
    e.stopPropagation();
    const patient = store.data.patients.find(p => p.id === btn.dataset.radios);
    const blobs = (await Promise.all((patient?.radios || []).map(rid => radios.get(rid).catch(() => null)))).filter(Boolean);
    if (!blobs.length) return;
    openViewer(blobs.map(blob => { const url = URL.createObjectURL(blob); ficheUrls.push(url); return url; }));
  }));
}

function openPatientForm(id) {
  const existing = store.data.patients.find(p => p.id === id);
  const p = existing || { nom: '', prenom: '', age: '', operation: '', role: 'operateur', date: today(), note: 0, commentaire: '' };
  let note = p.note || 0;
  let radioIds = [...(p.radios || [])];
  const addedIds = []; // radios ajoutées dans cette fenêtre : à effacer si on annule
  // Opérations déjà saisies pour d'autres patients, les plus fréquentes d'abord.
  const suggestions = [...new Set([...operationsStats().map(o => o.label), ...FICHES_TRAUMA.map(x => x.titre)])];

  openSheet(`
    <h2>${existing ? 'Modifier le patient' : 'Nouveau patient'}</h2>
    <form id="patient-form">
      <div class="field">Mon rôle au bloc
        <div class="segmented">
          <label><input type="radio" name="role" value="operateur"${isAide(p) ? '' : ' checked'}><span>Opérateur</span></label>
          <label class="aide"><input type="radio" name="role" value="aide"${isAide(p) ? ' checked' : ''}><span>Aide</span></label>
        </div>
      </div>
      <div class="field">Côté opéré
        <div class="segmented">
          <label><input type="radio" name="cote" value="G"${p.cote === 'G' ? ' checked' : ''}><span>Gauche</span></label>
          <label><input type="radio" name="cote" value="D"${p.cote === 'D' ? ' checked' : ''}><span>Droite</span></label>
        </div>
      </div>
      <label class="btn ghost file scan-btn"><span id="scan-label">Scanner une étiquette</span><input type="file" id="scan-input" accept="image/*" capture="environment" hidden></label>
      <div class="scan-result" id="scan-result" hidden></div>
      <label>Nom<input name="nom" value="${esc(p.nom)}" autocomplete="off" autocapitalize="characters" required></label>
      <label>Prénom<input name="prenom" value="${esc(p.prenom)}" autocomplete="off" autocapitalize="words"></label>
      <label>Âge (ans)<input type="number" name="age" value="${esc(p.age)}" min="0" max="120" step="1" inputmode="numeric" autocomplete="off"></label>
      <label>Date<input type="date" name="date" value="${esc(p.date)}"></label>
      <div id="ops-list"></div>
      <button type="button" class="btn ghost add-op" id="add-op">+ Ajouter une autre opération</button>
      <div class="field">Comment je m’en suis sorti
        <div class="star-input" id="star-input">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-n="${i}" aria-label="${i} étoile${i > 1 ? 's' : ''}">★</button>`).join('')}</div>
      </div>
      <div class="field">Radios post-op
        <div class="radio-grid" id="radio-grid"></div>
        <label class="btn ghost file">Ajouter une radio<input type="file" id="radio-input" accept="image/*" multiple hidden></label>
      </div>
      <div class="actions">
        ${existing ? '<button type="button" class="btn danger" id="delete-patient">Supprimer</button>' : ''}
        <button type="button" class="btn ghost" id="cancel">Annuler</button>
        <button type="submit" class="btn primary">Enregistrer</button>
      </div>
    </form>`);

  const paintStars = () => sheetBody.querySelectorAll('#star-input button').forEach(b => b.classList.toggle('on', +b.dataset.n <= note));
  sheetBody.querySelectorAll('#star-input button').forEach(b => b.addEventListener('click', () => {
    note = note === +b.dataset.n ? 0 : +b.dataset.n; // retoucher la même étoile efface la note
    paintStars();
  }));
  paintStars();

  // Scan d'étiquette : photo -> texte lu sur l'appareil -> nom, prénom et âge proposés, à vérifier.
  const scanLabel = $('#scan-label');
  const scanResult = $('#scan-result');
  $('#scan-input').addEventListener('change', async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const form = $('#patient-form');
    scanResult.hidden = true;
    scanLabel.textContent = '⏳ Lecture de l’étiquette…';
    ocrProgress = ratio => { scanLabel.textContent = `⏳ Lecture de l’étiquette… ${Math.round(ratio * 100)} %`; };
    try {
      const lines = await ocrLines(await shrinkImage(file));
      if (!form.isConnected) return;
      const found = parseLabel(lines, form.date.value);
      if (found.nom) form.nom.value = found.nom;
      if (found.prenom) form.prenom.value = found.prenom;
      if (found.age !== '') form.age.value = found.age;
      const got = [found.nom && 'nom', found.prenom && 'prénom', found.age !== '' && 'âge'].filter(Boolean);
      scanResult.hidden = false;
      scanResult.innerHTML = `
        <p>${got.length ? `<b>Rempli : ${got.join(', ')}.</b> Vérifiez avant d’enregistrer.` : '<b>Rien de reconnu automatiquement.</b>'} ${lines.length ? 'Si besoin, touchez « Nom » ou « Prénom » à côté de la bonne ligne :' : 'Aucun texte lisible : reprenez la photo de plus près, bien à plat et sans reflet.'}</p>
        ${lines.slice(0, 12).map((line, i) => `<div class="scan-line"><span>${esc(line)}</span><button type="button" data-line="${i}" data-to="nom">Nom</button><button type="button" data-line="${i}" data-to="prenom">Prénom</button></div>`).join('')}`;
      scanResult.onclick = ev => {
        const to = ev.target.dataset.to;
        if (!to) return;
        const value = lines[ev.target.dataset.line].replace(/[^\p{L}' -]/gu, ' ').replace(/\s+/g, ' ').trim();
        form[to].value = to === 'nom' ? value.toUpperCase() : value;
      };
    } catch (err) {
      if (!form.isConnected) return;
      scanResult.hidden = false;
      scanResult.innerHTML = '<p><b>La lecture n’a pas pu se faire.</b> Le premier scan a besoin du réseau pour charger le moteur de lecture ; réessayez avec une connexion.</p>';
    } finally {
      ocrProgress = null;
      scanLabel.textContent = 'Scanner une étiquette';
    }
  });

  // Opérations du patient : un bloc par opération (nom + commentaire). Le commentaire rejoint les « Astuces » de la fiche du même nom.
  const opsList = $('#ops-list');
  const addOpBlock = (op = { operation: '', commentaire: '' }) => {
    const first = !opsList.children.length;
    const block = document.createElement('div');
    block.className = 'op-block';
    block.innerHTML = `
      <label>${first ? 'Opération réalisée' : 'Autre opération'}<input class="op-input" value="${esc(op.operation)}" autocomplete="off" placeholder="Choisir ou écrire une opération"${first ? ' required' : ''}></label>
      <div class="suggest" hidden></div>
      <label>Commentaire<textarea class="op-comment" rows="3" placeholder="Difficultés, astuces, points à retenir…">${esc(op.commentaire)}</textarea></label>
      ${first ? '' : '<button type="button" class="btn danger op-remove">Retirer cette opération</button>'}`;
    opsList.append(block);

    // Menu déroulant des opérations : tout s'affiche au toucher du champ, puis se filtre à la frappe.
    const opInput = $('.op-input', block);
    const opSuggest = $('.suggest', block);
    const paintSuggest = () => {
      const q = key(opInput.value);
      const matches = suggestions.filter(x => key(x).includes(q) && key(x) !== q);
      opSuggest.hidden = !matches.length;
      opSuggest.innerHTML = matches.map(x => `<button type="button">${esc(x)}</button>`).join('');
    };
    opInput.addEventListener('focus', paintSuggest);
    opInput.addEventListener('input', paintSuggest);
    opInput.addEventListener('blur', () => setTimeout(() => { opSuggest.hidden = true; }, 300));
    // Empêche le champ de perdre le focus (et le menu de se fermer) avant que le choix soit pris en compte.
    ['pointerdown', 'mousedown'].forEach(type => opSuggest.addEventListener(type, e => e.preventDefault()));
    opSuggest.addEventListener('click', e => {
      const choice = e.target.closest('button');
      if (!choice) return;
      opInput.value = choice.textContent;
      opSuggest.hidden = true;
    });
    $('.op-remove', block)?.addEventListener('click', () => block.remove());
    return block;
  };
  const initialOps = opsOf(p);
  (initialOps.length ? initialOps : [undefined]).forEach(op => addOpBlock(op));
  $('#add-op').addEventListener('click', () => $('.op-input', addOpBlock()).focus());

  // Radios : vignettes, ajout (photo ou photothèque), retrait, affichage en grand.
  const grid = $('#radio-grid');
  const paintRadios = async () => {
    const items = await Promise.all(radioIds.map(async rid => ({ rid, blob: await radios.get(rid).catch(() => null) })));
    if (!grid.isConnected) return;
    grid.innerHTML = items.map(({ rid, blob }) => blob ? `
      <div class="radio-thumb">
        <img src="${objectUrl(blob)}" data-view alt="Radio post-op">
        <button type="button" data-remove="${esc(rid)}" aria-label="Retirer cette radio">✕</button>
      </div>` : '').join('');
  };
  grid.addEventListener('click', e => {
    if (e.target.dataset.remove) {
      if (!confirm('Retirer cette radio ?')) return;
      radioIds = radioIds.filter(rid => rid !== e.target.dataset.remove);
      paintRadios();
    } else if ('view' in e.target.dataset) viewGrid(grid, e.target);
  });
  $('#radio-input').addEventListener('change', async e => {
    for (const file of [...e.target.files]) {
      try {
        const rid = newId();
        await radios.put(rid, await shrinkImage(file));
        radioIds.push(rid);
        addedIds.push(rid);
      } catch (err) {
        alert('Cette image n’a pas pu être ajoutée.');
      }
    }
    e.target.value = '';
    paintRadios();
  });
  paintRadios();

  $('#cancel').addEventListener('click', () => { addedIds.forEach(rid => radios.remove(rid)); closeSheet(); });
  $('#delete-patient')?.addEventListener('click', () => {
    if (!confirm(`Supprimer définitivement ${p.nom} ${p.prenom} du registre ?`)) return;
    [...(p.radios || []), ...addedIds].forEach(rid => radios.remove(rid));
    store.data.patients = store.data.patients.filter(x => x.id !== id);
    store.save(); closeSheet(); render();
  });
  $('#patient-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const ops = [...opsList.querySelectorAll('.op-block')]
      .map(block => ({ operation: $('.op-input', block).value.trim(), commentaire: $('.op-comment', block).value.trim() }))
      .filter(o => o.operation);
    const values = {
      nom: f.get('nom').trim(), prenom: f.get('prenom').trim(), age: f.get('age') ? Number(f.get('age')) : '', operation: ops[0].operation, role: f.get('role') === 'aide' ? 'aide' : 'operateur', cote: ['G', 'D'].includes(f.get('cote')) ? f.get('cote') : '',
      date: f.get('date') || today(), note, commentaire: ops[0].commentaire, autres: ops.slice(1), radios: radioIds,
    };
    [...(p.radios || []), ...addedIds].filter(rid => !radioIds.includes(rid)).forEach(rid => radios.remove(rid));
    // Nom d'une opération modifié : la fiche correspondante est renommée, pas recréée.
    const renamed = existing ? renameOperations(existing, ops) : new Set();
    const created = ops.filter(o => !renamed.has(key(o.operation))).map(o => ficheForNewOperation(o.operation, existing?.id)).filter(Boolean);
    if (renamed.renamed?.length) toast(`Fiche renommée : ${renamed.renamed.map(n => `« ${n} »`).join(', ')}`);
    if (created.length) toast(`${created.length > 1 ? 'Fiches' : 'Fiche'} ${created.map(c => `« ${c.titre} »`).join(', ')} ${created.length > 1 ? 'créées' : 'créée'} dans l’onglet Fiches`);
    if (existing) Object.assign(existing, values);
    else {
      backup.patientAdded(); // avant l'ajout : sans sauvegarde antérieure, le compte part du nombre de patients existants
      store.data.patients.push({ id: newId(), ...values });
      backupSnoozed = false;
    }
    store.save(); closeSheet(); render();
  });
}

/* ---------- Statistiques ---------- */

function renderStats() {
  const patients = store.data.patients;
  if (!patients.length) {
    view.innerHTML = '<p class="empty">Les statistiques apparaîtront dès le premier patient enregistré.</p>';
    return;
  }
  // Deux décomptes séparés : opérateur et aide.
  const mine = patients.filter(p => !isAide(p));
  const aides = patients.filter(isAide);
  const ops = operationsStats(mine);
  const opsAide = operationsStats(aides);
  const noted = mine.filter(p => p.note);
  const avg = noted.length ? (noted.reduce((s, p) => s + p.note, 0) / noted.length) : 0;

  // 12 derniers mois
  const months = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const inMonth = list => list.filter(p => (p.date || '').startsWith(k)).length;
    months.push({ label: d.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', ''), op: inMonth(mine), aide: inMonth(aides) });
  }
  const maxMonth = Math.max(1, ...months.map(m => m.op + m.aide));

  const opList = (list, cls) => {
    const max = list[0]?.count || 1;
    return `<ul class="list">${list.map(o => `
      <li class="card stat ${cls}">
        <div class="card-head"><strong>${esc(o.label)}</strong><span class="count">${o.count}</span></div>
        <div class="bar"><i style="width:${(o.count / max) * 100}%"></i></div>
        <div class="card-date">${o.noted ? `Note moyenne ${(o.noteSum / o.noted).toFixed(1).replace('.', ',')} ★` : 'Pas encore de note'}</div>
      </li>`).join('')}</ul>`;
  };

  view.innerHTML = `
    <div class="tiles">
      <div class="tile"><b>${mine.length}</b><span>en opérateur</span></div>
      <div class="tile aide"><b>${aides.length}</b><span>en aide</span></div>
      <div class="tile"><b>${avg ? avg.toFixed(1).replace('.', ',') : '–'}</b><span>note moyenne opérateur / 5</span></div>
    </div>
    <h2 class="section">Opérateur · ${plural(ops.length, 'opération')} ${ops.length > 1 ? 'différentes' : 'différente'}</h2>
    ${ops.length ? opList(ops, '') : '<p class="empty small">Aucun patient en opérateur pour l’instant.</p>'}
    <h2 class="section aide">Aide · ${plural(opsAide.length, 'opération')} ${opsAide.length > 1 ? 'différentes' : 'différente'}</h2>
    ${opsAide.length ? opList(opsAide, 'aide') : '<p class="empty small">Aucun patient en aide pour l’instant.</p>'}
    <h2 class="section">Par mois (12 derniers mois)</h2>
    <div class="months">${months.map(m => `
      <div class="month"><div class="bars"><span class="month-n">${m.op + m.aide || ''}</span>${m.aide ? `<i class="aide" style="height:${(m.aide / maxMonth) * 100}%"></i>` : ''}<i style="height:${(m.op / maxMonth) * 100}%"></i></div><span>${esc(m.label)}</span></div>`).join('')}</div>
    <p class="legend"><i></i>Opérateur <i class="aide"></i>Aide</p>`;
}

/* ---------- Menu « squelette » : rendu du squelette réel (Z-Anatomy), un point par région ---------- */

// L'image (img/squelette.webp, 760 × 1905 px, vue de face) est posée au centre d'un SVG plus large :
// les étiquettes occupent les marges, reliées au point visé par un trait fin.
// spots : [{ key, label, at: [x, y] en pixels de l'image, side: 'l' | 'r', y: hauteur de l'étiquette }]
function bodyMenu(spots) {
  const hot = spots.map(s => {
    const left = s.side === 'l';
    const tx = left ? -50 : 810;
    const lx = left ? -32 : 792;
    return `<g class="bm-hot" data-key="${esc(s.key)}" tabindex="0" role="button" aria-label="${esc(s.label)}">
      <rect class="bm-hit" x="${left ? -300 : s.at[0] - 30}" y="${Math.min(s.y, s.at[1]) - 45}" width="${left ? s.at[0] + 330 : 1090 - s.at[0]}" height="${Math.abs(s.y - s.at[1]) + 90}"/>
      <path class="bm-line" d="M${lx} ${s.y} L${s.at[0] + (left ? -16 : 16)} ${s.y} L${s.at[0]} ${s.at[1]}"/>
      <circle class="bm-dot-halo" cx="${s.at[0]}" cy="${s.at[1]}" r="26"/>
      <circle class="bm-dot" cx="${s.at[0]}" cy="${s.at[1]}" r="11"/>
      <text x="${tx}" y="${s.y + 16}" text-anchor="${left ? 'end' : 'start'}">${esc(s.label)}</text>
    </g>`;
  }).join('');
  return `<div class="body-menu"><svg viewBox="-300 -20 1360 1945" role="group" aria-label="Squelette : choisir une région">
    <image href="img/squelette.webp" x="0" y="0" width="760" height="1905"/>${hot}</svg></div>`;
}
function bindBodyMenu(onPick) {
  view.querySelectorAll('.bm-hot').forEach(g => {
    g.addEventListener('click', () => onPick(g.dataset.key));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(g.dataset.key); } });
  });
}
const backRow = (label, titre) => `<div class="bm-back"><button type="button" class="back-link" id="bm-back" aria-label="Retour : ${esc(label)}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>${esc(label)}</button><h2>${esc(titre)}</h2></div>`;

/* ---------- Voies d'abord ---------- */

// Emplacement des régions du catalogue (voies.js) sur le squelette.
const VOIES_SPOTS = [
  ['Épaule et clavicule', 'Épaule', [196, 372], 'l', 330], ['Bras', 'Bras', [150, 520], 'l', 500], ['Coude', 'Coude', [128, 680], 'l', 670],
  ['Avant-bras', 'Avant-bras', [100, 810], 'l', 830], ['Poignet et main', 'Main', [72, 960], 'l', 990],
  ['Rachis', 'Rachis', [380, 700], 'r', 640], ['Bassin et cotyle', 'Bassin', [468, 830], 'r', 800], ['Hanche', 'Hanche', [528, 968], 'r', 960],
  ['Fémur', 'Fémur', [496, 1190], 'r', 1170], ['Genou', 'Genou', [462, 1400], 'r', 1390], ['Jambe', 'Jambe', [458, 1570], 'r', 1580],
  ['Cheville et pilon tibial', 'Cheville', [458, 1748], 'r', 1740], ['Pied', 'Pied', [478, 1868], 'r', 1880],
];
let voiesRegion = null;

// Catalogue des voies d'abord (voies.js) : le squelette d'abord, puis la liste de la région touchée. Les voies marquées 3D ouvrent le visualiseur.
function renderVoies() {
  const count = voies => voies.filter(v => v[2]).length;
  const region = VOIES_ABORD.find(([nom]) => nom === voiesRegion);
  if (!region) {
    const ready = VOIES_ABORD.reduce((n, [, voies]) => n + count(voies), 0);
    view.innerHTML = `
      <p class="page-lead">${ready} voies d’abord en 3D</p>
      ${bodyMenu(VOIES_SPOTS.map(([key, label, at, side, y]) => ({ key, label, at, side, y })))}
      <p class="credit">Anatomie : Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY-SA 2.1 JP). Outil de révision.</p>`;
    bindBodyMenu(key => { voiesRegion = key; render(); scrollTo(0, 0); });
    return;
  }
  const [nom, voies] = region;
  view.innerHTML = `
    ${backRow('Squelette', nom)}
    <ul class="list">${voies.map(([titre, usage, voie3d]) => `
      <li class="card voie${voie3d ? ' ready' : ''}"${voie3d ? ` data-voie="${esc(voie3d)}"` : ''}>
        <div class="card-head"><strong>${esc(titre)}</strong>${voie3d ? '<span class="tag-3d">3D</span>' : ''}</div>
        <div class="card-date">${esc(usage)}</div>
      </li>`).join('')}</ul>`;
  $('#bm-back').addEventListener('click', () => { voiesRegion = null; render(); });
  view.querySelectorAll('.voie.ready').forEach(li => li.addEventListener('click', () => openVoie3D(li.dataset.voie)));
}

/* ---------- Classifications ---------- */

// Emplacement des os du fichier classifications.js sur le squelette.
const CLASSIF_SPOTS = [
  ['epaule', 'Épaule', [196, 372], 'l', 330], ['humerus', 'Humérus', [150, 520], 'l', 500], ['coude', 'Coude', [128, 680], 'l', 670],
  ['avant-bras', 'Avant-bras', [100, 810], 'l', 820], ['poignet', 'Poignet', [80, 945], 'l', 950], ['main', 'Main', [62, 1040], 'l', 1090],
  ['clavicule', 'Clavicule', [500, 336], 'r', 300], ['rachis', 'Rachis', [380, 700], 'r', 640], ['bassin', 'Bassin', [468, 830], 'r', 800],
  ['hanche', 'Hanche', [528, 968], 'r', 960], ['femur', 'Fémur', [496, 1190], 'r', 1170], ['genou', 'Genou', [462, 1400], 'r', 1390],
  ['jambe', 'Jambe', [458, 1570], 'r', 1580], ['cheville', 'Cheville', [458, 1748], 'r', 1740], ['pied', 'Pied', [478, 1868], 'r', 1880],
];
let classifRegion = null;

function renderClassif() {
  const region = CLASSIFICATIONS.find(([key]) => key === classifRegion);
  if (!region) {
    const total = CLASSIFICATIONS.reduce((n, [, , liste]) => n + liste.length, 0);
    view.innerHTML = `
      <p class="page-lead">${total} classifications</p>
      ${bodyMenu(CLASSIF_SPOTS.map(([key, label, at, side, y]) => ({ key, label, at, side, y })))}
      <button type="button" class="chip-link" id="classif-general">Classifications générales</button>
      <p class="credit">Aide-mémoire de révision ; ne remplace pas les ouvrages de référence.</p>`;
    bindBodyMenu(key => { classifRegion = key; render(); scrollTo(0, 0); });
    $('#classif-general').addEventListener('click', () => { classifRegion = 'general'; render(); scrollTo(0, 0); });
    return;
  }
  const [, titre, liste] = region;
  view.innerHTML = `
    ${backRow('Squelette', titre)}
    <div class="classif-list">${liste.map((c, i) => `
      <details class="classif"${i === 0 ? ' open' : ''}>
        <summary><span><strong>${esc(c.nom)}</strong><small>${esc(c.objet)}</small></span><span class="chevron">›</span></summary>
        <dl>${c.types.map(([type, texte]) => `<div><dt>${esc(type)}</dt><dd>${esc(texte)}</dd></div>`).join('')}</dl>
        ${c.note ? `<p class="classif-note">${esc(c.note)}</p>` : ''}
      </details>`).join('')}</div>`;
  $('#bm-back').addEventListener('click', () => { classifRegion = null; render(); });
}

/* ---------- Atlas d'anatomie (livre de Sven, publié avec l'appli) ---------- */

// Catalogue dans atlas.js ; chaque sujet est un PDF (page de texte + planche) dans atlas/<page>.pdf.
// Un PDF ouvert une fois reste disponible hors connexion (copie du service worker) ; une région peut être enregistrée d'un coup.
const ATLAS_SPOTS = [
  ['crane', 'Crâne', [352, 80], 'l', 80], ['face', 'Face', [380, 190], 'l', 200], ['cou', 'Cou', [372, 292], 'l', 310], ['epaule', 'Épaule', [196, 380], 'l', 420],
  ['thorax', 'Thorax', [300, 500], 'l', 530], ['coude', 'Coude', [128, 680], 'l', 650], ['main', 'Main', [72, 960], 'l', 960],
  ['rachis', 'Rachis', [380, 640], 'r', 560], ['abdomen', 'Abdomen', [440, 720], 'r', 690], ['pelvis', 'Pelvis', [468, 830], 'r', 820], ['hanche', 'Hanche', [528, 990], 'r', 960],
  ['genou', 'Genou', [462, 1400], 'r', 1390], ['pied', 'Pied', [478, 1860], 'r', 1880],
];
let atlasRegion = null;
const atlasUrl = e => `atlas/${e[0]}.pdf`;
const enCache = async e => !!(await caches?.match(atlasUrl(e), { ignoreSearch: true }).catch(() => null));

function renderAtlas() {
  const region = ATLAS_REGIONS.find(([k]) => k === atlasRegion);
  if (!region) {
    view.innerHTML = `
      <p class="page-lead">${ATLAS.length} sujets</p>
      ${bodyMenu(ATLAS_SPOTS.map(([key, label, at, side, y]) => ({ key, label, at, side, y })))}
      <button type="button" class="chip-link" id="atlas-general">Anatomie générale</button>`;
    bindBodyMenu(key => { atlasRegion = key; render(); scrollTo(0, 0); });
    $('#atlas-general').addEventListener('click', () => { atlasRegion = 'general'; render(); scrollTo(0, 0); });
    return;
  }
  const sujets = ATLAS.filter(e => e[2] === atlasRegion);
  const groupes = [...new Set(sujets.map(e => e[3]))];
  view.innerHTML = `
    ${backRow('Squelette', region[1])}
    ${groupes.map(g => `${g ? `<h2 class="section">${esc(g)}</h2>` : ''}
      <ul class="list">${sujets.filter(e => e[3] === g).map(e => `
        <li class="card atlas-item" data-page="${e[0]}">
          <div class="card-head"><strong>${esc(e[1])}</strong><span class="chevron">›</span></div>
          <div class="card-date">p. ${e[0]}–${e[0] + 1}<span class="hors-ligne" hidden> · hors connexion</span></div>
        </li>`).join('')}</ul>`).join('')}
    <button type="button" class="chip-link" id="atlas-offline">Garder cette région hors connexion</button>`;
  $('#bm-back').addEventListener('click', () => { atlasRegion = null; render(); });
  view.querySelectorAll('.atlas-item').forEach(li => {
    const e = ATLAS.find(x => x[0] === Number(li.dataset.page));
    li.addEventListener('click', () => openAtlas(e));
    enCache(e).then(ok => { if (ok) $('.hors-ligne', li).hidden = false; });
  });
  $('#atlas-offline').addEventListener('click', async ev => {
    const bouton = ev.currentTarget;
    bouton.disabled = true;
    let n = 0;
    for (const e of sujets) {
      bouton.textContent = `Enregistrement… ${++n} / ${sujets.length}`;
      try { await fetch(atlasUrl(e)); } catch (err) { toast('Pas de connexion : enregistrement interrompu'); break; }
    }
    try { await navigator.storage?.persist?.(); } catch (err) { /* sans conséquence */ }
    render();
  });
}

// Lecteur : les pages sont dessinées par pdf.js (chargé à la première ouverture), empilées ; double toucher pour zoomer.
let pdfjsPret = null;
function chargePdfjs() {
  pdfjsPret ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'lib/pdfjs/pdf.min.js';
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdfjs/pdf.worker.min.js'; resolve(window.pdfjsLib); };
    s.onerror = reject;
    document.head.append(s);
  });
  return pdfjsPret;
}
async function openAtlas(entree) {
  const lecteur = document.createElement('div');
  lecteur.className = 'pdf-viewer';
  lecteur.innerHTML = `<header><button type="button" class="back-link" id="pdf-close"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>Fermer</button><span>${esc(entree[1])}</span></header>
    <div class="pdf-pages"><p class="page-lead">Ouverture…</p></div>`;
  document.body.append(lecteur);
  document.body.classList.add('no-scroll');
  const urls = [];
  const fermer = () => { urls.forEach(u => URL.revokeObjectURL(u)); lecteur.remove(); document.body.classList.remove('no-scroll'); };
  $('#pdf-close', lecteur).addEventListener('click', fermer);
  const zone = $('.pdf-pages', lecteur);
  zone.addEventListener('dblclick', ev => {
    const avant = zone.classList.contains('zoom');
    const rx = (ev.clientX + zone.scrollLeft) / zone.scrollWidth, ry = (ev.clientY - zone.getBoundingClientRect().top + zone.scrollTop) / zone.scrollHeight;
    zone.classList.toggle('zoom');
    if (!avant) { zone.scrollLeft = rx * zone.scrollWidth - zone.clientWidth / 2; zone.scrollTop = ry * zone.scrollHeight - zone.clientHeight / 2; }
  });
  try {
    const pdfjs = await chargePdfjs();
    zone.innerHTML = '';
    const largeur = Math.min(2200, Math.round(innerWidth * (devicePixelRatio || 1) * 2));
    {
      const reponse = await fetch(atlasUrl(entree));
      if (!reponse.ok) throw new Error('absent');
      const doc = await pdfjs.getDocument({ data: await reponse.arrayBuffer() }).promise;
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const base = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: largeur / base.width });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(vp.width); canvas.height = Math.round(vp.height);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
        const url = URL.createObjectURL(await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.88)));
        urls.push(url);
        const img = document.createElement('img');
        img.src = url; img.alt = `${entree[1]} — page ${i}`;
        zone.append(img);
        if (!lecteur.isConnected) return;
      }
    }
    zone.insertAdjacentHTML('beforeend', '<p class="credit">Double-touchez pour zoomer.</p>');
  } catch (err) {
    zone.innerHTML = '<p class="empty">Ce sujet n’a pas pu être ouvert. Sans connexion, seuls les sujets déjà consultés (ou enregistrés hors connexion) sont disponibles.</p>';
  }
}

// Visualiseur 3D en plein écran, dans un cadre : il se referme par son bouton retour (message « fermer-3d »).
function openVoie3D(voie) {
  if (document.querySelector('.viewer3d')) return;
  const frame = document.createElement('div');
  frame.className = 'viewer3d';
  const [region, id] = voie.split(':');
  frame.innerHTML = `<iframe src="anatomie/index.html?region=${encodeURIComponent(region)}&voie=${encodeURIComponent(id)}" title="Voie d’abord en 3D" allowfullscreen></iframe>`;
  document.body.append(frame);
  document.body.classList.add('no-scroll');
}
addEventListener('message', e => {
  if (e.origin !== location.origin || e.data !== 'fermer-3d') return;
  document.querySelector('.viewer3d')?.remove();
  document.body.classList.remove('no-scroll');
});

/* ---------- Fiches ---------- */

// Onglet Fiches : squelette (fiches de traumatologie par zone), puis liste par fracture ; « Mes fiches » regroupe les fiches personnelles.
let fichesZone = null;
const ZONE_TITRES = { general: 'Général', ...Object.fromEntries(CLASSIFICATIONS.map(([k, titre]) => [k, titre])) };
function renderFiches() {
  if (fichesZone === 'perso') return renderMesFiches();
  const ops = operationsStats(store.data.patients.filter(p => !isAide(p)));
  const fait = f => ops.find(o => key(o.label) === key(f.titre))?.count || 0;
  if (!fichesZone) {
    const perso = allFiches().filter(f => !f.os).length;
    view.innerHTML = `
      <p class="page-lead">${FICHES_TRAUMA.length} fiches de traumatologie</p>
      ${bodyMenu(CLASSIF_SPOTS.map(([key, label, at, side, y]) => ({ key, label, at, side, y })))}
      <button type="button" class="chip-link" id="zone-general">Fractures ouvertes, ablation de matériel</button>
      <button type="button" class="chip-link" id="zone-perso">Mes fiches${perso ? ` (${perso})` : ''}</button>
      <p class="credit">Fiches rédigées d’après les principes de l’AO Surgery Reference ; à adapter aux habitudes du service.</p>`;
    bindBodyMenu(k => { fichesZone = k; render(); scrollTo(0, 0); });
    $('#zone-general').addEventListener('click', () => { fichesZone = 'general'; render(); scrollTo(0, 0); });
    $('#zone-perso').addEventListener('click', () => { fichesZone = 'perso'; render(); scrollTo(0, 0); });
    return;
  }
  const fiches = allFiches().filter(f => f.os === fichesZone);
  const fractures = [...new Set(fiches.map(f => f.fracture))];
  view.innerHTML = `
    ${backRow('Squelette', ZONE_TITRES[fichesZone] || '')}
    ${fractures.map(fr => `<h2 class="section">${esc(fr)}</h2>
      <ul class="list">${fiches.filter(f => f.fracture === fr).map(f => `
        <li class="card fiche" data-id="${esc(f.id)}">
          <div class="card-head"><strong>${esc(f.titre)}</strong><span class="chevron">›</span></div>
          <div class="card-date">${fait(f) ? `Réalisée ${fait(f)} fois` : 'Pas encore réalisée'}</div>
        </li>`).join('')}</ul>`).join('') || '<p class="empty">Pas encore de fiche pour cette zone.</p>'}`;
  $('#bm-back').addEventListener('click', () => { fichesZone = null; render(); });
  view.querySelectorAll('.card.fiche').forEach(c => c.addEventListener('click', () => { openFicheId = c.dataset.id; render(); scrollTo(0, 0); }));
}

function renderMesFiches() {
  const fiches = allFiches().filter(f => !f.os);
  const ops = operationsStats(store.data.patients.filter(p => !isAide(p)));
  const opsAide = operationsStats(store.data.patients.filter(isAide));
  const doublons = similarGroups();
  view.innerHTML = `
    ${backRow('Squelette', 'Mes fiches')}
    ${doublons.length ? `<button type="button" class="dup-banner" id="dup-check"><span><b>${plural(doublons.reduce((n, g) => n + g.length, 0), 'fiche')} en double probable</b><small>Vérifier et fusionner</small></span><span class="chevron">›</span></button>` : ''}
    <ul class="list">${fiches.length ? fiches.map(f => {
      const done = ops.find(o => key(o.label) === key(f.titre))?.count || 0;
      const helped = opsAide.find(o => key(o.label) === key(f.titre))?.count || 0;
      return `<li class="swipe-row">
        ${f.integree ? '' : `<button type="button" class="swipe-delete" data-delete="${esc(f.id)}" aria-label="Supprimer la fiche">✕</button>`}
        <div class="card fiche" data-id="${esc(f.id)}">
        <div class="card-head"><strong>${esc(f.titre)}</strong><span class="chevron">›</span></div>
        <div class="card-date">${done ? `Réalisée ${done} fois` : 'Pas encore réalisée'}${helped ? ` · aide ${helped} fois` : ''}${ficheImages(f.id).length ? ` · 🖼 ${plural(ficheImages(f.id).length, 'image')}` : ''}</div>
        </div>
      </li>`;
    }).join('') : '<li class="empty">Aucune fiche pour l’instant.<br>Touchez <b>+</b> pour créer une fiche d’opération.</li>'}</ul>
    <button class="fab" id="add-fiche" aria-label="Ajouter une fiche">+</button>`;
  // Toucher une fiche l'ouvre ; la glisser vers la gauche découvre la croix rouge de suppression.
  view.querySelectorAll('.swipe-row').forEach(row => {
    const card = $('.fiche', row);
    let start = null;
    let swiped = false;
    card.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; swiped = false; });
    card.addEventListener('pointermove', e => {
      if (!start || !$('.swipe-delete', row)) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) < 30 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
      view.querySelectorAll('.swipe-row.swiped').forEach(other => other !== row && other.classList.remove('swiped'));
      row.classList.toggle('swiped', dx < 0);
      swiped = true;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => card.addEventListener(type, () => { start = null; }));
    card.addEventListener('click', () => {
      if (swiped) { swiped = false; return; } // fin du glissement : ne pas ouvrir la fiche
      if (row.classList.contains('swiped')) { row.classList.remove('swiped'); return; }
      openFicheId = card.dataset.id; render(); window.scrollTo(0, 0);
    });
    $('.swipe-delete', row)?.addEventListener('click', () => {
      const f = store.data.fiches.find(x => x.id === card.dataset.id);
      if (!confirm(`Supprimer définitivement la fiche « ${f.titre} », et ses images ?`)) { row.classList.remove('swiped'); return; }
      deleteFiche(f);
      store.save();
      render();
    });
  });
  $('#add-fiche').addEventListener('click', () => openFicheForm());
  $('#dup-check')?.addEventListener('click', openDoublons);
  $('#bm-back').addEventListener('click', () => { fichesZone = null; render(); });
}

/* ---------- Fusion de fiches en double ---------- */

// Ressemblance de deux titres d'opération, même formulés autrement (« Clou tibial » / « Enclouage tibial »,
// « PTH » / « Prothèse totale de hanche ») : abréviations développées, synonymes ramenés à un même mot, mots trop
// généraux ignorés (fracture, ostéosynthèse, droit…), puis comparaison des racines (5 premières lettres).
const MOTS_VIDES = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', 'et', 'en', 'a', 'au', 'aux', 'par', 'sur', 'sous', 'avec', 'pour', 'un', 'une']);
const ABREVIATIONS = { pth: 'prothese totale hanche', ptg: 'prothese totale genou', pih: 'prothese intermediaire hanche', pte: 'prothese totale epaule',
  ecm: 'enclouage centromedullaire', lca: 'ligament croise anterieur', lcp: 'ligament croise posterieur', ost: 'osteosynthese', amo: 'ablation materiel', cc: 'canal carpien', rd: 'radius distal', esf: 'extremite superieure femur', fesf: 'fracture extremite superieure femur' };
const SYNONYMES = { enclouage: 'clou', clouage: 'clou', intramedullaire: 'clou', centromedullaire: 'clou', tibial: 'tibia', tibiale: 'tibia', femoral: 'femur', femorale: 'femur', humeral: 'humerus', humerale: 'humerus',
  poignet: 'radius', bimalleolaire: 'cheville', trimalleolaire: 'cheville', malleole: 'cheville', malleolaire: 'cheville', pilon: 'cheville', rotule: 'patella', rotulien: 'patella', patellaire: 'patella',
  cotyle: 'acetabulum', acetabulaire: 'acetabulum', claviculaire: 'clavicule', vertebral: 'rachis', lombaire: 'rachis', cervical: 'rachis', pertrochanterien: 'trochanter', pertrochanterienne: 'trochanter',
  trochanterien: 'trochanter', trochanterienne: 'trochanter', gamma: 'trochanter' };
const GENERAUX = new Set(['fracture', 'osteosynthese', 'reduction', 'prothese', 'totale', 'total', 'chirurgie', 'traitement', 'cure', 'reprise', 'ablation', 'materiel', 'droite', 'droit', 'gauche',
  'abord', 'voie', 'mise', 'place', 'pose', 'proximal', 'proximale', 'distal', 'distale', 'court', 'courte', 'long', 'longue', 'simple', 'ouverte', 'fermee', 'percutanee', 'externe', 'interne', 'dynamique']);
const FAIBLES = new Set(['clou', 'plaque', 'vis', 'broche', 'haubanage', 'fixateur', 'embrochage']); // implants : ne suffisent pas seuls
function racines(titre) {
  const mots = key(titre).replace(/[^a-z0-9]+/g, ' ').split(' ').filter(Boolean).flatMap(w => (ABREVIATIONS[w] || w).split(' '));
  const fortes = new Set(), faibles = new Set();
  for (let w of mots) {
    if (MOTS_VIDES.has(w) || w.length < 3) continue;
    w = SYNONYMES[w] || w;
    if (GENERAUX.has(w)) continue;
    (FAIBLES.has(w) ? faibles : fortes).add(w.slice(0, 5));
  }
  return { fortes, faibles };
}
function ressemble(t1, t2) {
  if (key(t1).replace(/[^a-z0-9]/g, '') === key(t2).replace(/[^a-z0-9]/g, '')) return true;
  const a = racines(t1), b = racines(t2);
  if (!a.fortes.size || !b.fortes.size) return !a.fortes.size && !b.fortes.size && a.faibles.size > 0 && [...a.faibles].every(w => b.faibles.has(w));
  const communes = [...a.fortes].filter(w => b.fortes.has(w)).length;
  return communes > 0 && communes / Math.min(a.fortes.size, b.fortes.size) >= 0.5;
}
// Groupes de fiches personnelles qui se ressemblent (au moins deux par groupe).
function similarGroups() {
  const fiches = store.data.fiches;
  const groupe = fiches.map((_, i) => i);
  const racine = i => (groupe[i] === i ? i : (groupe[i] = racine(groupe[i])));
  for (let i = 0; i < fiches.length; i++) for (let j = i + 1; j < fiches.length; j++) if (ressemble(fiches[i].titre, fiches[j].titre)) groupe[racine(j)] = racine(i);
  const parRacine = {};
  fiches.forEach((f, i) => (parRacine[racine(i)] ||= []).push(f));
  return Object.values(parRacine).filter(g => g.length > 1);
}
// Contenu d'une fiche : rubriques remplies, images, patients qui la portent (pour proposer la fiche à garder).
function poidsFiche(f) {
  const rubriques = (f.sections || []).filter(s => sectionHtml(s).replace(/<[^>]*>/g, '').trim()).length;
  const images = ficheImages(f.id).length + (f.sections || []).reduce((n, s) => n + ficheImages(`${f.id}/${s.id}`).length, 0);
  const patients = store.data.patients.filter(p => opsOf(p).some(o => key(o.operation) === key(f.titre))).length;
  return { rubriques, images, patients, total: rubriques * 3 + images * 2 + patients };
}
const deplaceImages = (de, vers) => {
  const liste = ficheImages(de);
  if (!liste.length) return;
  (store.data.ficheImages ||= {})[vers] = [...ficheImages(vers), ...liste];
  delete store.data.ficheImages[de];
};
// Fusionne les fiches « sources » dans « cible » : rubriques complétées (ou ajoutées), images, astuces,
// et les patients opérés sous l'ancien nom passent au nom de la fiche gardée.
function mergeFiches(cible, sources) {
  for (const src of sources) {
    for (const s of src.sections || []) {
      const html = sectionHtml(s);
      const vide = !html.replace(/<[^>]*>/g, '').trim();
      const t = (cible.sections ||= []).find(x => key(x.titre) === key(s.titre));
      if (t) {
        const actuel = sectionHtml(t);
        if (!vide) {
          if (!actuel.replace(/<[^>]*>/g, '').trim()) t.html = html;
          else if (actuel !== html) t.html = `${actuel}<p><i>— Ajouté depuis « ${esc(src.titre)} » :</i></p>${html}`;
          delete t.texte;
        }
        deplaceImages(`${src.id}/${s.id}`, `${cible.id}/${t.id}`);
      } else if (!vide || ficheImages(`${src.id}/${s.id}`).length) {
        cible.sections.push({ id: s.id, titre: s.titre, html });
        deplaceImages(`${src.id}/${s.id}`, `${cible.id}/${s.id}`);
      }
    }
    if (!cible.entete && src.entete) cible.entete = src.entete;
    deplaceImages(src.id, cible.id);
    const a = store.data.astuces[cible.id], b = store.data.astuces[src.id];
    if (b) store.data.astuces[cible.id] = typeof a === 'string' && typeof b === 'string' ? `${a}\n\n${b}` : (a || b);
    delete store.data.astuces[src.id];
    for (const p of store.data.patients) {
      if (key(p.operation) === key(src.titre)) p.operation = cible.titre;
      for (const o of p.autres || []) if (key(o.operation) === key(src.titre)) o.operation = cible.titre;
    }
    store.data.fiches = store.data.fiches.filter(x => x.id !== src.id);
  }
  store.save();
}
const resumeFiche = f => { const w = poidsFiche(f); const s = w.rubriques > 1 ? 's' : ''; return [`${w.rubriques} rubrique${s} remplie${s}`, w.images ? plural(w.images, 'image') : '', w.patients ? plural(w.patients, 'patient') : ''].filter(Boolean).join(' · '); };

// Fenêtre des doublons : pour chaque groupe, on choisit la fiche à garder (celle qui a le plus de contenu est proposée).
function openDoublons() {
  const groupes = similarGroups();
  if (!groupes.length) { closeSheet(); render(); return; }
  openSheet(`
    <h2>Fiches en double</h2>
    <p class="hint">Décochez les fiches qui ne sont pas la même opération, choisissez celle à <b>garder</b> : le contenu des autres y est ajouté (rubriques, images, astuces) et leurs patients passent sous son nom.</p>
    ${groupes.map((g, i) => {
      const garde = g.reduce((m, f) => (poidsFiche(f).total > poidsFiche(m).total ? f : m), g[0]);
      return `<div class="set-group dup-group" data-groupe="${i}">${g.map(f => `
        <div class="set-row dup-row"><input type="checkbox" class="dup-inclus" value="${esc(f.id)}" checked aria-label="Inclure dans la fusion">
          <span class="set-name"><b>${esc(f.titre)}</b><small>${esc(resumeFiche(f))}</small></span>
          <label class="dup-garde"><input type="radio" name="garde-${i}" value="${esc(f.id)}"${f === garde ? ' checked' : ''}>garder</label></div>`).join('')}
        <button type="button" class="btn primary dup-merge" data-groupe="${i}">Fusionner</button>
      </div>`;
    }).join('')}
    <button class="btn ghost set-close" id="cancel">Fermer</button>`);
  $('#cancel').addEventListener('click', () => { closeSheet(); render(); });
  sheetBody.querySelectorAll('.dup-merge').forEach(b => b.addEventListener('click', () => {
    const bloc = b.closest('.dup-group');
    const inclus = new Set([...bloc.querySelectorAll('.dup-inclus:checked')].map(c => c.value));
    const id = bloc.querySelector(`input[name="garde-${b.dataset.groupe}"]:checked`).value;
    const g = groupes[Number(b.dataset.groupe)].filter(f => inclus.has(f.id) || f.id === id);
    const cible = g.find(f => f.id === id);
    if (g.length < 2) { alert('Cochez au moins deux fiches à fusionner.'); return; }
    if (!confirm(`Fusionner ${g.filter(f => f !== cible).map(f => `« ${f.titre} »`).join(', ')} dans « ${cible.titre} » ?`)) return;
    mergeFiches(cible, g.filter(f => f !== cible));
    toast(`Fusionnées dans « ${cible.titre} »`);
    openDoublons();
  }));
}

// Fusion manuelle depuis une fiche : on choisit l'autre fiche, dont le contenu rejoint celle-ci.
function openMergeWith(cible) {
  const autres = store.data.fiches.filter(f => f.id !== cible.id).sort((a, b) => Number(ressemble(b.titre, cible.titre)) - Number(ressemble(a.titre, cible.titre)) || a.titre.localeCompare(b.titre, 'fr'));
  openSheet(`
    <h2>Fusionner avec…</h2>
    <p class="hint">La fiche choisie est ajoutée à « ${esc(cible.titre)} », puis supprimée ; ses patients passent sous ce nom.</p>
    <div class="set-group">${autres.map(f => `
      <button type="button" class="set-row" data-src="${esc(f.id)}"><span class="set-name"><b>${esc(f.titre)}</b><small>${esc(resumeFiche(f))}</small></span><span class="set-chev">›</span></button>`).join('') || '<p class="empty small">Aucune autre fiche.</p>'}</div>
    <button class="btn ghost set-close" id="cancel">Annuler</button>`);
  $('#cancel').addEventListener('click', closeSheet);
  sheetBody.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => {
    const src = store.data.fiches.find(f => f.id === b.dataset.src);
    if (!confirm(`Ajouter « ${src.titre} » à « ${cible.titre} » puis supprimer « ${src.titre} » ?`)) return;
    mergeFiches(cible, [src]);
    closeSheet(); render(); toast('Fiches fusionnées');
  }));
}

// Retire une fiche personnelle avec tout ce qui lui est rattaché (astuces, images de la fiche et de ses rubriques).
function deleteFiche(f) {
  store.data.fiches = store.data.fiches.filter(x => x.id !== f.id);
  delete store.data.astuces[f.id];
  dropImages(f.id);
  (f.sections || []).forEach(sec => dropImages(`${f.id}/${sec.id}`));
}

// Rubriques d'une fiche. Fiche fournie avec l'appli : texte d'origine, remplacé par la version modifiée
// sur l'appareil s'il y en a une (ficheEdits), plus les rubriques ajoutées. Fiche personnelle : ses propres rubriques.
// Renumérote les titres qui commencent par un numéro (« 3. INSTALLATION ») selon leur place actuelle,
// pour que la suite reste 1, 2, 3… après une suppression. Les titres sans numéro restent tels quels.
function renumber(sections) {
  let n = 0;
  return sections.map(sec => {
    const numbered = sec.titre.match(/^\d+\s*[.)]\s*(.*)$/);
    return numbered ? { ...sec, titre: `${++n}. ${numbered[1]}` } : sec;
  });
}

function ficheSections(f) {
  if (!f.integree) {
    f.sections ||= f.contenu ? [{ id: newId(), titre: 'Fiche', texte: f.contenu }] : []; // anciennes fiches à texte unique
    return renumber(f.sections.map(sec => ({ ...sec, perso: true })));
  }
  const edits = store.data.ficheEdits?.[f.id] || {};
  return renumber([
    ...f.sections.map(sec => {
      const id = key(sec.titre);
      const edited = edits.sections?.[id];
      return { id, ...(edited || sec), modifiee: !!edited };
    }).filter(sec => !edits.hidden?.includes(sec.id)), // rubriques d'origine supprimées par l'utilisateur
    ...(edits.extras || []).map(sec => ({ ...sec, perso: true })),
  ]);
}

// Liste où vivent les rubriques ajoutées par l'utilisateur pour cette fiche.
function persoSections(f) {
  if (!f.integree) return store.data.fiches.find(x => x.id === f.id).sections;
  const edits = (store.data.ficheEdits ||= {})[f.id] ||= {};
  return edits.extras ||= [];
}

// Texte d'origine d'une rubrique (issu des fiches Word) -> HTML : « - » puce, « - » en retrait sous-puce, « # » sous-titre, **gras**.
function renderTexte(texte) {
  const inline = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const out = [];
  let inList = false;
  for (const raw of String(texte || '').split('\n')) {
    const bullet = raw.match(/^(\s*)[-•]\s+(.*)$/);
    if (bullet) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li${bullet[1].length >= 2 ? ' class="sub"' : ''}>${inline(bullet[2])}</li>`);
      continue;
    }
    if (inList) { out.push('</ul>'); inList = false; }
    const line = raw.trim();
    if (!line) continue;
    out.push(line.startsWith('#') ? `<h4>${inline(line.replace(/^#+\s*/, ''))}</h4>` : `<p>${inline(line)}</p>`);
  }
  if (inList) out.push('</ul>');
  return out.join('');
}

// Ne garde du HTML saisi dans l'éditeur (ou venu d'une sauvegarde) que la mise en forme prévue : aucun script, lien ni style libre.
const SAFE_TAGS = new Set(['B', 'I', 'U', 'S', 'P', 'DIV', 'BR', 'UL', 'OL', 'LI', 'H4', 'MARK', 'BLOCKQUOTE']);
const TAG_ALIASES = { STRONG: 'B', EM: 'I', STRIKE: 'S', DEL: 'S', H1: 'H4', H2: 'H4', H3: 'H4', H5: 'H4', H6: 'H4' };
// Couleurs de texte proposées par l'éditeur ; enregistrées sous forme de classe (red, blue, green).
const TEXT_COLORS = { red: '#e0392b', blue: '#1f7fe0', green: '#1f9d55' };
const HIGHLIGHT = '#fff2a8';
const cssColor = value => { const probe = document.createElement('span'); probe.style.color = value; return probe.style.color; };
const COLOR_CLASSES = Object.fromEntries(Object.entries(TEXT_COLORS).map(([name, hex]) => [cssColor(hex), name]));

function colorClass(el) {
  const known = Object.keys(TEXT_COLORS).find(name => el.classList.contains(name));
  if (known) return known;
  const value = el.tagName === 'FONT' ? el.getAttribute('color') : el.style.color;
  return (value && COLOR_CLASSES[cssColor(value)]) || null;
}

function isHighlighted(el) {
  const bg = el.style.backgroundColor;
  return el.tagName === 'MARK' || (!!bg && !['transparent', 'rgba(0, 0, 0, 0)', 'initial', 'inherit'].includes(bg));
}

function sanitizeHtml(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = String(html || '');
  const walk = node => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) continue;
      if (child.nodeType !== Node.ELEMENT_NODE || ['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED'].includes(child.tagName)) { child.remove(); continue; }
      walk(child);
      const color = colorClass(child);
      const marked = isHighlighted(child);
      const tag = TAG_ALIASES[child.tagName] || (SAFE_TAGS.has(child.tagName) ? child.tagName : null);
      if (!tag && !color && !marked) { child.replaceWith(...child.childNodes); continue; }
      const clean = document.createElement(tag || (marked ? 'MARK' : 'SPAN'));
      if (tag === 'LI' && child.classList.contains('sub')) clean.className = 'sub';
      // surlignage et couleur portés par un style : recréés avec <mark> et une classe de couleur
      let holder = clean;
      if (marked && clean.tagName !== 'MARK') { holder = holder.appendChild(document.createElement('mark')); }
      if (color) {
        if (holder.tagName !== 'SPAN') holder = holder.appendChild(document.createElement('span'));
        holder.className = color;
      }
      holder.append(...child.childNodes);
      child.replaceWith(clean);
    }
  };
  walk(tpl.content);
  return tpl.innerHTML;
}

// Une rubrique modifiée dans l'appli est enregistrée en HTML ; sinon on part du texte d'origine.
const sectionHtml = sec => (sec.html != null ? sanitizeHtml(sec.html) : renderTexte(sec.texte));
// Rubriques qui proposent un bouton photo, selon leur titre : installation, temps opératoires / voie d'abord.
function sectionPhotoLabel(sec) {
  const k = key(sec.titre);
  if (k.includes('installation')) return 'Ajouter une photo de l’installation';
  if (k.includes('temps op') || k.includes('temps chir') || k.includes('voie d')) return 'Ajouter une photo de la voie d’abord';
  return null;
}

// Rubriques d'une fiche vierge, créée quand une opération est saisie pour la première fois.
const FICHE_MODELE = ['1. INDICATIONS', '2. PLANIFICATION PRÉOPÉRATOIRE', '3. INSTALLATION AU BLOC', '4. CHAMPAGE',
  '5. TEMPS OPÉRATOIRES DÉTAILLÉS', '6. SUITES OPÉRATOIRES', '7. COMPLICATIONS À SURVEILLER'];

function createBlankFiche(titre) {
  const fiche = { id: newId(), titre, sections: FICHE_MODELE.map(t => ({ id: newId(), titre: t, html: '' })) };
  store.data.fiches.push(fiche);
  return fiche;
}

// Crée la fiche si l'opération n'a jamais été saisie pour un autre patient et qu'aucune fiche ne porte ce nom.
function ficheForNewOperation(operation, patientId) {
  const k = key(operation);
  if (!k) return null;
  if (store.data.patients.some(p => p.id !== patientId && opsOf(p).some(o => key(o.operation) === k))) return null;
  if (allFiches().some(f => key(f.titre) === k)) return null;
  return createBlankFiche(operation.trim());
}

// Renomme une fiche (personnelle ou intégrée).
function renameFiche(f, titre) {
  if (f.integree) ((store.data.ficheEdits ||= {})[f.id] ||= {}).titre = titre;
  else { const own = store.data.fiches.find(x => x.id === f.id); if (own) own.titre = titre; }
}

// À la modification d'un patient : chaque opération dont le nom change (même position dans la liste) entraîne sa fiche.
// Si d'autres patients portent encore l'ancien nom, on propose de les renommer aussi (sinon la fiche garde l'ancien nom).
// Renvoie les nouveaux noms (clés) déjà pris en charge, pour ne pas créer de fiche vierge en double.
function renameOperations(patient, ops) {
  const done = new Set();
  done.renamed = [];
  opsOf(patient).forEach((old, i) => {
    const neu = ops[i];
    if (!neu) return;
    const kOld = key(old.operation), kNew = key(neu.operation);
    if (!kOld || !kNew || kOld === kNew) return;
    const fiche = allFiches().find(f => key(f.titre) === kOld);
    if (!fiche) return;
    if (allFiches().some(f => key(f.titre) === kNew)) { done.add(kNew); return; } // une fiche porte déjà le nouveau nom : on s'y rattache
    const autres = store.data.patients.filter(p => p.id !== patient.id && opsOf(p).some(o => key(o.operation) === kOld));
    if (autres.length) {
      if (!confirm(`${plural(autres.length, 'autre patient')} ${autres.length > 1 ? 'ont' : 'a'} aussi « ${old.operation} ». Renommer l’opération chez eux et la fiche en « ${neu.operation} » ?`)) return;
      for (const p of autres) {
        if (key(p.operation) === kOld) p.operation = neu.operation;
        for (const o of p.autres || []) if (key(o.operation) === kOld) o.operation = neu.operation;
      }
    }
    renameFiche(fiche, neu.operation);
    done.add(kNew);
    done.renamed.push(neu.operation);
  });
  return done;
}

// Une seule fois : fiches vierges pour les opérations déjà saisies avant l'arrivée de cette fonction.
function initAutoFiches() {
  if (store.data.autoFiches) return;
  for (const op of operationsStats()) {
    if (!allFiches().some(f => key(f.titre) === key(op.label))) createBlankFiche(op.label);
  }
  store.data.autoFiches = true;
  store.save();
}

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.append(el);
  setTimeout(() => el.remove(), 4000);
}

// Bloc « vignettes + bouton d'ajout » pour une liste d'images (fiche entière, ou rubrique : clé « idFiche/idRubrique »).
const imageBlock = (imgKey, label) => `
  <div class="img-block" data-key="${esc(imgKey)}">
    <div class="radio-grid"></div>
    <label class="btn ghost file">${label}<input type="file" accept="image/*" multiple hidden></label>
  </div>`;

// Branche les blocs d'images affichés : enregistrées dès l'ajout, sans bouton de validation.
function mountImageBlocks() {
  view.querySelectorAll('.img-block').forEach(block => {
    const imgKey = block.dataset.key;
    const grid = $('.radio-grid', block);
    const paint = async () => {
      const items = await Promise.all(ficheImages(imgKey).map(async iid => ({ iid, blob: await radios.get(iid).catch(() => null) })));
      if (!grid.isConnected) return;
      grid.innerHTML = items.map(({ iid, blob }) => {
        if (!blob) return '';
        const url = URL.createObjectURL(blob);
        ficheUrls.push(url);
        return `<div class="radio-thumb"><img src="${url}" data-view alt="Image de la fiche"><button type="button" data-remove="${esc(iid)}" aria-label="Retirer cette image">✕</button></div>`;
      }).join('');
    };
    grid.addEventListener('click', e => {
      if (e.target.dataset.remove) {
        if (!confirm('Retirer cette image de la fiche ?')) return;
        const iid = e.target.dataset.remove;
        store.data.ficheImages[imgKey] = ficheImages(imgKey).filter(x => x !== iid);
        if (!store.data.ficheImages[imgKey].length) delete store.data.ficheImages[imgKey];
        store.save();
        radios.remove(iid);
        paint();
      } else if ('view' in e.target.dataset) viewGrid(grid, e.target);
    });
    $('input', block).addEventListener('change', async e => {
      for (const file of [...e.target.files]) {
        try {
          const iid = newId();
          await radios.put(iid, await shrinkImage(file));
          store.data.ficheImages[imgKey] = [...ficheImages(imgKey), iid];
          store.save();
        } catch (err) {
          alert('Cette image n’a pas pu être ajoutée.');
        }
      }
      e.target.value = '';
      paint();
    });
    paint();
  });
}

// Efface les images rattachées à une clé (fiche ou rubrique).
function dropImages(imgKey) {
  ficheImages(imgKey).forEach(iid => radios.remove(iid));
  delete store.data.ficheImages?.[imgKey];
}

const openSections = new Set(); // rubriques dépliées, gardées le temps de la session

function renderFiche() {
  const f = allFiches().find(x => x.id === openFicheId);
  if (!f) { openFicheId = null; return renderFiches(); }
  $('#title').textContent = f.titre;
  const sections = ficheSections(f);
  const hidden = (f.integree && store.data.ficheEdits?.[f.id]?.hidden) || [];
  // Astuces : commentaires de tous les patients ayant eu cette opération, les plus récents d'abord.
  const tips = store.data.patients
    .flatMap(p => opsOf(p).filter(o => key(o.operation) === key(f.titre) && o.commentaire).map(o => ({ p, texte: o.commentaire })))
    .sort((a, b) => (b.p.date || '').localeCompare(a.p.date || ''));
  view.innerHTML = `
    <button class="back" id="back">‹ Toutes les fiches</button>
    <section class="fiche-images">
      <h2>🖼 Mes images</h2>
      ${imageBlock(f.id, 'Ajouter une image')}
    </section>
    <details class="section astuces" data-id="__astuces"${openSections.has(`${f.id}/__astuces`) ? ' open' : ''}>
      <summary><span>💡 Astuces</span><span class="tip-count">${tips.length}</span></summary>
      <div class="fiche-content">${tips.length ? tips.map(({ p, texte }) => `
        <button type="button" class="tip" data-patient="${esc(p.id)}">
          <span class="tip-who"><strong>${esc((p.nom || '').toUpperCase())} ${esc(p.prenom)}</strong> · ${esc(frDate(p.date))}${isAide(p) ? ' · aide' : ''}</span>
          <span class="tip-text">${esc(texte)}</span>
        </button>`).join('') : `<p><i>Les commentaires que vous écrivez sur les patients opérés de « ${esc(f.titre)} » se regroupent ici.</i></p>`}
      </div>
    </details>
    ${f.entete ? `<p class="fiche-entete">${esc(f.entete)}</p>` : ''}
    <div class="sections">${sections.map(sec => {
      const imgKey = `${f.id}/${sec.id}`;
      return `
      <div class="section-row">
      <button type="button" class="swipe-delete" data-delete="${esc(sec.id)}" aria-label="Supprimer la rubrique">✕</button>
      <details class="section" data-id="${esc(sec.id)}"${openSections.has(imgKey) ? ' open' : ''}>
        <summary><span>${esc(sec.titre)}</span><button type="button" class="edit-section" data-edit="${esc(sec.id)}">Modifier</button></summary>
        <div class="fiche-content">
          ${sectionHtml(sec) || '<p><i>Rubrique vide : touchez « Modifier » pour la remplir.</i></p>'}
          ${sectionPhotoLabel(sec) || ficheImages(imgKey).length ? imageBlock(imgKey, sectionPhotoLabel(sec) || 'Ajouter une photo') : ''}
        </div>
      </details>
      </div>`;
    }).join('')}</div>
    <div class="actions column">
      <button class="btn ghost" id="add-section">+ Ajouter une rubrique</button>
      ${hidden.length ? `<button class="btn ghost" id="restore-sections">Rétablir ${hidden.length > 1 ? `les ${hidden.length} rubriques supprimées` : 'la rubrique supprimée'}</button>` : ''}
      <button class="btn ghost" id="edit-fiche">${f.integree ? 'Renommer la fiche' : 'Renommer ou supprimer la fiche'}</button>
      ${f.integree ? '' : '<button class="btn ghost" id="merge-fiche">Fusionner avec une autre fiche</button>'}
    </div>`;
  view.querySelectorAll('.section').forEach(d => d.addEventListener('toggle', () => {
    openSections[d.open ? 'add' : 'delete'](`${f.id}/${d.dataset.id}`);
  }));
  view.querySelectorAll('.edit-section').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); // le bouton est dans le titre : ne pas replier/déplier la rubrique
    openSectionForm(f, sections.find(sec => sec.id === b.dataset.edit));
  }));
  $('#add-section').addEventListener('click', () => openSectionForm(f));
  // Une astuce touchée ouvre la fiche du patient d'où elle vient.
  view.querySelectorAll('.tip').forEach(b => b.addEventListener('click', () => openPatientForm(b.dataset.patient)));

  // Glisser un titre vers la gauche découvre la croix rouge de suppression ; vers la droite, ou toucher ailleurs, la referme.
  view.querySelectorAll('.section-row').forEach(row => {
    const summary = $('summary', row);
    let start = null;
    let swiped = false;
    summary.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; swiped = false; });
    summary.addEventListener('pointermove', e => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) < 30 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return;
      view.querySelectorAll('.section-row.swiped').forEach(other => other !== row && other.classList.remove('swiped'));
      row.classList.toggle('swiped', dx < 0);
      swiped = true;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => summary.addEventListener(type, () => { start = null; }));
    summary.addEventListener('click', e => {
      if (swiped) { e.preventDefault(); swiped = false; } // le glissement ne doit pas déplier la rubrique
      else if (row.classList.contains('swiped')) { e.preventDefault(); row.classList.remove('swiped'); }
    });
    $('.swipe-delete', row).addEventListener('click', () => {
      const sec = sections.find(x => x.id === row.querySelector('.section').dataset.id);
      if (!confirm(`Supprimer la rubrique « ${sec.titre} » ?`)) { row.classList.remove('swiped'); return; }
      if (sec.perso) {
        const list = persoSections(f);
        list.splice(list.findIndex(x => x.id === sec.id), 1);
        dropImages(`${f.id}/${sec.id}`);
      } else {
        // rubrique d'origine : seulement masquée, pour pouvoir la rétablir
        const edits = (store.data.ficheEdits ||= {})[f.id] ||= {};
        (edits.hidden ||= []).push(sec.id);
      }
      store.save();
      render();
    });
  });
  $('#restore-sections')?.addEventListener('click', () => {
    delete store.data.ficheEdits[f.id].hidden;
    store.save();
    render();
  });
  $('#back').addEventListener('click', () => { openFicheId = null; render(); });
  $('#edit-fiche').addEventListener('click', () => (f.integree ? openRenameForm(f) : openFicheForm(f.id)));
  $('#merge-fiche')?.addEventListener('click', () => openMergeWith(store.data.fiches.find(x => x.id === f.id)));
  mountImageBlocks();
}

function openFicheForm(id) {
  const existing = store.data.fiches.find(f => f.id === id);
  const f = existing || { titre: '' };
  openSheet(`
    <h2>${existing ? 'Renommer la fiche' : 'Nouvelle fiche'}</h2>
    <form id="fiche-form">
      <label>Opération<input name="titre" value="${esc(f.titre)}" autocomplete="off" required></label>
      ${existing ? '' : '<p class="hint">Vous ajouterez ensuite les rubriques (indications, installation, temps opératoires…) une par une.</p>'}
      <div class="actions">
        ${existing ? '<button type="button" class="btn danger" id="delete-fiche">Supprimer</button>' : ''}
        <button type="button" class="btn ghost" id="cancel">Annuler</button>
        <button type="submit" class="btn primary">Enregistrer</button>
      </div>
    </form>`);
  $('#cancel').addEventListener('click', closeSheet);
  $('#delete-fiche')?.addEventListener('click', () => {
    if (!confirm(`Supprimer définitivement la fiche « ${f.titre} », et ses images ?`)) return;
    deleteFiche(f);
    openFicheId = null;
    store.save(); closeSheet(); render();
  });
  $('#fiche-form').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const titre = data.get('titre').trim();
    if (existing) existing.titre = titre;
    else {
      const fiche = { id: newId(), titre, sections: [] };
      store.data.fiches.push(fiche);
      openFicheId = fiche.id; // on ouvre la nouvelle fiche pour y ajouter ses rubriques
    }
    store.save(); closeSheet(); render();
  });
}

// Renommer une fiche fournie avec l'appli : le nouveau nom est gardé sur l'appareil.
function openRenameForm(f) {
  const original = FICHES_INTEGREES.find(x => x.id === f.id).titre;
  openSheet(`
    <h2>Renommer la fiche</h2>
    <form id="rename-form">
      <label>Nom de la fiche<input name="titre" value="${esc(f.titre)}" autocomplete="off" required></label>
      <div class="actions">
        <button type="button" class="btn ghost" id="cancel">Annuler</button>
        <button type="submit" class="btn primary">Enregistrer</button>
      </div>
    </form>`);
  $('#cancel').addEventListener('click', closeSheet);
  $('#rename-form').addEventListener('submit', e => {
    e.preventDefault();
    const titre = new FormData(e.target).get('titre').trim();
    const edits = (store.data.ficheEdits ||= {})[f.id] ||= {};
    if (titre === original) delete edits.titre; else edits.titre = titre;
    store.save(); closeSheet(); render();
  });
}

// Ajout ou modification d'une rubrique (sec absent = nouvelle rubrique), avec éditeur de texte mis en forme.
function openSectionForm(f, sec) {
  openSheet(`
    <h2>${sec ? 'Modifier la rubrique' : 'Nouvelle rubrique'}</h2>
    <form id="section-form">
      <label>Titre<input name="titre" value="${esc(sec?.titre || '')}" autocomplete="off" required></label>
      <div class="field">Contenu
        <div class="toolbar" id="toolbar">
          <div class="tool-group">
            <button type="button" data-cmd="undo" aria-label="Annuler la dernière modification">↶</button>
            <button type="button" data-cmd="redo" aria-label="Rétablir">↷</button>
          </div>
          <div class="tool-group">
            <button type="button" data-cmd="bold" aria-label="Gras"><b>G</b></button>
            <button type="button" data-cmd="italic" aria-label="Italique"><i>I</i></button>
            <button type="button" data-cmd="underline" aria-label="Souligné"><u>S</u></button>
            <button type="button" data-cmd="strikeThrough" aria-label="Barré"><s>ab</s></button>
          </div>
          <div class="tool-group">
            <button type="button" data-cmd="color" data-value="" aria-label="Couleur normale">A</button>
            <button type="button" data-cmd="color" data-value="red" aria-label="Texte rouge"><span class="red">A</span></button>
            <button type="button" data-cmd="color" data-value="blue" aria-label="Texte bleu"><span class="blue">A</span></button>
            <button type="button" data-cmd="color" data-value="green" aria-label="Texte vert"><span class="green">A</span></button>
            <button type="button" data-cmd="highlight" aria-label="Surligner"><mark>ab</mark></button>
          </div>
          <div class="tool-group">
            <button type="button" data-cmd="insertUnorderedList" aria-label="Liste à puces">• Liste</button>
            <button type="button" data-cmd="insertOrderedList" aria-label="Liste numérotée">1. Liste</button>
            <button type="button" data-cmd="outdent" aria-label="Diminuer le retrait">⇤</button>
            <button type="button" data-cmd="indent" aria-label="Augmenter le retrait">⇥</button>
          </div>
          <div class="tool-group">
            <button type="button" data-cmd="h4">Sous-titre</button>
            <button type="button" data-cmd="removeFormat" aria-label="Effacer la mise en forme">Effacer</button>
          </div>
        </div>
        <div class="editor fiche-content" id="editor" contenteditable="true" role="textbox" aria-multiline="true"></div>
      </div>
      <p class="hint">Sélectionnez du texte puis touchez un bouton : gras, italique, souligné, barré, couleur ou surlignage. <b>⇥</b> crée une sous-puce, <b>↶</b> annule la dernière modification, « Effacer » retire la mise en forme.</p>
      <div class="actions">
        ${sec?.perso ? '<button type="button" class="btn danger" id="delete-section">Supprimer</button>' : ''}
        ${sec?.modifiee ? '<button type="button" class="btn danger" id="reset-section">Rétablir l’original</button>' : ''}
        <button type="button" class="btn ghost" id="cancel">Annuler</button>
        <button type="submit" class="btn primary">Enregistrer</button>
      </div>
    </form>`);
  const editor = $('#editor');
  const toolbar = $('#toolbar');
  editor.innerHTML = sec ? sectionHtml(sec) : '';

  // Boutons de mise en forme : ils agissent sur la sélection, sans faire perdre le curseur à l'éditeur.
  const paintToolbar = () => ['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList'].forEach(cmd => {
    $(`[data-cmd="${cmd}"]`, toolbar).classList.toggle('on', document.queryCommandState(cmd));
  });
  // La sélection touche-t-elle du texte déjà surligné ? (pour que le bouton retire le surlignage au lieu d'en remettre)
  const selectionHighlighted = () => {
    const selection = getSelection();
    if (!selection.rangeCount) return false;
    const range = selection.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    const marks = 'mark, [style*="background"]';
    const around = el.closest(marks);
    if (around && around !== editor && editor.contains(around)) return true;
    return [...el.querySelectorAll(marks)].some(m => editor.contains(m) && range.intersectsNode(m));
  };
  ['pointerdown', 'mousedown'].forEach(type => toolbar.addEventListener(type, e => e.preventDefault()));
  toolbar.addEventListener('click', e => {
    const button = e.target.closest('button');
    const cmd = button?.dataset.cmd;
    if (!cmd) return;
    editor.focus();
    // couleur « normale » : celle du texte courant, que l'enregistrement ne garde pas comme couleur
    if (cmd === 'color') document.execCommand('foreColor', false, TEXT_COLORS[button.dataset.value] || getComputedStyle(editor).color);
    else if (cmd === 'highlight') {
      const color = selectionHighlighted() ? 'transparent' : HIGHLIGHT;
      if (!document.execCommand('hiliteColor', false, color)) document.execCommand('backColor', false, color);
    } else if (cmd === 'h4') document.execCommand('formatBlock', false, document.queryCommandValue('formatBlock').toLowerCase() === 'h4' ? 'p' : 'h4');
    else document.execCommand(cmd);
    paintToolbar();
  });
  ['keyup', 'mouseup', 'touchend', 'focus'].forEach(type => editor.addEventListener(type, paintToolbar));

  const done = () => { store.save(); closeSheet(); render(); };
  $('#cancel').addEventListener('click', closeSheet);
  $('#delete-section')?.addEventListener('click', () => {
    if (!confirm(`Supprimer définitivement la rubrique « ${sec.titre} » ?`)) return;
    const list = persoSections(f);
    list.splice(list.findIndex(x => x.id === sec.id), 1);
    dropImages(`${f.id}/${sec.id}`);
    done();
  });
  $('#reset-section')?.addEventListener('click', () => {
    if (!confirm('Abandonner vos modifications et revenir au texte d’origine de cette rubrique ?')) return;
    delete store.data.ficheEdits[f.id].sections[sec.id];
    done();
  });
  $('#section-form').addEventListener('submit', e => {
    e.preventDefault();
    const titre = new FormData(e.target).get('titre').trim();
    const html = editor.textContent.trim() ? sanitizeHtml(editor.innerHTML) : '';
    if (!sec) {
      const added = { id: newId(), titre, html };
      persoSections(f).push(added);
      openSections.add(`${f.id}/${added.id}`);
    } else if (sec.perso) {
      const target = persoSections(f).find(x => x.id === sec.id);
      Object.assign(target, { titre, html });
      delete target.texte; // ancien format texte, remplacé par la version mise en forme
    } else {
      // rubrique d'origine : la version modifiée est gardée à part, sous le même identifiant
      const edits = (store.data.ficheEdits ||= {})[f.id] ||= {};
      (edits.sections ||= {})[sec.id] = { titre, html };
    }
    done();
  });
}

/* ---------- Réglages : sauvegarde ---------- */

function openSettings() {
  const lastBackup = backup.state.date ? new Date(backup.state.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : 'jamais';
  const images = store.data.patients.reduce((n, p) => n + (p.radios?.length || 0), 0) + Object.values(store.data.ficheImages || {}).flat().length;
  const row = (id, icon, color, name, value = '') => `
    <button type="button" class="set-row" id="${id}"><span class="set-ico" style="background:${color}">${icon}</span><span class="set-name">${name}</span><span class="set-value">${value}</span><span class="set-chev">›</span></button>`;
  const fileRow = (id, icon, color, name) => `
    <label class="set-row"><span class="set-ico" style="background:${color}">${icon}</span><span class="set-name">${name}</span><span class="set-chev">›</span><input type="file" id="${id}"${id === 'import' ? '' : ' accept="application/json,.json"'} hidden></label>`;
  const info = (icon, color, name, value) => `
    <div class="set-row static"><span class="set-ico" style="background:${color}">${icon}</span><span class="set-name">${name}</span><span class="set-value">${value}</span></div>`;

  openSheet(`
    <h2>Réglages</h2>

    <div class="set-title">Apparence</div>
    <div class="set-group">
      <div class="set-row block">
        <div class="set-head"><span class="set-ico" style="background:#5f6f82">🌗</span><span class="set-name">Mode</span></div>
        <div class="segmented small" id="theme-choice">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([value, label]) => `
          <label><input type="radio" name="theme" value="${value}"${prefs.data.theme === value ? ' checked' : ''}><span>${label}</span></label>`).join('')}
        </div>
      </div>
      <div class="set-row block">
        <div class="set-head"><span class="set-ico" style="background:var(--accent)">🎨</span><span class="set-name">Couleur de l’appli</span><span class="set-value" id="accent-name"></span></div>
        <div class="swatches" id="accent-choice">${ACCENTS.map(([name, color]) => `
          <button type="button" data-accent="${color}" style="--c:${color}" aria-label="${name}"></button>`).join('')}
        </div>
      </div>
    </div>
    <p class="set-note">« Automatique » suit le mode clair ou sombre de votre téléphone.</p>

    <div class="set-title">Sauvegarde</div>
    <div class="set-group">
      ${row('export', '💾', '#2fa56a', 'Sauvegarder mes données', lastBackup)}
      ${row('chiffrement', '🔒', '#5f6f82', 'Chiffrement', prefs.data.motDePasse ? 'activé' : 'désactivé')}
      ${fileRow('import', '↩︎', '#ef8a24', 'Restaurer une sauvegarde')}
      ${row('versions', '🕘', '#12a5a5', 'Versions automatiques')}
      <div class="set-row static"><span class="set-ico" style="background:#e5484d">🔔</span><span class="set-name">Rappel de sauvegarde</span>
        <select id="rappel" aria-label="Rappel de sauvegarde">${[[5, 'Tous les 5 patients'], [10, 'Tous les 10 patients'], [20, 'Tous les 20 patients'], [0, 'Jamais']].map(([value, label]) => `
          <option value="${value}"${prefs.data.rappel === value ? ' selected' : ''}>${label}</option>`).join('')}
        </select><span class="set-chev">›</span>
      </div>
    </div>
    <p class="set-note">Patients, radios, fiches et images sont enregistrés <b>uniquement sur cet appareil</b>. Une version est gardée automatiquement chaque jour (14 jours), mais elle disparaît avec l’appli : pour une vraie sauvegarde, choisissez « Enregistrer dans Fichiers » puis iCloud Drive. Avec le chiffrement, le fichier est illisible sans votre mot de passe.</p>

    <div class="set-title">Fiches</div>
    <div class="set-group">
      ${fileRow('import-fiches', '📋', '#7c5ce6', 'Importer des fiches')}
    </div>
    <p class="set-note">Ajoute les fiches d’un fichier sans toucher à vos patients.</p>

    <div class="set-title">Application</div>
    <div class="set-group">
      ${row('share-app', '↗︎', '#2f8fed', 'Partager l’appli')}
      ${row('show-tuto', '❔', '#12a5a5', 'Guide d’installation et de sauvegarde')}
    </div>
    <p class="set-note">Le partage envoie seulement le lien du site, jamais vos données.</p>

    <div class="set-title">Contenu de l’appareil</div>
    <div class="set-group">
      ${info('🩺', '#2f8fed', 'Patients', store.data.patients.length)}
      ${info('📋', '#7c5ce6', 'Fiches', allFiches().length)}
      ${info('🩻', '#5f6f82', 'Radios et images', images)}
    </div>

    <button class="btn ghost set-close" id="cancel">Fermer</button>`);

  // Apparence : appliquée tout de suite, sans bouton de validation.
  const paintAccent = () => {
    sheetBody.querySelectorAll('#accent-choice button').forEach(b => b.classList.toggle('on', b.dataset.accent === prefs.data.accent));
    $('#accent-name').textContent = ACCENTS.find(([, color]) => color === prefs.data.accent)[0];
  };
  paintAccent();
  $('#theme-choice').addEventListener('change', e => prefs.set({ theme: e.target.value }));
  $('#accent-choice').addEventListener('click', e => {
    const accent = e.target.dataset.accent;
    if (!accent) return;
    prefs.set({ accent });
    paintAccent();
  });
  $('#rappel').addEventListener('change', e => { prefs.set({ rappel: Number(e.target.value) }); render(); });

  $('#cancel').addEventListener('click', closeSheet);
  $('#export').addEventListener('click', exportData);
  $('#import').addEventListener('change', importData);
  $('#chiffrement').addEventListener('click', openChiffrement);
  $('#versions').addEventListener('click', openVersions);
  $('#import-fiches').addEventListener('change', importFiches);
  $('#share-app').addEventListener('click', shareApp);
  $('#show-tuto').addEventListener('click', () => { closeSheet(); showTutorial(); });
}

// Envoie le lien du site (jamais les données : chacun repart d'une appli vide sur son propre téléphone).
async function shareApp() {
  const url = location.origin + location.pathname;
  if (navigator.share) {
    try { await navigator.share({ title: 'Registre opératoire', text: 'Mon registre de patients opérés, à installer sur le téléphone :', url }); } catch (e) { /* partage annulé */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Lien copié');
  } catch (e) {
    prompt('Lien à copier :', url);
  }
}

// Ajoute les fiches d'un fichier (fichier de fiches ou sauvegarde) sans toucher aux patients.
async function importFiches(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const incoming = JSON.parse(await file.text()).fiches;
    if (!Array.isArray(incoming) || !incoming.every(f => f && typeof f.titre === 'string')) throw new Error('format');
    if (!confirm(`Importer ${plural(incoming.length, 'fiche')} ? Vos patients ne sont pas modifiés.`)) return;
    const isBlank = f => !(f.sections || []).some(sec => sec.html || sec.texte) && !f.contenu && !store.data.astuces[f.id];
    for (const fiche of incoming) {
      const imported = {
        id: String(fiche.id || newId()), titre: fiche.titre.trim(), entete: fiche.entete ? String(fiche.entete) : undefined,
        sections: (fiche.sections || []).map(sec => ({ id: String(sec.id || newId()), titre: String(sec.titre || ''), ...(sec.html != null ? { html: String(sec.html) } : { texte: String(sec.texte || '') }) })),
      };
      // remplace la même fiche déjà importée, ou la fiche vierge créée automatiquement pour cette opération
      store.data.fiches = store.data.fiches.filter(f => f.id !== imported.id && !(key(f.titre) === key(imported.titre) && isBlank(f)));
      store.data.fiches.push(imported);
    }
    store.save(); closeSheet(); currentTab = 'fiches'; openFicheId = null; render();
    toast(`${plural(incoming.length, 'fiche')} ${incoming.length > 1 ? 'importées' : 'importée'}`);
  } catch (err) {
    alert('Ce fichier ne contient pas de fiches.');
  }
}

async function exportData() {
  const name = `registre-operatoire-${today()}.json`;
  const images = {};
  const ids = [...store.data.patients.flatMap(p => p.radios || []), ...Object.values(store.data.ficheImages || {}).flat()];
  for (const rid of ids) {
    const blob = await radios.get(rid).catch(() => null);
    if (blob) images[rid] = await toDataUrl(blob);
  }
  const json = JSON.stringify({ version: 1, date: new Date().toISOString(), ...store.data, radios: images });
  const file = prefs.data.motDePasse
    ? new File([await encrypt(json, prefs.data.motDePasse)], name.replace(/\.json$/, '.registre'), { type: 'application/octet-stream' })
    : new File([json], name, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    // Partage annulé : la sauvegarde n'est pas faite, le rappel reste affiché.
    try { await navigator.share({ files: [file] }); backupDone(); return; } catch (e) {
      if (e.name === 'AbortError') return;
      if (e.name === 'NotAllowedError') {
        // Préparer les radios a pris trop de temps : l'iPhone exige un nouveau toucher pour ouvrir le partage.
        openSheet(`
          <h2>Sauvegarde prête</h2>
          <p class="hint">Touchez le bouton, puis « Enregistrer dans Fichiers » et iCloud Drive.</p>
          <div class="actions column"><button class="btn primary" id="share-ready">Enregistrer la sauvegarde</button><button class="btn ghost" id="cancel">Annuler</button></div>`);
        $('#cancel').addEventListener('click', closeSheet);
        $('#share-ready').addEventListener('click', async () => {
          try { await navigator.share({ files: [file] }); backupDone(); } catch (err) { /* annulé : on laisse la fenêtre ouverte */ }
        });
        return;
      }
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  backupDone();
}

function backupDone() {
  backup.done();
  closeSheet();
  render();
}

// Mot de passe des sauvegardes : gardé sur cet appareil pour chiffrer chaque sauvegarde sans le redemander.
function openChiffrement() {
  openSheet(`
    <h2>Chiffrement</h2>
    <p class="hint">Les sauvegardes seront chiffrées (AES-256). <b>Sans ce mot de passe, elles ne pourront pas être restaurées</b> : notez-le en lieu sûr.</p>
    <label>Mot de passe<input type="password" id="mdp1" autocomplete="new-password"></label>
    <label>Confirmer<input type="password" id="mdp2" autocomplete="new-password"></label>
    <div class="actions">${prefs.data.motDePasse ? '<button class="btn danger" id="mdp-off">Désactiver</button>' : ''}<button class="btn ghost" id="cancel">Annuler</button><button class="btn primary" id="mdp-ok">Enregistrer</button></div>`);
  $('#cancel').addEventListener('click', openSettings);
  $('#mdp-off')?.addEventListener('click', () => { const p = { ...prefs.data }; delete p.motDePasse; prefs.data = p; prefs.set({}); toast('Chiffrement désactivé'); openSettings(); });
  $('#mdp-ok').addEventListener('click', () => {
    const a = $('#mdp1').value, b = $('#mdp2').value;
    if (a.length < 6) { alert('Choisissez au moins 6 caractères.'); return; }
    if (a !== b) { alert('Les deux mots de passe sont différents.'); return; }
    prefs.set({ motDePasse: a }); toast('Sauvegardes chiffrées'); openSettings();
  });
}

// Versions automatiques : liste des 14 derniers jours, restauration en un toucher.
async function openVersions() {
  let liste = [];
  try { liste = (await Promise.all((await versions.keys()).sort().reverse().map(async k => [k, await versions.get(k)]))).filter(([, v]) => v); } catch (e) { /* stockage indisponible */ }
  const quand = iso => new Date(iso).toLocaleString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  openSheet(`
    <h2>Versions automatiques</h2>
    <p class="hint">Une copie par jour, gardée 14 jours sur cet appareil. Restaurer remplace les données actuelles (les radios supprimées entre-temps ne reviennent pas).</p>
    ${liste.length ? `<div class="set-group">${liste.map(([k, v]) => `
      <button type="button" class="set-row" data-version="${esc(k)}"><span class="set-name">${esc(quand(v.date))}</span><span class="set-value">${plural(v.patients, 'patient')}</span><span class="set-chev">›</span></button>`).join('')}</div>`
      : '<p class="empty small">Aucune version pour l’instant : la première sera créée à la prochaine modification.</p>'}
    <button class="btn ghost set-close" id="cancel">Retour</button>`);
  $('#cancel').addEventListener('click', openSettings);
  sheetBody.querySelectorAll('[data-version]').forEach(b => b.addEventListener('click', async () => {
    const v = await versions.get(b.dataset.version);
    if (!v || !confirm(`Revenir à la version du ${quand(v.date)} (${plural(v.patients, 'patient')}) ? Les données actuelles seront remplacées.`)) return;
    const saved = JSON.parse(v.data);
    store.data = { ...store.data, ...saved };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.data));
    closeSheet(); render(); toast('Version restaurée');
  }));
}

async function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const buffer = await file.arrayBuffer();
    let text;
    if (isEncrypted(buffer)) {
      const password = prompt('Mot de passe de la sauvegarde :', '');
      if (password == null) return;
      try { text = await decrypt(buffer, password); } catch (err) { alert('Mot de passe incorrect.'); return; }
    } else text = new TextDecoder().decode(buffer);
    const saved = JSON.parse(text);
    if (!Array.isArray(saved.patients)) throw new Error('format');
    if (!confirm(`Remplacer les données actuelles (${plural(store.data.patients.length, 'patient')}) par la sauvegarde (${plural(saved.patients.length, 'patient')}) ?`)) return;
    store.data = { patients: saved.patients, fiches: saved.fiches || [], astuces: saved.astuces || {}, ficheImages: saved.ficheImages || {}, ficheEdits: saved.ficheEdits || {}, autoFiches: !!saved.autoFiches };
    initAutoFiches();
    await radios.clear();
    for (const [rid, dataUrl] of Object.entries(saved.radios || {})) {
      if (String(dataUrl).startsWith('data:image/')) await radios.put(rid, await (await fetch(dataUrl)).blob());
    }
    backup.done(); // ce qu'on vient de restaurer existe déjà en sauvegarde
    store.save(); closeSheet(); render();
  } catch (err) {
    alert('Ce fichier n’est pas une sauvegarde valide du registre.');
  }
}

/* ---------- Fenêtre (sheet) ---------- */

function openSheet(html) {
  // Croix en haut à droite de chaque fenêtre : même effet que son bouton « Annuler » / « Fermer ».
  sheetBody.innerHTML = '<button type="button" class="sheet-close" aria-label="Fermer">✕</button>' + html;
  $('.sheet-close', sheetBody).addEventListener('click', () => {
    const cancel = $('#cancel', sheetBody);
    if (cancel) cancel.click(); else closeSheet();
  });
  sheet.hidden = false;
  document.body.classList.add('no-scroll');
  sheetBody.scrollTop = 0;
}
function closeSheet() {
  sheet.hidden = true;
  sheetBody.innerHTML = '';
  sheetUrls.forEach(url => URL.revokeObjectURL(url));
  sheetUrls = [];
  document.body.classList.remove('no-scroll');
}

/* ---------- Démarrage ---------- */

document.querySelectorAll('.tabbar button').forEach(b => b.addEventListener('click', () => {
  currentTab = b.dataset.tab;
  openFicheId = null;
  render();
  window.scrollTo(0, 0);
}));
$('#btn-settings').addEventListener('click', openSettings);

// Sur le site (navigateur), on commence par expliquer l'installation et l'enregistrement des données.
const isInstalled = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const TUTO_SEEN = 'registre-tuto-vu';

function showTutorial() {
  const tuto = document.createElement('div');
  tuto.className = 'tuto';
  tuto.innerHTML = `
    <div class="tuto-body">
      <img src="icons/icon-192.png" alt="" class="tuto-icon">
      <h1>Registre opératoire</h1>
      <p class="tuto-lead">Le carnet des patients que vous opérez : patients, radios post-op, statistiques et fiches d’opération. Pour l’utiliser, installez-le comme une application sur votre téléphone.</p>

      <section>
        <h2>📱 Installer sur iPhone ou iPad</h2>
        <ol>
          <li>Ouvrez cette page dans <b>Safari</b>.</li>
          <li>Touchez le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li>
          <li>Faites défiler et touchez <b>Sur l’écran d’accueil</b>.</li>
          <li>Touchez <b>Ajouter</b>.</li>
        </ol>
        <p>L’icône « Registre » apparaît sur l’écran d’accueil : ouvrez toujours l’appli par cette icône.</p>
      </section>

      <section>
        <h2>🤖 Installer sur Android</h2>
        <ol>
          <li>Ouvrez cette page dans <b>Chrome</b>.</li>
          <li>Touchez le menu <b>⋮</b> en haut à droite.</li>
          <li>Touchez <b>Installer l’application</b> (ou <b>Ajouter à l’écran d’accueil</b>).</li>
        </ol>
      </section>

      <section>
        <h2>🔒 Où sont enregistrées vos données</h2>
        <ul>
          <li><b>Uniquement sur votre téléphone.</b> Patients, radios et fiches ne sont jamais envoyés sur internet : personne d’autre n’y a accès, pas même l’auteur de l’appli.</li>
          <li><b>L’appli fonctionne sans réseau</b>, par exemple au bloc.</li>
          <li><b>Chaque téléphone a ses propres données.</b> Ce que vous saisissez ici dans le navigateur ne passe pas dans l’appli installée.</li>
        </ul>
      </section>

      <section>
        <h2>💾 Sauvegarder</h2>
        <ul>
          <li>Tous les <b>10 nouveaux patients</b> (réglable), l’appli propose une sauvegarde : touchez <b>Sauvegarder</b>, puis <b>Enregistrer dans Fichiers</b> et choisissez <b>iCloud Drive</b>.</li>
          <li>À tout moment : <b>⚙︎</b> en haut à droite, puis <b>Sauvegarder mes données</b>.</li>
          <li><b>Supprimer l’appli efface ses données.</b> Pour les retrouver (nouveau téléphone, réinstallation) : <b>⚙︎</b>, puis <b>Restaurer une sauvegarde</b>.</li>
        </ul>
      </section>

      <button class="btn ghost" id="tuto-skip">${isInstalled ? 'Fermer' : 'Continuer sans installer'}</button>
    </div>`;
  document.body.append(tuto);
  $('#tuto-skip', tuto).addEventListener('click', () => {
    try { sessionStorage.setItem(TUTO_SEEN, '1'); } catch (e) { /* navigation privée */ }
    tuto.remove();
  });
}

store.load();
initAutoFiches();
render();
let tutoSeen = false;
try { tutoSeen = sessionStorage.getItem(TUTO_SEEN) === '1'; } catch (e) { /* navigation privée */ }
if (!isInstalled && !tutoSeen) showTutorial();

// Demande au navigateur de ne pas effacer les données en cas de manque de place.
navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
