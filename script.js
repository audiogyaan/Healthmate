/* ==========================================================
   HealthLens AI — script.js
   Vanilla JS. All data and AI results are SIMULATED demo content.
   Sections: helpers · icons · data · charts · pages · lenses ·
             chat · modules · presentation · init
   ========================================================== */
'use strict';

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rand = (a, b) => Math.random() * (b - a) + a;
const iso = o => { const d = new Date(); d.setDate(d.getDate() + o); return d.toISOString().slice(0, 10); };
const fmtDate = s => new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Icons (inline SVG, feather-style) ---------- */
const ICONS = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  food: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
  thermo: '<path d="M14 14.8V3a2 2 0 0 0-4 0v11.8a4 4 0 1 0 4 0z"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.7" y2="16.7"/>',
  menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
  drop: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.4 0z"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.2" y1="4.2" x2="5.6" y2="5.6"/><line x1="18.4" y1="18.4" x2="19.8" y2="19.8"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.2" y1="19.8" x2="5.6" y2="18.4"/><line x1="18.4" y1="5.6" x2="19.8" y2="4.2"/>'
};
const icon = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
function hydrate(root = document) {
  $$('[data-icon]', root).forEach(el => {
    if (el.dataset.done) return;
    el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon, +el.dataset.size || 20));
    el.dataset.done = 1;
  });
}

/* ---------- Pages ---------- */
const PAGES = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home', group: 'Overview', kw: 'home overview stats summary', d: 'Health overview, activity and quick actions' },
  { id: 'mate', label: 'Health Mate', icon: 'chat', group: 'Smart Care', kw: 'chatbot assistant question companion daily plan', d: 'Your health companion: chat and daily plan' },
  { id: 'consult', label: 'Online Doctor Consult', icon: 'user', group: 'Smart Care', kw: 'doctor appointment book video call consultancy', d: 'Video consult and appointment booking' },
  { id: 'hospital', label: 'Nearby Hospitals', icon: 'plus', group: 'Emergency & Nearby', kw: 'hospital near map emergency icu', d: 'Find hospitals on a 3D city map' },
  { id: 'ambulance', label: 'Ambulance Tracking', icon: 'activity', group: 'Emergency & Nearby', kw: 'ambulance sos emergency track live eta 108 112', d: 'Book and track an ambulance (demo)' },
  { id: 'nearpharm', label: 'Nearby Pharma Store', icon: 'box', group: 'Emergency & Nearby', kw: 'pharmacy medical store chemist medicine order', d: 'Find medical stores near you' },
  { id: 'pharma', label: 'PharmaLens', icon: 'pill', group: 'AI Lenses', kw: 'medicine tablet scan package', d: 'Scan a medicine for sample info' },
  { id: 'report', label: 'ReportLens', icon: 'file', group: 'AI Lenses', kw: 'lab report blood test summary', d: 'Simple explanations of medical reports' },
  { id: 'rx', label: 'PrescriptionLens', icon: 'clipboard', group: 'AI Lenses', kw: 'prescription ocr handwriting', d: 'OCR-style prescription extraction' },
  { id: 'food', label: 'FoodLens', icon: 'food', group: 'AI Lenses', kw: 'nutrition calories meal diet', d: 'Estimated nutrition from food photos' },
  { id: 'drug', label: 'Drug Safety', icon: 'shield', group: 'Daily Care', kw: 'interaction precaution medicine check', d: 'Demo interaction checker' },
  { id: 'med', label: 'MedMinder', icon: 'bell', group: 'Daily Care', kw: 'reminder medicine schedule dose', d: 'Medicine reminders' },
  { id: 'records', label: 'Health Records', icon: 'folder', group: 'Daily Care', kw: 'profile allergies history vaccination export', d: 'Profile, allergies, history, vaccines' },
  { id: 'mind', label: 'MindCare', icon: 'heart', group: 'Daily Care', kw: 'mood stress journal calm mental wellbeing', d: 'Mood, calm activities, journal' },
  { id: 'body', label: 'BodyCare', icon: 'activity', group: 'Daily Care', kw: 'sleep hydration water steps activity wellness', d: 'Sleep, hydration, activity' },
  { id: 'feasibility', label: 'Project Feasibility', icon: 'layers', group: 'Project', kw: 'roadmap technology mvp difficulty backend', d: 'What is possible and the roadmap' },
  { id: 'privacy', label: 'Privacy & Security', icon: 'lock', group: 'Project', kw: 'privacy security data protection', d: 'Protecting medical information' }
];
const pageLabel = id => (PAGES.find(p => p.id === id) || {}).label || '';

/* ---------- Demo data ---------- */
const WEEK_STEPS = [5400, 7200, 8100, 4900, 9300, 6800];
const WEEK_HR = [74, 72, 73, 71, 72, 70, 72];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function makeState() {
  return {
    nextId: 5,
    reminders: [
      { id: 1, name: 'Metformin', dose: '500 mg', time: '08:00', freq: 'Daily', notes: 'After breakfast', taken: true },
      { id: 2, name: 'Vitamin D3', dose: '1000 IU', time: '09:30', freq: 'Daily', notes: 'With a meal', taken: false },
      { id: 3, name: 'Atorvastatin', dose: '10 mg', time: '21:00', freq: 'Daily', notes: 'After dinner', taken: false },
      { id: 4, name: 'Cetirizine', dose: '10 mg', time: '22:00', freq: 'As needed', notes: 'Only if needed', taken: false }
    ],
    mood: [], journal: [{ t: 'Yesterday', x: 'Felt calm after a short evening walk. Grateful for a good chat with family.' }],
    water: 3, sleep: [6.5, 7, 5.5, 8, 7.2, 6, 7.5], steps: 6240, 
    appointments: [],
    scans: [
      { lens: 'PharmaLens', title: 'Paracetamol 500 mg (sample)', time: 'Today, 09:12' },
      { lens: 'FoodLens', title: 'Veg biryani (sample)', time: 'Yesterday, 13:40' },
      { lens: 'ReportLens', title: 'Blood test summary (sample)', time: '2 days ago' }
    ],
    records: {
      profile: { Name: 'Aarav Sharma', 'Date of birth': '12 Apr 1999', 'Blood group': 'B+', Height: '175 cm', Weight: '68 kg', BMI: '22.2 (sample)', 'Emergency contact': 'Priya Sharma · +91 98XXX XXXXX' },
      allergies: [{ n: 'Penicillin', s: 'Moderate', r: 'Skin rash' }, { n: 'Peanuts', s: 'Mild', r: 'Itchy mouth' }, { n: 'Dust mites', s: 'Mild', r: 'Sneezing' }],
      history: [{ y: '2024', t: 'Seasonal viral fever', n: 'Recovered with rest and fluids' }, { y: '2022', t: 'Minor ankle sprain', n: 'Physiotherapy for 2 weeks' }, { y: '2019', t: 'Appendectomy', n: 'Uncomplicated recovery' }],
      reports: [{ d: iso(-20), n: 'Complete Blood Count', s: 'Reviewed' }, { d: iso(-60), n: 'Lipid Profile', s: 'Reviewed' }, { d: iso(-120), n: 'Vitamin D & B12', s: 'Reviewed' }],
      vaccinations: [{ n: 'COVID-19 (booster)', d: '2023-02-10', s: 'Complete' }, { n: 'Hepatitis B (3 doses)', d: '2015-08-04', s: 'Complete' }, { n: 'Tetanus (Td)', d: '2021-06-18', s: 'Due in 2031' }, { n: 'Influenza', d: '2024-10-02', s: 'Due this season' }]
    },
  };
}
let state = makeState();

const DOCTORS = [
  { id: 1, n: 'Dr. Meera Iyer', sp: 'General Physician', exp: 12, r: 4.8, fee: 500, av: 'Today' },
  { id: 2, n: 'Dr. Rohan Mehta', sp: 'Cardiologist', exp: 15, r: 4.9, fee: 900, av: 'Tomorrow' },
  { id: 3, n: 'Dr. Ananya Rao', sp: 'Dermatologist', exp: 8, r: 4.7, fee: 700, av: 'Today' },
  { id: 4, n: 'Dr. Vikram Singh', sp: 'Pediatrician', exp: 10, r: 4.8, fee: 600, av: 'Fri' },
  { id: 5, n: 'Dr. Sana Khan', sp: 'Psychologist', exp: 9, r: 4.9, fee: 800, av: 'Tomorrow' },
  { id: 6, n: 'Dr. Arjun Nair', sp: 'Orthopedic', exp: 14, r: 4.6, fee: 850, av: 'Sat' }
];

const DRUGS = {
  'Paracetamol': 'Commonly used for mild pain and fever. Do not exceed the labelled daily limit; take extra care with liver conditions or regular alcohol use.',
  'Ibuprofen': 'An NSAID for pain and inflammation. Usually taken with food; may irritate the stomach and affect kidneys or blood pressure.',
  'Aspirin': 'Used for pain and, under medical direction, for blood thinning. Can increase bleeding risk; not suitable for some children.',
  'Warfarin': 'A prescription blood thinner needing regular monitoring. Many foods and medicines change its effect.',
  'Amoxicillin': 'A penicillin-type antibiotic. Avoid with penicillin allergy. Complete the course as prescribed by a doctor.',
  'Metformin': 'Prescription medicine for blood sugar control. Usually taken with meals; discuss kidney problems and alcohol with a doctor.',
  'Atorvastatin': 'Prescription cholesterol medicine. Report unexplained muscle pain. Grapefruit juice in large amounts may interact.',
  'Omeprazole': 'Reduces stomach acid. Long-term use should be supervised by a doctor.',
  'Cetirizine': 'An antihistamine for allergies; may cause drowsiness in some people.',
  'Alcohol': 'Can interact with many medicines, increasing drowsiness, stomach irritation or liver stress.'
};
const INTERACTIONS = [
  ['Warfarin', 'Aspirin', 'major', 'Both affect bleeding. Combined use can raise the risk of serious bleeding.'],
  ['Warfarin', 'Ibuprofen', 'major', 'NSAIDs can increase bleeding risk and affect warfarin levels.'],
  ['Aspirin', 'Ibuprofen', 'moderate', 'Taking together may increase stomach irritation and may reduce aspirin\'s protective effect.'],
  ['Paracetamol', 'Alcohol', 'moderate', 'Regular alcohol use with paracetamol may increase liver stress.'],
  ['Metformin', 'Alcohol', 'moderate', 'Alcohol may increase the risk of low blood sugar and lactic acidosis with metformin.'],
  ['Cetirizine', 'Alcohol', 'moderate', 'May increase drowsiness and reduce alertness.'],
  ['Warfarin', 'Amoxicillin', 'moderate', 'Some antibiotics can change how warfarin works. Monitoring is usually needed.'],
  ['Atorvastatin', 'Omeprazole', 'minor', 'Small effect reported; usually no change needed, but confirm with a pharmacist.']
];

/* ---------- Charts (inline SVG) ---------- */
let uid = 0;
function lineChart(vals, o = {}) {
  const W = 620, H = 230, pl = 40, pr = 14, pt = 14, pb = 28, color = o.color || '#22d3ee';
  let min = o.min ?? Math.min(...vals) - 1, max = o.max ?? Math.max(...vals) + 1;
  const x = i => pl + i * (W - pl - pr) / ((vals.length - 1) || 1);
  const y = v => pt + (H - pt - pb) * (1 - (v - min) / ((max - min) || 1));
  const id = 'g' + (++uid), pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  let s = `<svg class="svgchart" viewBox="0 0 ${W} ${H}" role="img"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".4"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>`;
  for (let k = 0; k <= 4; k++) { const v = min + (max - min) * k / 4, yy = y(v); s += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" stroke="rgba(143,164,198,.18)"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end">${(max - min) > 40 ? Math.round(v) : v.toFixed(1)}</text>`; }
  if (o.lo != null) { const y1 = Math.max(pt, y(o.hi)), y2 = Math.min(H - pb, y(o.lo)); s += `<rect x="${pl}" y="${y1}" width="${W - pl - pr}" height="${Math.max(0, y2 - y1)}" fill="rgba(52,211,153,.14)"/>`; }
  s += `<path d="M${x(0)},${H - pb} L${pts.join(' L')} L${x(vals.length - 1)},${H - pb} Z" fill="url(#${id})"/><polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (vals.length <= 12) vals.forEach((v, i) => { s += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${color}"/>`; });
  (o.labels || []).forEach((l, i) => { s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`; });
  return s + '</svg>';
}
function barChart(vals, labels, o = {}) {
  const W = 620, H = 220, pl = 34, pb = 26, pt = 14, max = o.max || Math.max(...vals) * 1.15, bw = (W - pl - 10) / vals.length;
  let s = `<svg class="svgchart" viewBox="0 0 ${W} ${H}" role="img">`;
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, yy = pt + (H - pt - pb) * (1 - k / 4); s += `<line x1="${pl}" x2="${W - 6}" y1="${yy}" y2="${yy}" stroke="rgba(143,164,198,.18)"/><text x="${pl - 6}" y="${yy + 4}" text-anchor="end">${max > 100 ? Math.round(v / 100) / 10 + 'k' : v.toFixed(0)}</text>`; }
  vals.forEach((v, i) => {
    const h = (H - pt - pb) * v / max, x0 = pl + i * bw + bw * .2, ww = bw * .6, c = o.good && o.good(v) ? '#14d9b5' : (o.color || '#22d3ee');
    s += `<rect x="${x0}" y="${H - pb - h}" width="${ww}" height="${h}" rx="6" fill="${c}" opacity=".85"/><text x="${x0 + ww / 2}" y="${H - 8}" text-anchor="middle">${labels[i]}</text>`;
  });
  return s + '</svg>';
}
function ring(pct, label, sub, color = '#14d9b5') {
  const r = 50, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  return `<svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(143,164,198,.2)" stroke-width="10"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" style="transition:stroke-dashoffset 1s"/></svg><div class="num"><div>${label}<small>${sub}</small></div></div>`;
}

/* ---------- UI primitives ---------- */
function toast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + type; t.innerHTML = `${icon(type ? 'alert' : 'check', 18)}<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition = '.3s'; setTimeout(() => t.remove(), 300); }, 3200);
}
let modalCleanup = null;
function openModal(html) {
  $('#modalBox').innerHTML = `<button class="icon-btn modal-x" data-action="closeModal" aria-label="Close">${icon('x', 18)}</button>${html}`;
  $('#modal').classList.add('open');
}
function closeModal() { $('#modal').classList.remove('open'); if (modalCleanup) { modalCleanup(); modalCleanup = null; } }
function progress() {
  const p = $('#progress'); p.style.opacity = 1; p.style.width = '30%';
  setTimeout(() => p.style.width = '75%', 120);
  setTimeout(() => { p.style.width = '100%'; setTimeout(() => { p.style.opacity = 0; p.style.width = '0'; }, 250); }, 320);
}
const badge = (t, c = '') => `<span class="badge ${c}">${t}</span>`;

/* ---------- Navigation ---------- */
let current = 'dashboard';
function buildNav() {
  let html = '', g = '';
  PAGES.forEach(p => {
    if (p.group !== g) { g = p.group; html += `<div class="nav-group">${g}</div>`; }
    html += `<button class="nav-item" data-action="nav" data-page="${p.id}">${icon(p.icon, 19)}<span>${p.label}</span></button>`;
  });
  $('#nav').innerHTML = html;
  buildCards();
}
function showPage(id) {
  if (!PAGES.some(p => p.id === id)) id = 'dashboard';
  progress();
  $$('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + id));
  $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === id));
  current = id;
  try { history.replaceState(null, '', '#' + id); } catch (e) { /* file:// may block */ }
  if (id !== 'consult') endCall(true);
  closeMenu(); window.scrollTo({ top: 0 });
  (ENTER[id] || (() => { }))();
  init3D(id);
}
function openMenu() { $('#sidebar').classList.add('open'); $('#scrim').classList.add('open'); }
function closeMenu() { $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('open'); }
function enterApp(page) { $('#landing').classList.add('hide'); $('#app').classList.add('show'); showPage(page || current); }
function showLanding() { endCall(true); $('#landing').classList.remove('hide'); $('#app').classList.remove('show'); }

/* ---------- Dashboard ---------- */
function healthScore() {
  const taken = state.reminders.filter(r => r.taken).length / (state.reminders.length || 1);
  const sl = state.sleep[6] || 0;
  return Math.round(25 * Math.min(state.steps / 8000, 1) + 25 * Math.min(state.water / 8, 1) + 25 * Math.min(sl / 8, 1) + 25 * taken);
}
function renderDashboard() {
  renderBodyInfo();
  const h = new Date().getHours(); $('#greeting').textContent = `${h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}, Aarav 👋`;
  const sc = healthScore(); const ringEl = $('#dashRing'); ringEl.innerHTML = ring(0, sc, 'Health score');
  requestAnimationFrame(() => setTimeout(() => ringEl.innerHTML = ring(sc / 100, sc, 'Health score'), 50));
  const stats = [['heart', '72 bpm', 'Resting heart rate', 'Normal range (sample)'], ['activity', state.steps.toLocaleString(), 'Steps today', `${Math.round(state.steps / 80)}% of goal`], ['moon', (state.sleep[6] || 0) + ' h', 'Sleep last night', 'Weekly avg ' + (state.sleep.reduce((a, b) => a + b, 0) / 7).toFixed(1) + ' h'], ['drop', `${state.water}/8`, 'Glasses of water', 'Stay hydrated']];
  $('#dashStats').innerHTML = stats.map(s => `<div class="card hover stat"><div class="ico">${icon(s[0], 24)}</div><div><div class="val">${s[1]}</div><div class="lbl">${s[2]}</div><div class="trend">${s[3]}</div></div></div>`).join('');
  $('#dashChart').innerHTML = barChart([...WEEK_STEPS, state.steps], DAYS, { max: 10000, good: v => v >= 8000 });
  $('#dashChart2').innerHTML = lineChart(WEEK_HR, { min: 60, max: 85, color: '#14d9b5', labels: DAYS });
  $('#recentScans').innerHTML = state.scans.slice(0, 5).map(s => `<div class="row"><div class="grow"><b>${esc(s.title)}</b><small>${s.lens} · ${s.time}</small></div>${badge('Demo')}</div>`).join('');
  const today = [...state.reminders].sort((a, b) => a.time.localeCompare(b.time)).slice(0, 4);
  $('#dashReminders').innerHTML = today.map(r => `<div class="row ${r.taken ? 'done' : ''}"><div class="grow"><b>${esc(r.name)} ${esc(r.dose)}</b><small>${r.time} · ${esc(r.freq)}</small></div>${r.taken ? badge('Taken', 'ok') : badge('Due', 'warn')}</div>`).join('') || '<div class="empty small">No reminders</div>';
  $('#dashActivity').innerHTML = [['Medicines taken', `${state.reminders.filter(r => r.taken).length} of ${state.reminders.length} today`, 'bell'], ['Last appointment', state.appointments.length ? `${state.appointments[0].doc} · ${fmtDate(state.appointments[0].date)}` : 'None booked yet (demo)', 'user'], ['Ambulance status', amb.on ? ambStatus() : 'No active request', 'activity'], ['Latest mood check-in', state.mood.length ? state.mood[0].l : 'Not logged today', 'heart']]
    .map(a => `<div class="row">${icon(a[2], 20)}<div class="grow"><b>${a[0]}</b><small>${a[1]}</small></div></div>`).join('');
}

/* ---------- Lenses (simulated analysis) ---------- */
const sampleImg = (label, c1, c2) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="420" height="260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="420" height="260" fill="url(#g)"/><text x="210" y="125" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#fff" font-weight="700">${label}</text><text x="210" y="156" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#ffffffcc">Sample placeholder image</text></svg>`);
const simTag = `<span class="badge warn">SIMULATED DEMO RESULT</span>`;
const LENS = {
  pharma: {
    icon: 'pill', what: 'a medicine image', accept: 'image/*', hint: 'PNG, JPG or WEBP', sample: sampleImg('Medicine strip', '#0ea5e9', '#14d9b5'), scan: 'Medicine strip',
    steps: ['Detecting package…', 'Reading label text…', 'Matching sample database…'],
    html: () => `${simTag}<h4>Paracetamol 500 mg Tablets</h4><p class="muted small">Sample match · Confidence 94% (simulated)</p>
      <dl class="kv"><dt>General use</dt><dd>Commonly used to relieve mild pain and reduce fever.</dd><dt>Ingredients</dt><dd>Paracetamol 500 mg; starch, povidone, magnesium stearate (sample excipients).</dd><dt>Precautions</dt><dd>Do not exceed the dose on the label. Check other medicines for paracetamol. Ask a doctor if you have liver disease or drink alcohol regularly.</dd><dt>Storage</dt><dd>Store below 25 °C in a dry place, away from light and children.</dd><dt>Expiry</dt><dd>Exp 08/2027 (sample) — always check the printed date.</dd></dl>
      <div class="disclaimer" style="margin:16px 0 0"><span data-icon="alert"></span><div>Demo information only. Not a substitute for the package leaflet or advice from a pharmacist.</div></div>`
  },
  report: {
    icon: 'file', what: 'a medical report', accept: 'image/*,.pdf', hint: 'Image or PDF — not uploaded anywhere', sample: sampleImg('Lab report', '#3b82f6', '#6366f1'), scan: 'Lab report',
    steps: ['Reading document…', 'Locating test values…', 'Writing plain-language notes…'],
    html: () => `${simTag}<h4>Sample Blood Test Summary</h4><p class="muted small">Values and ranges below are fictional examples.</p>
      <div class="table-wrap"><table><thead><tr><th>Test</th><th>Result</th><th>Sample range</th><th>Note</th></tr></thead><tbody>
      <tr><td>Hemoglobin</td><td>12.4 g/dL</td><td>12–16</td><td>${badge('Within range', 'ok')}</td></tr>
      <tr><td>WBC count</td><td>11.2 ×10³/µL</td><td>4–11</td><td>${badge('Slightly high', 'warn')}</td></tr>
      <tr><td>Platelets</td><td>250 ×10³/µL</td><td>150–400</td><td>${badge('Within range', 'ok')}</td></tr>
      <tr><td>Fasting glucose</td><td>104 mg/dL</td><td>70–99</td><td>${badge('Slightly high', 'warn')}</td></tr></tbody></table></div>
      <h4 style="font-size:15px;margin-top:16px">What the terms mean</h4>
      <ul class="clean" style="margin-top:8px"><li>${icon('check', 16)}<span><b>Hemoglobin</b> — the protein in red blood cells that carries oxygen.</span></li><li>${icon('check', 16)}<span><b>WBC</b> — white blood cells, part of the body's defence system. They can rise for many reasons.</span></li><li>${icon('check', 16)}<span><b>Platelets</b> — tiny cells that help blood clot.</span></li><li>${icon('check', 16)}<span><b>Fasting glucose</b> — blood sugar after not eating for several hours.</span></li></ul>
      <div class="disclaimer" style="margin:16px 0 0"><span data-icon="alert"></span><div>This is not a diagnosis. Please discuss real results with your doctor.</div></div>`
  },
  rx: {
    icon: 'clipboard', what: 'a prescription image', accept: 'image/*', hint: 'PNG, JPG or WEBP', sample: sampleImg('Prescription', '#14b8a6', '#0ea5e9'), scan: 'Prescription',
    steps: ['Enhancing image…', 'Running OCR (simulated)…', 'Checking confidence…'],
    html: () => `${simTag}<h4>Extracted text (OCR-style)</h4><p class="muted small">Sample output — confidence shown per line.</p>
      <div class="ocr mono"><div class="ln"><span>Dr. A. Kumar, MBBS</span><span>${badge('96%', 'ok')}</span></div><div class="ln"><span>Date: 12/03/2026</span><span>${badge('92%', 'ok')}</span></div><div class="ln"><span>1. Tab Amoxicillin 500 mg — 1-0-1 × 5 days</span><span>${badge('88%', 'ok')}</span></div><div class="ln"><span>2. Tab Paracetamol 650 mg — SOS</span><span>${badge('90%', 'ok')}</span></div><div class="ln"><span class="unclear">3. [UNCLEAR HANDWRITING — not interpreted]</span><span>${badge('31%', 'bad')}</span></div><div class="ln"><span>Review after 1 week</span><span>${badge('85%', 'ok')}</span></div></div>
      <div class="disclaimer bad" style="margin:16px 0 0"><span data-icon="alert"></span><div><b>Please verify with your doctor or pharmacist.</b> Line 3 was too unclear to read, so HealthLens AI does not guess. Never take or change a medicine based on this output.</div></div>`
  },
  food: {
    icon: 'food', what: 'a food image', accept: 'image/*', hint: 'PNG, JPG or WEBP', sample: sampleImg('Meal photo', '#f59e0b', '#ef4444'), scan: 'Meal photo',
    steps: ['Detecting food items…', 'Estimating portion…', 'Calculating nutrition…'],
    html: () => { const n = [['Protein', 12, 50, 'g'], ['Carbohydrates', 68, 300, 'g'], ['Fat', 16, 70, 'g'], ['Fibre', 5, 30, 'g']];
      return `${simTag}<h4>Vegetable Biryani with Raita</h4><p class="muted small">Approx. 1 plate (350 g) · Confidence 81% (simulated)</p>
      <div class="stat" style="margin:14px 0"><div class="ico">${icon('activity', 24)}</div><div><div class="val">≈ 480 kcal</div><div class="lbl">Estimated energy</div></div></div>
      ${n.map(x => `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13.5px"><span>${x[0]}</span><b>≈ ${x[1]} ${x[3]}</b></div><div class="mini-bar"><i style="width:${Math.round(x[1] / x[2] * 100)}%"></i></div></div>`).join('')}
      <dl class="kv"><dt>Likely ingredients</dt><dd>Basmati rice, mixed vegetables, onion, yoghurt, oil/ghee, whole spices. May contain dairy and nuts.</dd></dl>
      <div class="disclaimer" style="margin:16px 0 0"><span data-icon="alert"></span><div><b>Nutrition values are estimates.</b> Real values vary with recipe and portion size.</div></div>`; }
  }
};
const lensState = {};
function buildLens(el) {
  const k = el.dataset.lens, L = LENS[k];
  el.innerHTML = `<h3><span class="l">${icon(L.icon)}Upload ${L.what}</span></h3>
    <label class="dropzone">${icon('upload', 34)}<b>Click to upload, or drag &amp; drop</b><span class="small">${L.hint}</span><input type="file" accept="${L.accept}"></label>
    <div class="preview" id="pv-${k}"><div class="scanline"></div><div class="pvc"></div></div>
    <div class="btns"><button class="btn primary" data-action="analyze" data-lens="${k}">${icon('scan', 16)}Analyze (demo)</button>
    <label class="btn" style="cursor:pointer">${icon('camera', 16)}Capture<input type="file" accept="image/*" capture="environment" hidden></label>
    <button class="btn" data-action="sample" data-lens="${k}">Use sample</button><button class="btn" data-action="clearLens" data-lens="${k}">Clear</button></div>`;
  $$('input[type=file]', el).forEach(i => i.addEventListener('change', () => handleFile(k, i.files[0])));
  const dz = $('.dropzone', el);
  ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('drag'); }));
  dz.addEventListener('drop', e => handleFile(k, e.dataTransfer.files[0]));
  emptyResult(k);
}
function emptyResult(k) {
  $('#result-' + k).innerHTML = `<div class="empty">${icon('eye', 46)}<b>No analysis yet</b><span class="small">Upload an image or press "Use sample", then "Analyze (demo)".</span></div>`;
}
function setPreview(k, html) { const pv = $('#pv-' + k); $('.pvc', pv).innerHTML = html; pv.classList.add('show'); }
function handleFile(k, f) {
  if (!f) return;
  if (lensState[k] && lensState[k].url) URL.revokeObjectURL(lensState[k].url);
  const isImg = f.type.startsWith('image/');
  const url = isImg ? URL.createObjectURL(f) : null;
  lensState[k] = { name: f.name, url };
  setPreview(k, isImg ? `<img src="${url}" alt="Preview of ${esc(f.name)}">` : `<div class="file-pill">${icon('file', 40)}<br>${esc(f.name)}<br><span class="small">${(f.size / 1024).toFixed(0)} KB · preview not available</span></div>`);
  toast('File added (stays on your device)'); emptyResult(k);
}
function useSample(k) { lensState[k] = { name: 'sample', url: null }; setPreview(k, `<img src="${LENS[k].sample}" alt="Sample image">`); emptyResult(k); }
async function analyze(k) {
  if (!lensState[k]) { toast('Upload an image or use the sample first', 'warn'); return; }
  const L = LENS[k], res = $('#result-' + k), pv = $('#pv-' + k);
  pv.classList.add('scanning');
  for (let i = 0; i < L.steps.length; i++) {
    res.innerHTML = `<div class="loader"><div class="spin"></div><b>${L.steps[i]}</b><span class="small muted">Simulated processing · step ${i + 1} of ${L.steps.length}</span></div>`;
    await sleep(650);
  }
  pv.classList.remove('scanning');
  res.innerHTML = `<div class="result">${L.html()}</div>`; hydrate(res);
  state.scans.unshift({ lens: pageLabel(k), title: L.scan + ' (demo)', time: 'Just now' }); state.scans = state.scans.slice(0, 6);
  toast('Demo analysis complete');
}
function clearLens(k) { if (lensState[k] && lensState[k].url) URL.revokeObjectURL(lensState[k].url); delete lensState[k]; $('#pv-' + k).classList.remove('show'); emptyResult(k); }

/* ---------- HealthTalk chatbot ---------- */
const CHAT_RULES = [
  [/diagnos|do i have|prescribe|which (medicine|tablet)|what (medicine|tablet|dose)|dosage/, 'I can\'t diagnose conditions or recommend medicines or doses. A doctor or pharmacist can do that safely after understanding your history. I\'m happy to explain general health topics instead.'],
  [/headache|migraine/, 'Headaches have many possible causes, including dehydration, stress, poor sleep and eye strain. General steps people often find helpful are drinking water, resting in a quiet place and taking screen breaks. If a headache is sudden and severe, follows an injury, or comes with weakness, confusion or vision changes, seek medical help urgently.'],
  [/fever|temperature/, 'Fever is the body\'s response to something like an infection. Rest and fluids are generally encouraged. Contact a doctor if fever is very high, lasts more than a few days, or occurs in infants, older adults or people with chronic conditions.'],
  [/sleep|insomnia/, 'Most adults do well with about 7–9 hours of sleep. Healthy habits include a consistent schedule, limiting caffeine late in the day, a dark cool room and avoiding screens before bed. Talk to a clinician if sleep problems persist.'],
  [/water|hydrat/, 'Hydration needs vary by body size, climate and activity. Many people aim for pale-yellow urine and drink regularly through the day. Some health conditions need fluid limits, so ask your doctor if unsure.'],
  [/diet|food|nutrition|eat|weight/, 'A balanced plate usually includes vegetables, fruit, whole grains, protein sources and healthy fats, with limited sugar and ultra-processed foods. For personal diet plans, a registered dietitian can tailor advice for you.'],
  [/stress|anxiety|anxious|sad|mood|lonely/, 'I\'m sorry you\'re feeling this way. Slow breathing, a short walk, talking with someone you trust and writing down your thoughts can help in the moment. If feelings are persistent or overwhelming, please reach out to a mental-health professional or a local helpline. You can also try the MindCare module.'],
  [/exercise|workout|walk|activity/, 'Adults are commonly advised to get around 150 minutes of moderate activity per week, plus muscle-strengthening activities. Start gradually and check with a doctor if you have health conditions.'],
  [/blood pressure|bp|hypertension/, 'Blood pressure measures the force of blood on artery walls. Regular checks, less salt, activity, healthy weight and limiting alcohol support healthy levels. A doctor should interpret your readings and decide on treatment.'],
  [/diabet|sugar|glucose/, 'Blood glucose is the sugar in your blood. Balanced meals, activity and regular check-ups help manage it. Diabetes care plans should always come from your healthcare team.'],
  [/cold|cough|flu/, 'Colds and flu are usually viral. Rest, fluids and good hand hygiene are commonly recommended. See a doctor if breathing is difficult, symptoms last long, or you have a chronic condition.'],
  [/hello|hi\b|hey|namaste/, 'Hello! I\'m the Health Mate demo assistant. Ask me for general information on topics like sleep, hydration, nutrition, stress or exercise.']
];
const CHAT_CHIPS = ['How much sleep do I need?', 'Tips for staying hydrated', 'What is blood pressure?', 'I feel stressed', 'Can you diagnose my fever?'];
function addMsg(text, who) {
  const log = $('#chatLog'), d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
async function chatSend(q) {
  q = q.trim(); if (!q) return;
  addMsg(esc(q), 'user'); $('#chatInput').value = '';
  const t = addMsg('<span class="typing"><span></span><span></span><span></span></span>', 'bot');
  if (T3.items.orb) T3.items.orb.amp = 1;
  await sleep(700 + Math.random() * 500);
  if (T3.items.orb) T3.items.orb.amp = 0;
  const rule = CHAT_RULES.find(r => r[0].test(q.toLowerCase()));
  const reply = rule ? rule[1] : 'Thanks for your question. In this demo I only know a few topics (sleep, hydration, diet, exercise, stress, blood pressure, colds). A real assistant would need a trained language model and medical review. For personal concerns, please speak to a healthcare professional.';
  speak(reply);
  t.innerHTML = esc(reply) + '<div class="small muted" style="margin-top:8px">ⓘ General information only — not medical advice.</div>';
  $('#chatLog').scrollTop = 1e6;
}
function initChat() {
  $('#chatChips').innerHTML = CHAT_CHIPS.map(c => `<button class="chip" data-action="chip" data-q="${esc(c)}">${esc(c)}</button>`).join('');
  $('#chatLog').innerHTML = ''; addMsg('Hi! I\'m <b>Health Mate</b>, your demo companion for general health education. I can\'t diagnose diseases or prescribe medicines. What would you like to learn about?', 'bot');
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); chatSend($('#chatInput').value); });
}

/* ---------- Health Records ---------- */
let recTab = 'Profile';
function renderRecords() {
  const tabs = ['Profile', 'Allergies', 'History', 'Reports', 'Vaccinations'], R = state.records;
  $('#recTabs').innerHTML = tabs.map(t => `<button class="tab ${t === recTab ? 'active' : ''}" data-action="recTab" data-tab="${t}">${t}</button>`).join('');
  let h = '';
  if (recTab === 'Profile') h = `<div style="display:flex;gap:16px;align-items:center;margin-bottom:16px"><div class="avatar lg">AS</div><div><h3 style="margin:0">${esc(R.profile.Name)}</h3><span class="badge">Sample profile</span></div></div><dl class="kv">${Object.entries(R.profile).slice(1).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  if (recTab === 'Allergies') h = `<div class="list">${R.allergies.map((a, i) => `<div class="row"><div class="grow"><b>${esc(a.n)}</b><small>Reaction: ${esc(a.r)}</small></div>${badge(a.s, a.s === 'Moderate' ? 'warn' : 'ok')}<button class="btn sm danger" data-action="delAllergy" data-i="${i}">${icon('trash', 14)}</button></div>`).join('') || '<div class="empty small">No allergies recorded</div>'}</div>
    <form class="form-row" id="allergyForm" style="margin-top:14px"><input class="inp" id="allergyName" placeholder="Add allergy (e.g. Pollen)" required><button class="btn primary" type="submit">${icon('plus', 16)}Add</button></form>`;
  if (recTab === 'History') h = `<div class="timeline">${R.history.map(x => `<div class="tl-item"><h4>${x.y} · ${esc(x.t)}</h4><p class="muted small">${esc(x.n)}</p></div>`).join('')}</div>`;
  if (recTab === 'Reports') h = `<div class="list">${R.reports.map(x => `<div class="row">${icon('file', 20)}<div class="grow"><b>${esc(x.n)}</b><small>${fmtDate(x.d)}</small></div>${badge(x.s, 'ok')}<button class="btn sm" data-action="nav" data-page="report">Explain</button></div>`).join('')}</div>`;
  if (recTab === 'Vaccinations') h = `<div class="table-wrap"><table><thead><tr><th>Vaccine</th><th>Last date</th><th>Status</th></tr></thead><tbody>${R.vaccinations.map(v => `<tr><td>${esc(v.n)}</td><td>${fmtDate(v.d)}</td><td>${badge(v.s, v.s === 'Complete' ? 'ok' : 'warn')}</td></tr>`).join('')}</tbody></table></div>`;
  $('#recBody').innerHTML = h;
  const f = $('#allergyForm'); if (f) f.addEventListener('submit', e => { e.preventDefault(); const n = $('#allergyName').value.trim(); if (n) { state.records.allergies.push({ n, s: 'Mild', r: 'Not specified' }); toast('Allergy added'); renderRecords(); } });
}

/* ---------- Drug Safety ---------- */
function initDrug() {
  const opts = Object.keys(DRUGS).map(d => `<option>${d}</option>`).join('');
  $('#drugA').innerHTML = opts; $('#drugB').innerHTML = opts; $('#drugB').selectedIndex = 1;
}
function checkDrug() {
  const a = $('#drugA').value, b = $('#drugB').value;
  if (a === b) { toast('Please choose two different items', 'warn'); return; }
  const hit = INTERACTIONS.find(i => (i[0] === a && i[1] === b) || (i[0] === b && i[1] === a));
  const cls = !hit ? 'info' : hit[2] === 'major' ? 'bad' : hit[2] === 'moderate' ? 'warn' : 'ok';
  $('#drugResult').innerHTML = `<div class="result"><span class="badge warn">DEMO SAMPLE DATABASE</span><h4 style="margin-top:10px">${a} + ${b}</h4>
    <div style="margin:10px 0">${hit ? badge(hit[2].toUpperCase() + ' interaction (sample)', cls) : badge('No match in sample list', 'info')}</div>
    <p>${hit ? esc(hit[3]) : 'No interaction found in this tiny demo list. This does <b>not</b> mean the combination is safe.'}</p>
    <h4 style="font-size:15px;margin-top:14px">Precautions (general)</h4><ul class="clean" style="margin-top:6px"><li>${icon('check', 16)}<span><b>${a}:</b> ${DRUGS[a]}</span></li><li>${icon('check', 16)}<span><b>${b}:</b> ${DRUGS[b]}</span></li></ul>
    <div class="disclaimer bad" style="margin:16px 0 0"><span data-icon="alert"></span><div><b>Real medication safety must be verified by a qualified healthcare professional</b> (doctor or pharmacist) before combining or changing any medicine.</div></div></div>`;
  hydrate($('#drugResult'));
  if (T3.items.mol) T3.items.mol.set(a, b, hit ? hit[2] : null);
}

/* ---------- MedMinder ---------- */
function renderMeds() {
  const rs = [...state.reminders].sort((a, b) => a.time.localeCompare(b.time)), taken = rs.filter(r => r.taken).length;
  $('#medStats').innerHTML = [['Total reminders', rs.length, 'bell'], ['Taken today', taken, 'check'], ['Remaining', rs.length - taken, 'alert']].map(s => `<div class="card stat"><div class="ico">${icon(s[2], 24)}</div><div><div class="val">${s[1]}</div><div class="lbl">${s[0]}</div></div></div>`).join('');
  $('#medList').innerHTML = rs.map(r => `<div class="row ${r.taken ? 'done' : ''}"><div class="avatar" style="border-radius:12px">${icon('pill', 18)}</div><div class="grow"><b>${esc(r.name)} · ${esc(r.dose)}</b><small>${r.time} · ${esc(r.freq)}${r.notes ? ' · ' + esc(r.notes) : ''}</small></div>
    <button class="btn sm ${r.taken ? '' : 'primary'}" data-action="takeMed" data-id="${r.id}">${r.taken ? 'Undo' : 'Mark taken'}</button><button class="btn sm" data-action="editMed" data-id="${r.id}" aria-label="Edit">${icon('edit', 14)}</button><button class="btn sm danger" data-action="delMed" data-id="${r.id}" aria-label="Delete">${icon('trash', 14)}</button></div>`).join('') || `<div class="empty">${icon('bell', 40)}<b>No reminders</b><span class="small">Add your first reminder.</span></div>`;
}
function medForm(id) {
  const r = id ? state.reminders.find(x => x.id === id) : { name: '', dose: '', time: '08:00', freq: 'Daily', notes: '' };
  openModal(`<h3>${id ? 'Edit' : 'Add'} reminder</h3><p class="muted small" style="margin-bottom:14px">Demo reminder — no real notifications will be sent.</p>
    <form id="medForm"><label class="field">Medicine name<input id="mfName" required value="${esc(r.name)}" placeholder="e.g. Vitamin C"></label>
    <div class="form-row"><label class="field">Dose<input id="mfDose" required value="${esc(r.dose)}" placeholder="e.g. 500 mg"></label><label class="field">Time<input id="mfTime" type="time" required value="${r.time}"></label></div>
    <label class="field">Frequency<select id="mfFreq">${['Daily', 'Twice daily', 'Weekly', 'As needed'].map(f => `<option ${f === r.freq ? 'selected' : ''}>${f}</option>`).join('')}</select></label>
    <label class="field">Notes<input id="mfNotes" value="${esc(r.notes)}" placeholder="Optional"></label>
    <button class="btn primary" type="submit" style="width:100%">${id ? 'Save changes' : 'Add reminder'}</button></form>`);
  $('#medForm').addEventListener('submit', e => {
    e.preventDefault();
    const d = { name: $('#mfName').value.trim(), dose: $('#mfDose').value.trim(), time: $('#mfTime').value, freq: $('#mfFreq').value, notes: $('#mfNotes').value.trim() };
    if (id) { Object.assign(r, d); toast('Reminder updated'); } else { state.reminders.push({ id: state.nextId++, taken: false, ...d }); toast('Reminder added'); }
    closeModal(); renderMeds();
  });
}

/* ---------- MindCare ---------- */
const MOODS = [['😄', 'Great', 'Wonderful! Consider noting what made today good.'], ['🙂', 'Good', 'Glad to hear it. Keep doing what works for you.'], ['😐', 'Okay', 'Okay days are valid. A short walk or some water might help.'], ['😔', 'Low', 'Thank you for checking in. Be gentle with yourself — maybe try a calming activity below or talk to someone you trust.'], ['😣', 'Stressed', 'That sounds tough. Try a few slow breaths. If it feels too heavy, please reach out to someone you trust or a professional.']];
const CALM = [
  ['Box breathing', 'wind', 'A simple 4-4-4-4 breathing rhythm to slow down.', 'breath'],
  ['5-4-3-2-1 grounding', 'eye', 'Use your senses to come back to the present.', 'ground'],
  ['Gratitude prompt', 'heart', 'Note three small things you appreciate today.', 'grat'],
  ['Stretch break', 'activity', 'A 2-minute gentle neck and shoulder stretch.', 'stretch']
];
function renderMind() {
  $('#moodRow').innerHTML = MOODS.map((m, i) => `<button class="mood ${state.moodSel === i ? 'active' : ''}" data-action="mood" data-i="${i}">${m[0]}<small>${m[1]}</small></button>`).join('');
  $('#moodHistory').innerHTML = state.mood.slice(0, 3).map(m => `<div class="row"><span style="font-size:22px">${m.e}</span><div class="grow"><b>${m.l}</b><small>${m.t}</small></div></div>`).join('');
  $('#journalList').innerHTML = state.journal.map(j => `<div class="row"><div class="grow"><small>${esc(j.t)}</small><b style="font-weight:500">${esc(j.x)}</b></div></div>`).join('');
  $('#calmCards').innerHTML = CALM.map(c => `<div class="card hover"><div class="feat-ico">${icon(c[1] === 'wind' ? 'activity' : c[1], 24)}</div><h3 style="margin-bottom:6px">${c[0]}</h3><p class="d" style="margin-bottom:12px">${c[2]}</p><button class="btn sm" data-action="calm" data-k="${c[3]}">Start</button></div>`).join('');
}
function calmModal(k) {
  const m = {
    breath: `<h3>Box breathing</h3><p class="muted small">Follow the circle: breathe in as it grows, out as it shrinks.</p><div class="breath">Breathe</div><p class="muted small" style="text-align:center">Repeat for 1–2 minutes. Stop if you feel dizzy.</p>`,
    ground: `<h3>5-4-3-2-1 grounding</h3><ul class="clean" style="margin-top:12px"><li>${icon('eye', 16)}<span><b>5</b> things you can see</span></li><li>${icon('check', 16)}<span><b>4</b> things you can feel</span></li><li>${icon('bell', 16)}<span><b>3</b> things you can hear</span></li><li>${icon('drop', 16)}<span><b>2</b> things you can smell</span></li><li>${icon('food', 16)}<span><b>1</b> thing you can taste</span></li></ul>`,
    grat: `<h3>Gratitude prompt</h3><p class="muted" style="margin:10px 0">Write three small things you appreciated today. They can be tiny — a warm drink, a kind message, a quiet moment.</p><button class="btn primary" data-action="calmJournal">Open journal</button>`,
    stretch: `<h3>2-minute stretch break</h3><ul class="clean" style="margin-top:12px"><li>${icon('check', 16)}<span>Roll shoulders back 5 times, then forward 5 times.</span></li><li>${icon('check', 16)}<span>Gently tilt your head to each side for 15 seconds.</span></li><li>${icon('check', 16)}<span>Interlace fingers and stretch arms overhead.</span></li><li>${icon('check', 16)}<span>Take 3 slow breaths. Stop if anything hurts.</span></li></ul>`
  };
  openModal(m[k]); toast('Take your time 🌿');
}

/* ---------- BodyCare ---------- */
function renderBody() {
  $('#waterDrops').innerHTML = Array.from({ length: 8 }, (_, i) => `<div class="drop ${i < state.water ? 'on' : ''}" data-action="setWater" data-i="${i + 1}" title="Glass ${i + 1}"></div>`).join('');
  $('#waterText').textContent = `${state.water} / 8 glasses`;
  $('#sleepChart').innerHTML = barChart(state.sleep, DAYS, { max: 10, good: v => v >= 7 });
  const p = Math.min(state.steps / 8000, 1); $('#stepsRing').innerHTML = ring(p, Math.round(p * 100) + '%', 'of goal', '#22d3ee');
  $('#stepsText').textContent = state.steps.toLocaleString() + ' steps';
  $('#bodyTips').innerHTML = [['Hydrate regularly', 'Sip water through the day instead of all at once.', 'drop'], ['Move every hour', 'Stand and stretch for a minute for every hour of sitting.', 'activity'], ['Wind down', 'Dim lights and reduce screens 30–60 minutes before sleep.', 'moon']].map(t => `<div class="card hover"><div class="feat-ico">${icon(t[2], 24)}</div><h3 style="margin-bottom:6px">${t[0]}</h3><p class="d">${t[1]}</p></div>`).join('');
}

/* ---------- Doctor Connect ---------- */
let docFilter = 'All';
function renderDoctors() {
  const sps = ['All', ...new Set(DOCTORS.map(d => d.sp))];
  $('#docChips').innerHTML = sps.map(s => `<button class="chip ${s === docFilter ? 'active' : ''}" data-action="docFilter" data-s="${s}">${s}</button>`).join('');
  const q = $('#docSearch').value.toLowerCase();
  const list = DOCTORS.filter(d => (docFilter === 'All' || d.sp === docFilter) && (d.n + d.sp).toLowerCase().includes(q));
  $('#docGrid').innerHTML = list.map(d => `<div class="card hover doc-card">${docAvatar(d)}<h3 style="justify-content:center;margin-bottom:4px">${d.n}</h3><p class="muted small">${d.sp} · ${d.exp} yrs</p><div class="chips" style="justify-content:center;margin:12px 0">${badge('★ ' + d.r, 'warn')}${badge('₹' + d.fee)}${badge('Next: ' + d.av, 'ok')}</div><button class="btn primary" data-action="book" data-id="${d.id}">Book appointment</button> <button class="btn" data-action="startCall" data-id="${d.id}">${icon('camera', 16)}Video consult</button></div>`).join('') || `<div class="empty card" style="grid-column:1/-1">${icon('search', 40)}No doctors match your search.</div>`;
  $('#apptList').innerHTML = state.appointments.map(a => `<div class="row">${icon('check', 20)}<div class="grow"><b>${a.doc}</b><small>${fmtDate(a.date)} · ${a.time} · ${esc(a.reason)} · Ref ${a.ref}</small></div>${badge('Demo confirmed', 'ok')}<button class="btn sm danger" data-action="cancelAppt" data-ref="${a.ref}">Cancel</button></div>`).join('') || '<div class="empty small">No demo appointments yet. Book one above.</div>';
}
function bookModal(id) {
  const d = DOCTORS.find(x => x.id === id);
  openModal(`<h3>Book with ${d.n}</h3><p class="muted small" style="margin-bottom:14px">${d.sp} · Fee ₹${d.fee} · Demo booking only</p>
    <form id="bookForm"><label class="field">Your name<input id="bkName" required value="Aarav Sharma"></label>
    <div class="form-row"><label class="field">Date<input id="bkDate" type="date" required min="${iso(0)}" value="${iso(1)}"></label><label class="field">Time slot<select id="bkTime">${['09:00 AM', '10:30 AM', '12:00 PM', '03:00 PM', '05:30 PM'].map(t => `<option>${t}</option>`).join('')}</select></label></div>
    <label class="field">Reason for visit<input id="bkReason" required placeholder="e.g. General check-up"></label>
    <button class="btn primary" type="submit" style="width:100%">Confirm appointment (demo)</button></form>`);
  $('#bookForm').addEventListener('submit', e => {
    e.preventDefault();
    const a = { doc: d.n, date: $('#bkDate').value, time: $('#bkTime').value, reason: $('#bkReason').value.trim(), ref: 'HL-' + Math.floor(1000 + Math.random() * 9000) };
    state.appointments.unshift(a);
    openModal(`<div style="text-align:center"><div class="feat-ico" style="margin:0 auto 14px;width:64px;height:64px">${icon('check', 32)}</div><h3 style="padding:0">Appointment confirmed (demo)</h3><p class="muted" style="margin:8px 0 16px">${d.n}<br>${fmtDate(a.date)} at ${a.time}<br>Reference: <b class="mono">${a.ref}</b></p><div class="disclaimer" style="text-align:left"><span data-icon="alert"></span><div>This is a simulated confirmation. No real appointment was created.</div></div><button class="btn primary" data-action="closeModal">Done</button></div>`);
    hydrate($('#modalBox')); toast('Demo appointment booked'); renderDoctors();
  });
}

const STATUS_CLS = { 'Frontend Demo': '', 'Prototype': 'teal', 'Requires AI Model': 'warn', 'Requires Backend': 'bad' };

/* ---------- Feasibility ---------- */
const FS = [
  ['Navigation, dashboard, forms, charts', 'Frontend Demo', 'HTML, CSS, JavaScript', 'Easy'],
  ['Image upload & preview', 'Frontend Demo', 'File API, Canvas', 'Easy'],
  ['Medicine reminders (in-browser)', 'Frontend Demo', 'JavaScript + localStorage', 'Easy'],
  ['Browser notifications for reminders', 'Prototype', 'Notifications API, Service Worker', 'Medium'],
  ['Printed-text OCR (labels, reports)', 'Requires Backend', 'Python, Tesseract / PaddleOCR', 'Medium'],
  ['Handwritten prescription recognition', 'Requires AI Model', 'Deep learning, labelled data', 'Hard'],
  ['Medicine package recognition', 'Requires AI Model', 'YOLO / CNN, dataset', 'Hard'],
  ['Food recognition & calories', 'Requires AI Model', 'CNN / vision-language model', 'Hard'],
  ['Report summarisation', 'Requires AI Model', 'LLM + medical review', 'Hard'],
  ['Health chatbot with safe answers', 'Requires AI Model', 'LLM, guardrails, clinical review', 'Hard'],
  ['User accounts & health records storage', 'Requires Backend', 'FastAPI/Flask, PostgreSQL, auth', 'Medium'],
  ['Drug interaction database', 'Requires Backend', 'Licensed clinical database, API', 'Hard'],
  ['Appointment booking & doctor profiles', 'Requires Backend', 'Backend, calendar, payments', 'Medium'],
  ['Video consultation', 'Prototype', 'WebRTC, signalling server', 'Medium'],
  ['Nearby hospitals & pharmacies', 'Prototype', 'Geolocation API, Maps / Places API', 'Medium'],
  ['Live ambulance tracking', 'Requires Backend', 'Driver GPS app, WebSocket server, Maps', 'Hard'],
  ['Privacy compliance (HIPAA/GDPR/DPDP)', 'Requires Backend', 'Encryption, audit logs, legal review', 'Hard']
];
let fsFilter = 'All';
function renderFeasibility() {
  const cnt = s => FS.filter(f => f[1] === s).length;
  $('#fsSummary').innerHTML = Object.keys(STATUS_CLS).map(s => `<div class="card stat"><div class="ico">${icon('layers', 24)}</div><div><div class="val">${cnt(s)}</div><div class="lbl">${s}</div></div></div>`).join('');
  $('#fsChips').innerHTML = ['All', ...Object.keys(STATUS_CLS)].map(s => `<button class="chip ${s === fsFilter ? 'active' : ''}" data-action="fsFilter" data-s="${s}">${s}</button>`).join('');
  const dif = { Easy: 'ok', Medium: 'warn', Hard: 'bad' };
  $('#fsBody').innerHTML = FS.filter(f => fsFilter === 'All' || f[1] === fsFilter).map(f => `<tr><td><b>${f[0]}</b></td><td>${badge(f[1], STATUS_CLS[f[1]])}</td><td class="muted">${f[2]}</td><td>${badge(f[3], dif[f[3]])}</td></tr>`).join('');
}

/* ---------- Export / reset / theme ---------- */
function exportData() {
  const data = { app: 'HealthLens AI (demo)', exportedAt: new Date().toISOString(), disclaimer: 'Fictional demo data only. Not real medical records. Not encrypted.', profile: state.records.profile, allergies: state.records.allergies, medicalHistory: state.records.history, reports: state.records.reports, vaccinations: state.records.vaccinations, medicineReminders: state.reminders, moodCheckIns: state.mood, journal: state.journal, appointments: state.appointments };
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = 'healthlens-demo-records.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 500);
  toast('Demo records exported as JSON');
}
function resetData() {
  state = makeState(); Object.keys(lensState).forEach(k => clearLens(k)); resetExtras(); recTab = 'Profile'; $('#chatLog').innerHTML = ''; addMsg('Demo data reset. Ask me a general health question!', 'bot');
  (ENTER[current] || (() => { }))(); toast('Demo data reset');
}
function toggleTheme() {
  const r = document.documentElement, light = r.dataset.theme !== 'light'; r.dataset.theme = light ? 'light' : 'dark';
  $('#themeBtn').innerHTML = icon(light ? 'moon' : 'sun');
}

/* ---------- Presentation mode ---------- */
const PRES = ['dashboard', 'mate', 'consult', 'hospital', 'ambulance', 'nearpharm', 'pharma', 'report', 'rx', 'drug', 'med', 'records', 'feasibility'];
const pres = { on: false, i: 0, timer: null };
function startPresent() {
  enterApp(PRES[0]); pres.on = true; pres.i = 0; document.body.classList.add('presenting');
  try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { }); } catch (e) { /* ignore */ }
  presGo(0); toast('Presentation mode · use ← → keys, Esc to exit');
}
function presGo(i) {
  pres.i = (i + PRES.length) % PRES.length; const id = PRES[pres.i];
  showPage(id); $('#presLabel').textContent = `${pres.i + 1}/${PRES.length} · ${pageLabel(id)}`;
  if (LENS[id]) { setTimeout(() => { if (pres.on && current === id) { useSample(id); analyze(id); } }, 500); }
  if (id === 'mate' && $('#chatLog').children.length < 2) setTimeout(() => pres.on && chatSend('How much sleep do I need?'), 700);
  if (id === 'ambulance' && !amb.on) setTimeout(() => { if (pres.on && current === id) startAmbulance(); }, 700);
  if (id === 'consult') setTimeout(() => { if (pres.on && current === id) startCall(1); }, 900);
  if (id === 'drug') setTimeout(() => { if (pres.on && current === 'drug') { $('#drugA').value = 'Warfarin'; $('#drugB').value = 'Aspirin'; checkDrug(); } }, 500);
}
function presAuto() {
  const b = $('#presAuto');
  if (pres.timer) { clearInterval(pres.timer); pres.timer = null; b.textContent = 'Auto: off'; } else { pres.timer = setInterval(() => presGo(pres.i + 1), 9000); b.textContent = 'Auto: on'; }
}
function presExit() {
  endCall(true);
  pres.on = false; clearInterval(pres.timer); pres.timer = null; $('#presAuto').textContent = 'Auto: off'; document.body.classList.remove('presenting');
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* ignore */ }
}

/* ---------- Per-page render hooks ---------- */
const ENTER = {
  dashboard: renderDashboard, records: renderRecords, med: renderMeds, mind: renderMind, body: renderBody,
  consult: renderDoctors, feasibility: renderFeasibility, hospital: () => renderPlaces('hosp'), nearpharm: () => renderPlaces('shop'),
  ambulance: () => renderAmb()
};

/* ---------- Click actions (event delegation) ---------- */
const ACT = {
  nav: el => { if ($('#landing') && !$('#landing').classList.contains('hide')) enterApp(el.dataset.page); else showPage(el.dataset.page); },
  enterApp: el => enterApp(el.dataset.page), showLanding, startPresent, openMenu, closeMenu, closeModal,
  modalBackdrop: (el, e) => { if (e.target === el) closeModal(); },
  toggleTheme, exportData, resetData,
  analyze: el => analyze(el.dataset.lens), sample: el => useSample(el.dataset.lens), clearLens: el => clearLens(el.dataset.lens),
  chip: el => chatSend(el.dataset.q),
  organ: el => selectOrgan(el.dataset.k),
  recTab: el => { recTab = el.dataset.tab; renderRecords(); },
  delAllergy: el => { state.records.allergies.splice(+el.dataset.i, 1); toast('Allergy removed'); renderRecords(); },
  checkDrug,
  startCall: el => startCall(+el.dataset.id), endCall: () => endCall(), toggleCam, consultSend: el => consultSay(el.dataset.q),
  pickPlace: el => pickPlace(el.dataset.t, +el.dataset.i), placeFilter: el => { places[el.dataset.t].f = el.dataset.f; renderPlaces(el.dataset.t); },
  openMaps: el => window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(el.dataset.q), '_blank', 'noopener'),
  orderMed: el => orderModal(+el.dataset.i),
  startAmb: () => startAmbulance(), cancelAmb: () => cancelAmbulance(), toggleVoice,
  addMed: () => medForm(), editMed: el => medForm(+el.dataset.id),
  delMed: el => { state.reminders = state.reminders.filter(r => r.id !== +el.dataset.id); toast('Reminder deleted'); renderMeds(); },
  takeMed: el => { const r = state.reminders.find(x => x.id === +el.dataset.id); r.taken = !r.taken; toast(r.taken ? `${r.name} marked as taken` : 'Marked as not taken'); renderMeds(); },
  mood: el => { const i = +el.dataset.i, m = MOODS[i]; state.moodSel = i; state.mood.unshift({ e: m[0], l: m[1], t: new Date().toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }) }); $('#moodMsg').textContent = m[2]; renderMind(); $('#moodMsg').textContent = m[2]; },
  saveJournal: () => { const t = $('#journalText').value.trim(); if (!t) return toast('Write something first', 'warn'); state.journal.unshift({ t: 'Just now', x: t }); $('#journalText').value = ''; toast('Journal entry saved'); renderMind(); },
  calm: el => calmModal(el.dataset.k),
  calmJournal: () => { closeModal(); $('#journalText').focus(); },
  waterPlus: () => { state.water = Math.min(8, state.water + 1); renderBody(); toast('Hydration updated'); },
  waterMinus: () => { state.water = Math.max(0, state.water - 1); renderBody(); },
  setWater: el => { state.water = +el.dataset.i; renderBody(); },
  logSleep: () => { const v = parseFloat($('#sleepInput').value); if (isNaN(v) || v < 0 || v > 14) return toast('Enter hours between 0 and 14', 'warn'); state.sleep = [...state.sleep.slice(1), v]; $('#sleepInput').value = ''; renderBody(); toast('Sleep logged'); },
  addSteps: () => { state.steps += 500; renderBody(); toast('+500 steps'); },
  docFilter: el => { docFilter = el.dataset.s; renderDoctors(); },
  book: el => bookModal(+el.dataset.id),
  cancelAppt: el => { state.appointments = state.appointments.filter(a => a.ref !== el.dataset.ref); toast('Appointment cancelled'); renderDoctors(); },
  fsFilter: el => { fsFilter = el.dataset.s; renderFeasibility(); },
  presPrev: () => presGo(pres.i - 1), presNext: () => presGo(pres.i + 1), presAuto, presExit,
  showNotifications: () => openModal(`<h3>Notifications</h3><p class="muted small" style="margin-bottom:12px">Demo notifications</p><div class="list"><div class="row">${icon('bell', 18)}<div class="grow"><b>Vitamin D3 reminder</b><small>09:30 AM</small></div></div><div class="row">${icon('user', 18)}<div class="grow"><b>Dr. Meera Iyer is available today (demo)</b><small>Just now</small></div></div></div>`),
  showProfile: () => openModal(`<h3>Aarav Sharma</h3><p class="muted small" style="margin-bottom:12px">Demo user · fictional profile</p><div class="btns"><button class="btn" data-action="nav" data-page="records">Health records</button><button class="btn" data-action="exportData">Export JSON</button><button class="btn danger" data-action="resetData">Reset demo</button></div>`)
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]'); if (!el) return;
  const fn = ACT[el.dataset.action]; if (fn) { if (el.tagName === 'A') e.preventDefault(); fn(el, e); }
  if (['nav', 'showNotifications', 'showProfile'].includes(el.dataset.action) === false && el.dataset.action !== 'modalBackdrop') { /* no-op */ }
  if (el.closest('#modalBox') && el.dataset.action === 'nav') closeModal();
  if (el.closest('#modalBox') && ['exportData', 'resetData'].includes(el.dataset.action)) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('#modal').classList.contains('open')) closeModal(); else if (pres.on) presExit(); }
  if (pres.on && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { if (e.key === 'ArrowRight') presGo(pres.i + 1); if (e.key === 'ArrowLeft') presGo(pres.i - 1); }
});
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && pres.on) presExit(); });

/* ---------- Global search ---------- */
function initSearch() {
  const inp = $('#globalSearch'), box = $('#searchResults');
  const run = () => {
    const q = inp.value.trim().toLowerCase(); if (!q) { box.classList.remove('open'); return []; }
    const hits = PAGES.filter(p => (p.label + ' ' + p.kw + ' ' + p.d).toLowerCase().includes(q)).slice(0, 6);
    box.innerHTML = hits.map(p => `<button data-action="nav" data-page="${p.id}">${icon(p.icon, 18)}<span><b>${p.label}</b><br><small class="muted">${p.d}</small></span></button>`).join('') || '<div class="muted small" style="padding:12px 14px">No modules found</div>';
    box.classList.add('open'); return hits;
  };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const h = run(); if (h[0]) { showPage(h[0].id); inp.value = ''; box.classList.remove('open'); } } });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) box.classList.remove('open'); else if (e.target.closest('#searchResults button')) { inp.value = ''; box.classList.remove('open'); } });
}

/* ==========================================================
   3D LAYER (Three.js r128 from CDN)
   One shared render loop; scenes are created lazily when a page
   is first opened and paused whenever they are hidden/off-screen.
   ========================================================== */
const T3 = { items: {}, running: false, mouse: { x: 0, y: 0 }, sel: 'heart' };
const has3D = () => typeof THREE !== 'undefined';
document.addEventListener('pointermove', e => { T3.mouse.x = e.clientX / innerWidth - .5; T3.mouse.y = e.clientY / innerHeight - .5; });

/* Create a stage (renderer + scene + camera + rotating rig) inside an element */
function stage(key, el, opts, build) {
  if (T3.items[key]) return T3.items[key];
  if (!el) return null;
  if (!has3D()) { el.innerHTML = '<div class="empty small">3D view needs internet once to load Three.js (CDN).</div>'; return null; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (err) { el.innerHTML = '<div class="empty small">WebGL is not available in this browser.</div>'; return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  el.innerHTML = ''; el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(opts.fov || 45, 1, .1, 100), rig = new THREE.Group();
  camera.position.set(...(opts.cam || [0, 0, 6])); scene.add(rig);
  scene.add(new THREE.AmbientLight(0xffffff, .7));
  const dl = new THREE.DirectionalLight(0xbdf3ff, 1); dl.position.set(3, 5, 5); scene.add(dl);
  const pl = new THREE.PointLight(0x14d9b5, 1.1, 30); pl.position.set(-4, -2, 4); scene.add(pl);
  const o = { key, el, renderer, scene, camera, rig, opts, w: 0, h: 0, inView: true, dragging: false, amp: 0 };
  if (opts.drag) attachDrag(o);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { o.inView = es[0].isIntersecting; }).observe(el);
  T3.items[key] = o; build(o); fit(o); startLoop();
  return o;
}
function fit(o) {
  const w = o.el.clientWidth, h = o.el.clientHeight;
  if (!w || !h || (w === o.w && h === o.h)) return;
  o.w = w; o.h = h; o.renderer.setSize(w, h, false); o.camera.aspect = w / h; o.camera.updateProjectionMatrix();
}
function attachDrag(o) {
  const c = o.renderer.domElement; let lx = 0, ly = 0, moved = 0;
  c.addEventListener('pointerdown', e => { o.dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; try { c.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } });
  c.addEventListener('pointermove', e => {
    if (!o.dragging) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    o.rig.rotation.y += dx * .01; o.rig.rotation.x = Math.max(-.8, Math.min(.8, o.rig.rotation.x + dy * .006));
  });
  c.addEventListener('pointerup', e => { o.dragging = false; if (moved < 5 && o.onClick) o.onClick(e); });
  c.addEventListener('pointercancel', () => { o.dragging = false; });
}
function startLoop() {
  if (T3.running) return; T3.running = true; let last = performance.now();
  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (document.hidden) return; const t = now / 1000;
    for (const k in T3.items) {
      const o = T3.items[k];
      if (!o.inView || !o.el.getClientRects().length) continue;
      if (k === 'bg' && !$('#landing').classList.contains('hide')) continue;
      fit(o); if (!o.w) continue;
      if (o.opts.auto && !o.dragging) o.rig.rotation.y += o.opts.auto * dt;
      if (o.opts.parallax) {
        const c = o.opts.cam;
        o.camera.position.x += (T3.mouse.x * o.opts.parallax - o.camera.position.x) * .05;
        o.camera.position.y += (c[1] - T3.mouse.y * o.opts.parallax * .6 - o.camera.position.y) * .05;
        o.camera.lookAt(0, 0, 0);
      }
      if (o.tick) o.tick(t, dt);
      o.renderer.render(o.scene, o.camera);
    }
  };
  requestAnimationFrame(frame);
}

/* ---- small 3D helpers ---- */
function labelSprite(text, { w = 256, h = 64, font = 26, color = '#e9f1ff', bg = 'rgba(5,11,28,.72)', sw = 1.6 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(sw, sw * h / w, 1);
  sp.setText = (txt, col) => {
    x.clearRect(0, 0, w, h); x.fillStyle = bg; x.beginPath();
    if (x.roundRect) x.roundRect(2, 2, w - 4, h - 4, 14); else x.rect(2, 2, w - 4, h - 4);
    x.fill(); x.fillStyle = col || color; x.font = `700 ${font}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2); tex.needsUpdate = true;
  };
  sp.setText(text); return sp;
}
function bond(p, q, r, mat) {
  const d = q.clone().sub(p), len = d.length(), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(p).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
function disposeGroup(g) {
  while (g.children.length) {
    const ch = g.children[0]; g.remove(ch);
    ch.traverse(n => { if (n.geometry) n.geometry.dispose(); if (n.material) { (Array.isArray(n.material) ? n.material : [n.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
  }
}
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hashStr = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7);
const glowMat = (color, k = .6) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: k, roughness: .35, metalness: .1 });

/* ---- 1. Landing hero: DNA helix + floating crosses ---- */
function buildHero(o) {
  const m1 = glowMat(0x14d9b5, .5), m2 = glowMat(0x22d3ee, .5), rm = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: .55, emissive: 0x1e6fa0 });
  const sg = new THREE.SphereGeometry(.13, 18, 18), cg = new THREE.CylinderGeometry(.035, .035, 2, 8), N = 30;
  for (let i = 0; i < N; i++) {
    const a = i * .48, y = (i - N / 2) * .2;
    const s1 = new THREE.Mesh(sg, m1); s1.position.set(Math.cos(a), y, Math.sin(a));
    const s2 = new THREE.Mesh(sg, m2); s2.position.set(-Math.cos(a), y, -Math.sin(a));
    const g = new THREE.Group(); g.position.y = y; g.rotation.y = -a;
    const r = new THREE.Mesh(cg, rm); r.rotation.z = Math.PI / 2; g.add(r); o.rig.add(s1, s2, g);
  }
  o.rig.rotation.z = .3;
  const n = 350, pos = new Float32Array(n * 3); for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - .5) * 11;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x67e8f9, size: .04, transparent: true, opacity: .8 })); o.scene.add(pts);
  const cross = i => { const g = new THREE.Group(), m = glowMat(0xffffff, .35); g.add(new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .14), m), new THREE.Mesh(new THREE.BoxGeometry(.14, .5, .14), m)); g.userData.a = i * Math.PI / 2; o.scene.add(g); return g; };
  const crosses = [0, 1, 2, 3].map(cross);
  o.tick = t => {
    pts.rotation.y = t * .03;
    crosses.forEach(c => { const a = c.userData.a + t * .4; c.position.set(Math.cos(a) * 2.7, Math.sin(t * .7 + c.userData.a) * 1.6, Math.sin(a) * 1.2); c.rotation.x = t; c.rotation.y = t * .7; });
  };
}

/* ---- 2. App background: connected particle network ---- */
function buildBg(o) {
  const n = 200, P = [], pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const p = new THREE.Vector3((Math.random() - .5) * 18, (Math.random() - .5) * 11, (Math.random() - .5) * 8); P.push(p); pos.set([p.x, p.y, p.z], i * 3); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  o.rig.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x22d3ee, size: .07, transparent: true, opacity: .8 })));
  const seg = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (P[i].distanceTo(P[j]) < 1.9) seg.push(P[i].x, P[i].y, P[i].z, P[j].x, P[j].y, P[j].z);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seg), 3));
  o.rig.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x14d9b5, transparent: true, opacity: .22 })));
  o.tick = t => { o.rig.rotation.x = Math.sin(t * .05) * .12; };
}

/* ---- 3. Dashboard: interactive 3D body explorer ---- */
const ORGANS = {
  heart: { n: 'Heart', ic: 'heart', v: () => '72 bpm', d: 'Resting heart rate is in a typical range (sample). Regular activity supports heart health.' },
  lungs: { n: 'Lungs', ic: 'activity', v: () => 'SpO₂ 98%', d: 'Sample pulse-oximeter style value. Real readings need a medical device.' },
  brain: { n: 'Brain & mood', ic: 'eye', v: () => state.mood.length ? state.mood[0].l : 'No check-in', d: 'Sleep and stress affect focus and mood. Try MindCare for a gentle check-in.' },
  stomach: { n: 'Digestion', ic: 'drop', v: () => state.water + '/8 glasses', d: 'Hydration and balanced meals support digestion (demo values).' },
  legs: { n: 'Muscles & legs', ic: 'activity', v: () => state.steps.toLocaleString() + ' steps', d: 'The daily movement goal in this demo is 8,000 steps.' }
};
function renderBodyInfo() {
  const el = $('#bodyInfo'); if (!el) return;
  el.innerHTML = Object.entries(ORGANS).map(([k, g]) => `<button class="row organ ${k === T3.sel ? 'sel' : ''}" data-action="organ" data-k="${k}">${icon(g.ic, 20)}<div class="grow"><b>${g.n}</b><small>${k === T3.sel ? g.d : 'Tap to inspect'}</small></div>${badge(g.v(), k === T3.sel ? 'teal' : '')}</button>`).join('')
    + `<div class="disclaimer" style="margin:6px 0 0"><span data-icon="alert"></span><div>Illustrative 3D model with sample values. Not a medical measurement.</div></div>`;
  hydrate(el);
}
function selectOrgan(k) { T3.sel = k; renderBodyInfo(); }
function buildBody(o) {
  o.organs = {};
  const holo = new THREE.MeshStandardMaterial({ color: 0x22d3ee, transparent: true, opacity: .13, emissive: 0x0b5b75, roughness: .4, side: THREE.DoubleSide, depthWrite: false });
  const lineMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: .32 });
  const part = (geo, x, y, z, rot = [0, 0, 0], key) => {
    const m = new THREE.Mesh(geo, holo); m.position.set(x, y, z); m.rotation.set(...rot); m.add(new THREE.LineSegments(new THREE.WireframeGeometry(geo), lineMat));
    if (key) { m.userData.key = key; m.userData.s0 = m.scale.clone(); (o.organs[key] = o.organs[key] || []).push(m); }
    o.rig.add(m); return m;
  };
  const Cy = (a, b, h, s = 16, hs = 1) => new THREE.CylinderGeometry(a, b, h, s, hs), Sp = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
  part(Sp(.42, 20, 16), 0, 2.4, 0); part(Cy(.15, .17, .3, 12), 0, 1.95, 0); part(Cy(.62, .5, 1.5, 20, 6), 0, 1.05, 0); part(Cy(.5, .44, .45), 0, .1, 0);
  [-1, 1].forEach(s => {
    part(Cy(.15, .12, 1.5, 12, 4), s * .88, .95, 0, [0, 0, s * .1]); part(Sp(.14, 12, 10), s * .97, .15, 0);
    part(Cy(.23, .16, 1.9, 14, 4), s * .27, -1.0, 0, [0, 0, 0], 'legs'); part(new THREE.BoxGeometry(.3, .14, .5), s * .27, -2.02, .1);
  });
  const mk = (geo, color, x, y, z, key, sc = [1, 1, 1]) => {
    const m = new THREE.Mesh(geo, glowMat(color, .55)); m.position.set(x, y, z); m.scale.set(...sc);
    m.userData.key = key; m.userData.s0 = m.scale.clone(); (o.organs[key] = o.organs[key] || []).push(m); o.rig.add(m); return m;
  };
  mk(Sp(.2, 20, 16), 0xfb4f6d, -.12, 1.4, .15, 'heart', [1, 1.15, .9]);
  mk(Sp(.26, 18, 14), 0x22d3ee, -.34, 1.4, -.02, 'lungs', [.8, 1.5, .8]); mk(Sp(.26, 18, 14), 0x22d3ee, .34, 1.4, -.02, 'lungs', [.8, 1.5, .8]);
  mk(Sp(.28, 20, 16), 0xc084fc, 0, 2.45, 0, 'brain', [1, .85, 1.1]);
  mk(Sp(.24, 18, 14), 0xfbbf24, -.18, .75, .1, 'stomach', [1.1, .8, .9]);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.95, .015, 8, 64), new THREE.MeshBasicMaterial({ color: 0x14d9b5 })); ring.rotation.x = Math.PI / 2; o.rig.add(ring);
  o.rig.position.y = -.35;
  const ray = new THREE.Raycaster(), v = new THREE.Vector2();
  o.onClick = e => {
    const r = o.renderer.domElement.getBoundingClientRect(); v.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v, o.camera); const hit = ray.intersectObjects(Object.values(o.organs).flat(), false)[0]; if (hit) selectOrgan(hit.object.userData.key);
  };
  o.tick = t => {
    ring.position.y = -2.1 + (Math.sin(t * .8) * .5 + .5) * 5;
    const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 72 / 60)), 4);
    Object.entries(o.organs).forEach(([k, ms]) => ms.forEach(m => {
      const sel = T3.sel === k, b = m.userData.s0, s = (sel ? 1.15 + Math.sin(t * 5) * .04 : 1) * (k === 'heart' ? 1 + beat * .16 : 1);
      m.scale.set(b.x * s, b.y * s, b.z * s); if (k !== 'legs') m.material.emissiveIntensity = sel ? 1.15 : .55;
    }));
  };
}

/* ---- 4. PharmaLens: 3D medicine pack + tablets ---- */
function buildPill(o) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 512, 320); g.addColorStop(0, '#0e7490'); g.addColorStop(1, '#14d9b5'); x.fillStyle = g; x.fillRect(0, 0, 512, 320);
  x.fillStyle = 'rgba(255,255,255,.92)'; x.fillRect(0, 210, 512, 110);
  x.fillStyle = '#fff'; x.font = '800 54px sans-serif'; x.fillText('PARACETAMOL', 28, 100); x.font = '600 28px sans-serif'; x.fillText('Tablets 500 mg', 30, 148);
  x.fillStyle = '#0e1c3a'; x.font = '700 26px sans-serif'; x.fillText('SAMPLE · DEMO ONLY', 30, 255); x.font = '20px sans-serif'; x.fillText('Not a real product label', 30, 290);
  const tex = new THREE.CanvasTexture(c), face = new THREE.MeshStandardMaterial({ map: tex, roughness: .5 }), side = new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: .5 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, .8), [side, side, side, side, face, face]); box.position.set(-1.3, 0, 0); box.rotation.y = .4; o.rig.add(box);
  const capsule = (r, len, c1, c2) => {
    const g = new THREE.Group(), m1 = new THREE.MeshStandardMaterial({ color: c1, roughness: .25, metalness: .1 }), m2 = new THREE.MeshStandardMaterial({ color: c2, roughness: .25, metalness: .1 });
    const cyl = new THREE.CylinderGeometry(r, r, len / 2, 24), sp = new THREE.SphereGeometry(r, 24, 16);
    const a = new THREE.Mesh(cyl, m1); a.position.y = len / 4; const b = new THREE.Mesh(cyl, m2); b.position.y = -len / 4;
    const sa = new THREE.Mesh(sp, m1); sa.position.y = len / 2; const sb = new THREE.Mesh(sp, m2); sb.position.y = -len / 2; g.add(a, b, sa, sb); return g;
  };
  const p1 = capsule(.22, 1, 0x14d9b5, 0xffffff); p1.position.set(1.5, .7, .2); p1.rotation.z = .8; o.rig.add(p1);
  const tab = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .16, 40), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: .3 })); tab.position.set(1.6, -.6, .3); tab.rotation.x = 1.2;
  const groove = new THREE.Mesh(new THREE.BoxGeometry(.84, .03, .04), new THREE.MeshStandardMaterial({ color: 0x94a3b8 })); groove.position.y = .09; tab.add(groove); o.rig.add(tab);
  o.tick = t => { p1.position.y = .7 + Math.sin(t * 1.5) * .12; p1.rotation.x = t * .6; tab.position.y = -.6 + Math.cos(t * 1.3) * .1; };
}

/* ---- 5. HealthTalk: AI orb that "thinks" while the bot is typing ---- */
function buildOrb(o) {
  const geo = new THREE.IcosahedronGeometry(1, 2), mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x14d9b5, emissive: 0x0a7a8a, wireframe: true }));
  const core = new THREE.Mesh(new THREE.SphereGeometry(.55, 20, 16), glowMat(0x22d3ee, .9)); o.rig.add(mesh, core);
  const base = Float32Array.from(geo.attributes.position.array);
  o.tick = t => {
    const p = geo.attributes.position, amp = .1 + o.amp * .22, f = 1 + o.amp * 2;
    for (let i = 0; i < p.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2], k = 1 + amp * Math.sin(x * 3 + t * 2 * f) * Math.sin(y * 3 + t * 1.7 * f); p.setXYZ(i, x * k, y * k, z * k); }
    p.needsUpdate = true; core.scale.setScalar(1 + Math.sin(t * 3 * f) * .08);
  };
}

/* ---- 6. Drug Safety: molecule view linked by a severity beam ---- */
function molecule(name, color) {
  const r = rng(hashStr(name)), g = new THREE.Group(), pts = [new THREE.Vector3()], par = [0];
  for (let i = 1; i < 8; i++) { const pi = Math.floor(r() * i); par.push(pi); pts.push(pts[pi].clone().add(new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize().multiplyScalar(.45 + r() * .55))); }
  const c = pts.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length); pts.forEach(p => p.sub(c));
  const cols = [color, 0xffffff, 0x60a5fa], bm = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: .4 });
  pts.forEach((p, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(.13 + r() * .1, 18, 14), glowMat(cols[i % 3], .35)); s.position.copy(p); g.add(s); if (i) g.add(bond(pts[par[i]], p, .035, bm)); });
  return g;
}
function buildMol(o) {
  o.sev = null;
  o.set = (a, b, sev) => {
    disposeGroup(o.rig); o.sev = sev;
    o.A = molecule(a, 0x14d9b5); o.A.position.x = -2; o.B = molecule(b, 0x22d3ee); o.B.position.x = 2;
    const col = { major: 0xfb7185, moderate: 0xfbbf24, minor: 0x34d399 }[sev] || 0x22d3ee;
    o.beam = bond(new THREE.Vector3(-1.1, 0, 0), new THREE.Vector3(1.1, 0, 0), sev ? .05 : .02, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: sev ? .9 : .3 }));
    const la = labelSprite(a, { sw: 1.7 }), lb = labelSprite(b, { sw: 1.7 }), ls = labelSprite(sev ? sev.toUpperCase() + ' (demo)' : 'No match in sample list', { sw: 2.4, color: sev === 'major' ? '#fb7185' : sev === 'moderate' ? '#fbbf24' : '#34d399' });
    la.position.set(-2, -1.7, 0); lb.position.set(2, -1.7, 0); ls.position.set(0, 1.7, 0); o.rig.add(o.A, o.B, o.beam, la, lb, ls);
  };
  o.camera.position.set(0, 0, 7.5); o.set('Paracetamol', 'Ibuprofen', null);
  o.tick = (t, dt) => { o.A.rotation.y += dt * .7; o.B.rotation.y -= dt * .7; o.beam.material.opacity = o.sev ? .6 + Math.sin(t * 5) * .3 : .3; };
}

/* ---- lazy page -> scene wiring ---- */
function init3D(page) {
  const S = {
    hero: () => stage('hero', $('#heroCanvas'), { cam: [0, 0, 10], fov: 42, auto: .5, parallax: 1.2 }, buildHero),
    bg: () => stage('bg', $('#bgCanvas'), { cam: [0, 0, 8], fov: 55, auto: .012, parallax: .8 }, buildBg),
    dashboard: () => stage('body', $('#bodyCanvas'), { cam: [0, .3, 8.4], fov: 38, auto: .3, drag: true }, buildBody),
    pharma: () => stage('pill', $('#pillCanvas'), { cam: [0, 0, 6], auto: .45, drag: true }, buildPill),
    mate: () => stage('orb', $('#aiOrb'), { cam: [0, 0, 3.2], auto: .5 }, buildOrb),
    drug: () => stage('mol', $('#molCanvas'), { cam: [0, 0, 7.5], drag: true }, buildMol),
    consult: () => stage('pulse', $('#pulseCanvas'), { cam: [0, 0, 7], fov: 40, parallax: .8 }, buildPulse),
    hospital: () => stage('cityH', $('#hospCanvas'), { cam: [0, 8, 10], fov: 40, auto: .08, drag: true }, o => buildCity(o, 'hosp')),
    nearpharm: () => stage('cityP', $('#shopCanvas'), { cam: [0, 8, 10], fov: 40, auto: .08, drag: true }, o => buildCity(o, 'shop')),
    ambulance: () => stage('cityA', $('#ambCanvas'), { cam: [0, 8.5, 10], fov: 40, drag: true }, o => buildCity(o, 'amb'))
  };
  if (S[page]) S[page]();
}

/* ---- Illustrated doctor avatars (inline SVG, no external images) ---- */
function docAvatar(d) {
  const cols = [['#14d9b5', '#0ea5e9'], ['#22d3ee', '#6366f1'], ['#34d399', '#14b8a6'], ['#60a5fa', '#3b82f6'], ['#a78bfa', '#6366f1'], ['#fbbf24', '#f97316']][(d.id - 1) % 6];
  const skin = d.id % 2 ? '#f2c9a0' : '#c68a5e';
  return `<svg class="docimg" viewBox="0 0 120 120" role="img" aria-label="${esc(d.n)}"><defs><linearGradient id="dg${d.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cols[0]}"/><stop offset="1" stop-color="${cols[1]}"/></linearGradient></defs><rect width="120" height="120" rx="60" fill="url(#dg${d.id})"/><path d="M20 112c4-26 20-36 40-36s36 10 40 36z" fill="#fff"/><path d="M46 78l14 22 14-22" fill="none" stroke="#0e1c3a" stroke-width="3"/><circle cx="60" cy="48" r="20" fill="${skin}"/><path d="M40 46c2-16 14-22 22-20 10 1 18 8 18 20-6-8-14-10-22-10s-14 2-18 10z" fill="#1b2638"/><path d="M48 92c0 10 24 10 24 0" fill="none" stroke="#14d9b5" stroke-width="3"/><circle cx="60" cy="102" r="4" fill="#14d9b5"/></svg>`;
}

/* ---- 3D tilt on hover cards ---- */
function initTilt() {
  if (matchMedia('(hover: none)').matches) return;
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card.hover, .fcard'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--mx', (x + .5) * 100 + '%'); c.style.setProperty('--my', (y + .5) * 100 + '%');
    c.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
  });
  document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.card.hover, .fcard'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}


/* ==========================================================
   NEW FEATURES (all simulated demo data)
   ========================================================== */

/* ---------- Feature cards with images ---------- */
const img = id => (typeof CARD_IMAGES !== 'undefined' && CARD_IMAGES[id]) || '';
const FEATURE_ORDER = ['mate', 'consult', 'hospital', 'ambulance', 'nearpharm', 'pharma', 'report', 'rx', 'drug', 'med', 'records', 'food', 'mind', 'body', 'feasibility', 'privacy'];
const NEW_IDS = ['mate', 'consult', 'hospital', 'ambulance', 'nearpharm'];
function featureCard(id, action, i) {
  const p = PAGES.find(x => x.id === id);
  return `<button class="fcard reveal" style="--d:${(i % 4) * 70}ms" data-action="${action}" data-page="${id}"><div class="fimg"><img src="${img(id)}" alt="">${NEW_IDS.includes(id) ? '<span class="newtag">NEW</span>' : ''}</div><div class="fbody"><h3>${icon(p.icon, 18)}${p.label}</h3><p>${p.d}</p></div></button>`;
}
function buildCards() {
  $('#landFeats').innerHTML = FEATURE_ORDER.map((id, i) => featureCard(id, 'enterApp', i)).join('');
  $('#dashFeats').innerHTML = FEATURE_ORDER.map((id, i) => featureCard(id, 'nav', i)).join('');
  PAGES.forEach(p => {
    const head = $('#page-' + p.id + ' .page-head');
    if (head && img(p.id)) head.insertAdjacentHTML('beforeend', `<img class="head-img" src="${img(p.id)}" alt="">`);
  });
}
function initReveal() {
  if (!('IntersectionObserver' in window)) return $$('.reveal').forEach(e => e.classList.add('in'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach(e => io.observe(e));
}

/* ---------- Health Mate voice (browser speech synthesis) ---------- */
let voiceOn = false;
function speak(t) { if (voiceOn && window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-IN'; speechSynthesis.speak(u); } }
function toggleVoice() {
  voiceOn = !voiceOn; $('#voiceBtn').textContent = voiceOn ? '🔊 Voice: on' : '🔈 Voice: off';
  if (!voiceOn && window.speechSynthesis) speechSynthesis.cancel();
}

/* ---------- Online Doctor Consult ---------- */
const call = { doc: null, stream: null, timer: null, start: 0 };
function startCall(id) {
  endCall(true);
  const d = DOCTORS.find(x => x.id === id); call.doc = d; call.start = Date.now();
  $('#callRoom').hidden = false;
  $('#callName').textContent = d.n + ' · ' + d.sp;
  $('#callDoc').innerHTML = docAvatar(d) + '<div class="wave"><i></i><i></i><i></i><i></i><i></i></div><span class="small">Simulated doctor video</span>';
  $('#callLog').innerHTML = ''; callMsg(`Namaste! I am ${esc(d.n)} (demo). What would you like to discuss today?`, 'bot');
  $('#callQuick').innerHTML = ['I have a headache since morning', 'I want to discuss my report', 'I need a follow-up'].map(q => `<button class="chip" data-action="consultSend" data-q="${q}">${q}</button>`).join('');
  call.timer = setInterval(() => { const s = Math.floor((Date.now() - call.start) / 1000); $('#callTime').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
  $('#callTime').textContent = '00:00';
  $('#callRoom').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function callMsg(t, who) { const log = $('#callLog'), d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = t; log.appendChild(d); log.scrollTop = log.scrollHeight; }
function consultSay(q) {
  q = q.trim(); if (!q || !call.doc) return;
  callMsg(esc(q), 'user');
  const doc = call.doc;
  setTimeout(() => { if (call.doc === doc) callMsg('Thank you for sharing (scripted demo reply). A real doctor would ask about duration, other symptoms and your current medicines before advising. If symptoms are severe or sudden, please seek urgent care.', 'bot'); }, 900);
}
async function toggleCam() {
  if (call.stream) return stopCam();
  const doc = call.doc;
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    if (!doc || call.doc !== doc) return s.getTracks().forEach(t => t.stop());
    call.stream = s; $('#selfVideo').srcObject = s; $('#selfBox').classList.add('on');
  } catch (e) { toast('Camera not available or permission denied', 'warn'); }
}
function stopCam() {
  if (call.stream) call.stream.getTracks().forEach(t => t.stop());
  call.stream = null; $('#selfVideo').srcObject = null; $('#selfBox').classList.remove('on');
}
function endCall(silent) {
  if (!call.doc) return;
  clearInterval(call.timer); stopCam(); call.doc = null; $('#callRoom').hidden = true;
  if (!silent) toast('Demo consultation ended');
}

/* ---------- Nearby hospitals & pharmacy stores (fictional) ---------- */
const places = {
  hosp: { sel: 0, f: 'All', filters: ['All', 'Emergency', 'ICU'], list: [
    { n: 'CityCare Hospital', km: 1.2, r: 4.7, tags: ['Emergency', 'ICU'], info: '24×7 · 42 beds free (sample)', x: -3, z: -2 },
    { n: 'Sunrise Multispeciality', km: 2.4, r: 4.5, tags: ['Emergency'], info: '24×7 · 18 beds free (sample)', x: 3, z: -1 },
    { n: 'GreenLife Clinic', km: 3.1, r: 4.6, tags: [], info: 'Open till 9 PM', x: -2, z: 2 },
    { n: 'Apex Heart Institute', km: 4.8, r: 4.8, tags: ['Emergency', 'ICU'], info: '24×7 · Cardiac care', x: 2, z: 3 }] },
  shop: { sel: 0, f: 'All', filters: ['All', '24×7', 'Delivery'], list: [
    { n: 'MediPlus Store', km: 0.4, r: 4.6, tags: ['24×7', 'Delivery'], info: 'Delivery in about 25 min (sample)', x: -1, z: 1 },
    { n: 'Jan Health Pharmacy', km: 0.9, r: 4.4, tags: ['Delivery'], info: 'Open till 11 PM', x: 3, z: 2 },
    { n: 'WellCare Chemist', km: 1.7, r: 4.5, tags: ['24×7'], info: 'Open all night', x: -3, z: -2 },
    { n: 'QuickMeds', km: 2.2, r: 4.2, tags: [], info: 'Open till 10 PM', x: 2, z: -3 }] }
};
function renderPlaces(t) {
  const P = places[t], hosp = t === 'hosp';
  const shown = P.list.map((p, i) => ({ p, i })).filter(({ p }) => P.f === 'All' || p.tags.includes(P.f));
  if (!shown.some(x => x.i === P.sel) && shown[0]) P.sel = shown[0].i;
  $('#' + t + 'Chips').innerHTML = P.filters.map(f => `<button class="chip ${f === P.f ? 'active' : ''}" data-action="placeFilter" data-t="${t}" data-f="${f}">${f}</button>`).join('');
  $('#' + t + 'List').innerHTML = shown.map(({ p, i }) => `<div class="row place ${i === P.sel ? 'sel' : ''}" data-action="pickPlace" data-t="${t}" data-i="${i}"><div class="avatar">${icon(hosp ? 'plus' : 'pill', 18)}</div><div class="grow"><b>${p.n}</b><small>${p.km} km · ★ ${p.r} · ${p.info}</small></div>${p.tags.map(x => badge(x, 'teal')).join('')}${hosp ? '<button class="btn sm danger" data-action="nav" data-page="ambulance">Ambulance</button>' : `<button class="btn sm primary" data-action="orderMed" data-i="${i}">Order</button>`}</div>`).join('');
  const c = T3.items[hosp ? 'cityH' : 'cityP']; if (c) c.refresh();
}
function pickPlace(t, i) { places[t].sel = i; renderPlaces(t); }
function orderModal(i) {
  const s = places.shop.list[i];
  openModal(`<h3>Order from ${s.n}</h3><p class="muted small" style="margin-bottom:14px">Demo order only. Prescription medicines need a valid prescription.</p>
    <form id="orderForm"><label class="field">Medicine name<input id="orName" required placeholder="e.g. ORS sachets"></label><label class="field">Quantity<input type="number" id="orQty" min="1" max="20" value="1" required></label><button class="btn primary" type="submit" style="width:100%">Place demo order</button></form>`);
  $('#orderForm').addEventListener('submit', e => { e.preventDefault(); toast(`Demo order placed: ${$('#orQty').value} × ${$('#orName').value.trim()}. Nothing will be delivered.`); closeModal(); });
}

/* ---------- Ambulance tracking (simulation) ---------- */
const AMB_PATH = [[-4, -4], [-4, 0], [0, 0], [0, 2], [2, 2]];
const AMB_SECONDS = 40;
const AMB_STEPS = ['Request received', 'Driver assigned', 'On the way', 'Arriving soon', 'Reached pickup point'];
const amb = { on: false, t0: 0, p: 0, last: -1 };
const ambStep = () => amb.p >= 1 ? 4 : amb.p > .8 ? 3 : amb.p > .15 ? 2 : amb.p > .05 ? 1 : 0;
const ambStatus = () => AMB_STEPS[ambStep()] + ' (demo)';
function startAmbulance() { amb.on = true; amb.t0 = Date.now(); amb.p = 0; amb.last = -1; renderAmb(); toast('Demo only: no real ambulance is called', 'warn'); }
function cancelAmbulance() { amb.on = false; amb.p = 0; renderAmb(); toast('Demo request cancelled'); }
function ambTick() {
  if (!amb.on) return;
  amb.p = Math.min(1, (Date.now() - amb.t0) / (AMB_SECONDS * 1000));
  if (current === 'ambulance') renderAmb();
}
function renderAmb() {
  const step = amb.on ? ambStep() : -1, left = Math.ceil(6 * (1 - amb.p));
  $('#ambEta').textContent = !amb.on ? '--' : amb.p >= 1 ? 'Arrived' : left + ' min';
  $('#ambDist').textContent = amb.on ? `${(2.4 * (1 - amb.p)).toFixed(1)} km away · simulated` : 'Press "Request ambulance" to start the demo';
  $('#ambBar').style.width = (amb.on ? amb.p * 100 : 0) + '%';
  $('#ambCancel').disabled = !amb.on;
  if (amb.last !== step) {
    amb.last = step;
    $('#ambSteps').innerHTML = AMB_STEPS.map((s, i) => `<div class="tl-item ${i <= step ? 'done' : ''}"><h4>${s}</h4></div>`).join('');
    $('#ambDriver').innerHTML = step >= 1 ? `<div class="row"><div class="avatar">RK</div><div class="grow"><b>Ravi Kumar · DL 1A XX 0000</b><small>Sample driver · Basic life support unit</small></div>${badge('Demo', 'warn')}</div>` : '<p class="muted small">No driver assigned yet.</p>';
  }
}
function resetExtras() {
  endCall(true); amb.on = false; amb.p = 0; amb.last = -1; renderAmb();
  places.hosp.sel = places.shop.sel = 0; places.hosp.f = places.shop.f = 'All';
}

/* ---------- 3D city map (hospitals, stores, ambulance) ---------- */
function buildCity(o, type) {
  const std = (c, e = 0) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: .45, metalness: .2 });
  const box = (w, h, d, m, x, y, z, parent = o.rig) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); parent.add(b); return b; };
  o.camera.lookAt(0, 0, 0);
  box(11, .2, 11, std(0x0b1d3d), 0, -.12, 0);
  const road = std(0x1f3a63);
  [-4, 0, 2, 4].forEach(v => { box(10.4, .04, .55, road, 0, 0, v); box(.55, .045, 10.4, road, v, 0, 0); });
  const rand01 = rng(11), taken = type === 'amb' ? [[3, 3]] : places[type].list.map(p => [p.x, p.z]);
  [-3, -2, -1, 1, 3].forEach(x => [-3, -2, -1, 1, 3].forEach(z => {
    if (taken.some(t => t[0] === x && t[1] === z)) return;
    const h = .25 + rand01() * 1.1, b = box(.55, h, .55, std(0x1b4b7a, .15), x, h / 2, z);
    b.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.geometry), new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: .45 })));
  }));
  const pin = (color) => {
    const g = new THREE.Group(), m = std(color, .55);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 20, 16), m); head.position.y = .55;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.2, .45, 20), m); tip.position.y = .22; tip.rotation.x = Math.PI;
    g.add(head, tip); o.rig.add(g); return g;
  };
  const halo = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 8, 48), new THREE.MeshBasicMaterial({ color: 0x14d9b5, transparent: true }));
  halo.rotation.x = Math.PI / 2; halo.position.y = .06; o.rig.add(halo);
  const you = pin(0x3b82f6), youTag = labelSprite('You', { sw: 1, font: 30 }); youTag.position.y = 1.2; you.add(youTag);

  if (type === 'amb') {
    you.position.set(2, 0, 2);
    const pts = AMB_PATH.map(([x, z]) => new THREE.Vector3(x, .12, z)), mat = new THREE.MeshBasicMaterial({ color: 0x14d9b5 });
    pts.slice(1).forEach((p, i) => o.rig.add(bond(pts[i], p, .06, mat)));
    const van = new THREE.Group();
    box(.8, .4, .42, std(0xf8fafc, .25), -.08, .34, 0, van); box(.28, .3, .42, std(0xf8fafc, .25), .44, .29, 0, van);
    box(.82, .07, .44, std(0xfb4f6d, .5), -.08, .27, 0, van);
    box(.3, .02, .09, std(0xfb4f6d, .6), -.1, .56, 0, van); box(.09, .021, .3, std(0xfb4f6d, .6), -.1, .56, 0, van);
    const lampR = box(.12, .1, .18, std(0xff2244, 1), .18, .6, -.1, van), lampB = box(.12, .1, .18, std(0x2266ff, 1), .18, .6, .1, van);
    [-.3, .36].forEach(x => [-.22, .22].forEach(z => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .08, 20), std(0x050b1c)); w.rotation.x = Math.PI / 2; w.position.set(x, .13, z); van.add(w); }));
    van.scale.setScalar(1.25); o.rig.add(van);
    const lens = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), total = lens.reduce((a, b) => a + b, 0);
    o.tick = t => {
      let d = (amb.on ? Math.min(1, (Date.now() - amb.t0) / (AMB_SECONDS * 1000)) : 0) * total, i = 0;
      while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
      const a = pts[i], b = pts[i + 1];
      van.position.lerpVectors(a, b, Math.min(1, d / lens[i])); van.position.y = 0;
      van.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
      const blink = amb.on && Math.sin(t * 12) > 0; lampR.visible = !amb.on || blink; lampB.visible = !amb.on || !blink;
      halo.position.set(2, .06, 2); halo.scale.setScalar(1 + (t % 1.4)); halo.material.opacity = 1 - (t % 1.4) / 1.4;
    };
    return;
  }

  const P = places[type], color = type === 'hosp' ? 0xfb4f6d : 0x14d9b5;
  const pins = P.list.map((p, i) => {
    const g = pin(color); g.position.set(p.x, 0, p.z); g.userData.i = i;
    const tag = labelSprite(p.n, { w: 360, h: 60, font: 25, sw: 2.1 }); tag.position.y = 1.15; g.add(tag); g.userData.tag = tag;
    return g;
  });
  let route;
  o.refresh = () => {
    const s = P.list[P.sel];
    if (route) { o.rig.remove(route); route.traverse(n => { if (n.geometry) n.geometry.dispose(); }); }
    route = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee }), a = new THREE.Vector3(0, .1, 0), b = new THREE.Vector3(s.x, .1, 0), c = new THREE.Vector3(s.x, .1, s.z);
    route.add(bond(a, b, .06, mat), bond(b, c, .06, mat)); o.rig.add(route);
    pins.forEach((g, i) => { g.visible = P.f === 'All' || P.list[i].tags.includes(P.f); g.userData.tag.visible = i === P.sel; });
    halo.position.set(s.x, .06, s.z);
  };
  o.refresh();
  const ray = new THREE.Raycaster(), v = new THREE.Vector2();
  o.onClick = e => {
    const r = o.renderer.domElement.getBoundingClientRect(); v.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v, o.camera);
    const hit = ray.intersectObjects(pins.filter(g => g.visible).flatMap(g => g.children.filter(c => c.isMesh)), false)[0];
    if (hit) pickPlace(type, hit.object.parent.userData.i);
  };
  o.tick = t => {
    pins.forEach((g, i) => { g.position.y = i === P.sel ? Math.abs(Math.sin(t * 3)) * .35 : 0; g.scale.setScalar(i === P.sel ? 1.2 : 1); });
    halo.scale.setScalar(1 + (t % 1.4)); halo.material.opacity = 1 - (t % 1.4) / 1.4;
  };
}

/* ---------- 3D heartbeat wave (consult page) ---------- */
function buildPulse(o) {
  const n = 220, pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x14d9b5 })); o.rig.add(line);
  const dots = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x67e8f9, size: .06 })); o.rig.add(dots);
  const hs = new THREE.Shape(); hs.moveTo(0, -1); hs.bezierCurveTo(-.4, -.55, -1.2, -.1, -1.1, .5); hs.bezierCurveTo(-1, 1.1, -.2, 1.15, 0, .55); hs.bezierCurveTo(.2, 1.15, 1, 1.1, 1.1, .5); hs.bezierCurveTo(1.2, -.1, .4, -.55, 0, -1);
  const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: .3, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 5 }), glowMat(0xfb4f6d, .35));
  heart.position.set(0, .6, -.2); o.rig.add(heart);
  o.tick = t => {
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1) * 12 - 6, p = (((x * .45 - t * .9) % 1) + 1) % 1;
      const y = p > .4 && p < .45 ? .9 : p >= .45 && p < .5 ? -.45 : p > .65 && p < .75 ? Math.sin((p - .65) * 31.4) * .22 : 0;
      pos.set([x, y - 1, 0], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
    const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 7)), 6) * .18; heart.scale.setScalar(.7 * beat); heart.rotation.y = Math.sin(t * .8) * .5;
  };
}

/* ---------- Init ---------- */
function init() {
  buildNav(); hydrate();
  $$('.lens').forEach(buildLens); initChat(); initDrug();
  $('#docSearch').addEventListener('input', renderDoctors);
  initSearch(); resetExtras();
  $('#callForm').addEventListener('submit', e => { e.preventDefault(); consultSay($('#callInput').value); $('#callInput').value = ''; });
  initReveal(); setInterval(ambTick, 500);
  initTilt(); init3D('hero'); init3D('bg');
  const h = location.hash.replace('#', '');
  if (h && PAGES.some(p => p.id === h)) enterApp(h);
}
init();