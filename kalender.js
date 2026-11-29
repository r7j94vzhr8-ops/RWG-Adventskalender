'use strict';
const $ = id => document.getElementById(id);
const config = window.KALENDER || {};
const UI = {
  de: {
    language:'Sprache', title:'RWG and Friends · Adventskalender', dates:'01—24 Dezember',
    headline:'Jeden Tag ein bisschen', stronger:'stärker.', intro:'Dein Trainings-Adventskalender. Such dir ein Türchen und entdecke, was heute auf dich wartet.',
    settings:'Kalendereinstellungen', calendar:'Adventskalender mit 24 Türchen', picture:'Zwei RWG-Maskottchen mit Weihnachtsmützen im festlichen Kranz',
    yourImage:'Dein Kalenderbild', missingTitle:'Noch das Bild einsetzen.', missingBody:'Wähle dein RWG-Weihnachtsbild aus. Danach liegen alle 24 Türchen direkt auf dem Bild.', chooseImage:'Bild auswählen', imageHelp:'Oder speichere es als kalenderbild.png neben dieser HTML-Datei. So ist es auch beim Weitergeben dabei.',
    footer:'24 Tage. Ein Team.', unlock:'Alle Türchen freigeben', lock:'Datumssperre einschalten', all:'Alle 24 Türchen sind verfügbar.', before:'Das erste Türchen öffnet am 1. Dezember.', available:'{n} von 24 Türchen sind freigegeben.', season:'Advent {year}',
    passwordHelp:'Gib das Trainer-Passwort ein, um die Datumssperre auszuschalten.', password:'Passwort', cancel:'Abbrechen', confirm:'Freigeben', wrongPassword:'Das Passwort stimmt nicht. Bitte versuche es erneut.', emptyPassword:'Bitte gib das Trainer-Passwort ein.',
    close:'Türchen schließen', back:'Zurück zum Kalender', dialogFooter:'RWG · Gemeinsam durch den Advent', day:'Türchen {n}', locked:'noch geschlossen', open:'Türchen öffnen', from:'Ab {date}', wait:'Noch etwas Geduld: Türchen {n} öffnet am {date}.', category:'Dein Adventsmoment', contentTitle:'Dein Inhalt für Tag {n}', missingContent:'Hier ist Platz für deine Übungen. Trage den Inhalt für diesen Tag in inhalte.js ein.'
  },
  en: {
    language:'Language', title:'RWG and Friends · Advent calendar', dates:'1–24 December',
    headline:'A little', stronger:'stronger every day.', intro:'Your training Advent calendar. Pick a door and discover what is waiting for you today.',
    settings:'Calendar settings', calendar:'Advent calendar with 24 doors', picture:'Two RWG mascots wearing Christmas hats inside a festive wreath',
    yourImage:'Your calendar image', missingTitle:'Add your image.', missingBody:'Choose your RWG Christmas image. All 24 doors will then appear directly on the image.', chooseImage:'Choose image', imageHelp:'Or save it as kalenderbild.png next to this HTML file so it is included when you share the calendar.',
    footer:'24 days. One team.', unlock:'Unlock all doors', lock:'Enable date restrictions', all:'All 24 doors are available.', before:'The first door opens on 1 December.', available:'{n} of 24 doors are available.', season:'Advent {year}',
    passwordHelp:'Enter the trainer password to disable date restrictions.', password:'Password', cancel:'Cancel', confirm:'Unlock', wrongPassword:'Incorrect password. Please try again.', emptyPassword:'Please enter the trainer password.',
    close:'Close door', back:'Back to the calendar', dialogFooter:'RWG · Through Advent together', day:'Door {n}', locked:'not yet available', open:'Open door', from:'Available from {date}', wait:'A little patience: door {n} opens on {date}.', category:'Your Advent moment', contentTitle:'Your content for day {n}', missingContent:'There is space for your exercises here. Add this day’s content in inhalte.js.'
  },
  sv: {
    language:'Språk', title:'RWG and Friends · Julkalender', dates:'1–24 december',
    headline:'Lite', stronger:'starkare varje dag.', intro:'Din träningsjulkalender. Välj en lucka och upptäck vad som väntar på dig idag.',
    settings:'Kalenderinställningar', calendar:'Julkalender med 24 luckor', picture:'Två RWG-maskotar med tomteluvor i en julkrans',
    yourImage:'Din kalenderbild', missingTitle:'Lägg till bilden.', missingBody:'Välj din RWG-julbild. Då visas alla 24 luckorna direkt på bilden.', chooseImage:'Välj bild', imageHelp:'Du kan också spara bilden som kalenderbild.png bredvid den här HTML-filen, så följer den med när du delar kalendern.',
    footer:'24 dagar. Ett lag.', unlock:'Lås upp alla luckor', lock:'Aktivera datumspärren', all:'Alla 24 luckor är tillgängliga.', before:'Den första luckan öppnas den 1 december.', available:'{n} av 24 luckor är tillgängliga.', season:'Advent {year}',
    passwordHelp:'Ange tränarlösenordet för att stänga av datumspärren.', password:'Lösenord', cancel:'Avbryt', confirm:'Lås upp', wrongPassword:'Fel lösenord. Försök igen.', emptyPassword:'Ange tränarlösenordet.',
    close:'Stäng luckan', back:'Tillbaka till kalendern', dialogFooter:'RWG · Tillsammans genom advent', day:'Lucka {n}', locked:'inte tillgänglig än', open:'Öppna luckan', from:'Tillgänglig från den {date}', wait:'Lite tålamod: lucka {n} öppnas den {date}.', category:'Din adventsstund', contentTitle:'Ditt innehåll för dag {n}', missingContent:'Här finns plats för dina övningar. Lägg till innehållet för den här dagen i inhalte.js.'
  }
};
let language = Object.hasOwn(UI, config.sprache) ? config.sprache : 'de';
try { const saved = localStorage.getItem('rwg-advent-language'); if (Object.hasOwn(UI, saved)) language = saved; } catch {}
config.sprache = language;
const t = (key, values = {}) => UI[language][key].replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
function dateLabel(day, withYear = false) {
  return new Intl.DateTimeFormat({de:'de-DE',en:'en-GB',sv:'sv-SE'}[language], {day:'numeric',month:'long',...(withYear ? {year:'numeric'} : {}),timeZone:'UTC'}).format(new Date(Date.UTC(calendarYear,11,day)));
}
function applyLanguage() {
  config.sprache = language;
  document.documentElement.lang = language;
  document.title = t('title');
  $('language').value = language;
  document.querySelectorAll('[data-i18n]').forEach(el => {el.textContent = t(el.dataset.i18n);});
  document.querySelector('.toolbar').setAttribute('aria-label',t('settings'));
  $('calendar').setAttribute('aria-label',t('calendar'));
  $('picture').alt = t('picture');
  $('close').setAttribute('aria-label',t('close'));
  $('notice').textContent = '';
  $('trainer-error').textContent = '';
  refresh();
}
$('language').addEventListener('change', event => {
  if (!Object.hasOwn(UI,event.target.value)) return;
  language = event.target.value;
  try { localStorage.setItem('rwg-advent-language',language); } catch {}
  applyLanguage();
});
const nowParts = (date = new Date()) => Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Berlin',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date).filter(p => p.type !== 'literal').map(p => [p.type,Number(p.value)]));
const calendarYear = Number(config.jahr) || nowParts().year;
function availableDays(date = new Date()) { const p = nowParts(date); return p.year < calendarYear ? 0 : p.year > calendarYear ? 24 : p.month < 12 ? 0 : Math.min(24,p.day); }
let override = false;
let busy = false;
let activeDoor = null;
// Prozentpositionen: alle Türchen bleiben auf dem Motiv; Die Tage 15, 18 und 23 liegen auf dem unteren RWG-Logo.
const positions = [[37,8],[53,12],[22,17],[70,18],[10,28],[37,27],[55,28],[80,30],[22,37],[67,38],[8,46],[40,44],[81,47],[24,51],[56,49],[10,59],[40,58],[69,59],[24,64],[55,66],[57,80.5],[33,80.5],[35,72],[45,81.5]];
const order = [17,3,21,8,12,24,5,19,1,14,22,7,10,4,16,9,20,2,13,6,23,15,11,18];
for (let day = 1; day <= 24; day++) {
  const pos = positions[order.indexOf(day)];
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'door'; button.dataset.day = day;
  button.style.setProperty('--x', `${pos[0]}%`); button.style.setProperty('--y', `${pos[1]}%`);
  button.innerHTML = `<span class="door-face"><span>${day}</span></span>`;
  button.addEventListener('click', () => openDay(day, button)); $('doors').append(button);
}
function refresh() {
  const allowed = override ? 24 : availableDays();
  $('season').textContent = t('season',{year:calendarYear});
  $('status').textContent = override ? t('all') : allowed === 0 ? t('before') : t('available',{n:allowed});
  $('unlock').textContent = override ? t('lock') : t('unlock');
  $('unlock').setAttribute('aria-pressed', String(override));
  document.querySelectorAll('.door').forEach(b => { const day = Number(b.dataset.day); const locked = day > allowed; b.setAttribute('aria-disabled',String(locked)); b.setAttribute('aria-label',`${dateLabel(day)}, ${t(locked ? 'locked' : 'open')}`); b.title = locked ? t('from',{date:dateLabel(day,true)}) : `${dateLabel(day)} · ${t('open')}`; });
}
async function openDay(day, button) {
  if (busy || $('day-dialog').open) return;
  if (!override && day > availableDays()) { $('notice').textContent = t('wait',{n:day,date:dateLabel(day,true)}); return; }
  busy = true; activeDoor = button; $('notice').textContent = '';
  const data = window.getTagesinhalt
    ? window.getTagesinhalt(day, config.sprache || 'de')
    : (window.TAGESINHALTE || []).find(item => item.tag === day);
  $('day-label').textContent = `${dateLabel(day)} · ${t('day',{n:day})}`;
  $('day-category').textContent = data?.frei ? '' : data?.kategorie || t('category');
  $('day-title').textContent = data?.frei ? dateLabel(day) : data?.titel || t('contentTitle',{n:day});
  $('day-meta').textContent = [data?.dauer,data?.material].filter(Boolean).join(' · ');
  $('day-meta').hidden = !$('day-meta').textContent;
  // HTML stammt ausschließlich aus der lokal gepflegten inhalte.js.
  $('day-body').innerHTML = data?.frei ? '' : data?.inhalt || `<p>${t('missingContent')}</p>`;
  $('day-body').lang = data?.sprache || 'de';
  button.classList.add('opening');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) await new Promise(resolve => setTimeout(resolve,360));
  $('day-dialog').showModal(); $('day-dialog').scrollTop = 0; document.body.classList.add('modal-open');
  button.classList.remove('opening'); busy = false; refresh();
}
const TRAINER_PASSWORD = 'RWGTrainer';
$('unlock').addEventListener('click', () => {
  if (override) { override = false; $('notice').textContent = ''; refresh(); return; }
  $('trainer-form').reset();
  $('trainer-error').textContent = '';
  $('trainer-password').removeAttribute('aria-invalid');
  $('trainer-dialog').showModal();
  document.body.classList.add('modal-open');
});
$('trainer-form').addEventListener('submit', event => {
  event.preventDefault();
  if ($('trainer-password').value !== TRAINER_PASSWORD) {
    $('trainer-error').textContent = t($('trainer-password').value ? 'wrongPassword' : 'emptyPassword');
    $('trainer-password').setAttribute('aria-invalid', 'true');
    $('trainer-password').focus();
    $('trainer-password').select();
    return;
  }
  override = true;
  $('notice').textContent = '';
  refresh();
  $('trainer-dialog').close();
});
$('trainer-cancel').addEventListener('click', () => $('trainer-dialog').close());
$('trainer-dialog').addEventListener('close', () => {
  $('trainer-form').reset();
  document.body.classList.remove('modal-open');
  $('unlock').focus();
});
for (const id of ['close','done']) $(id).addEventListener('click', () => $('day-dialog').close());
$('day-dialog').addEventListener('click', event => {if(event.target === $('day-dialog')) {const r = $('day-dialog').getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) $('day-dialog').close();}});
$('day-dialog').addEventListener('close', () => {document.body.classList.remove('modal-open'); activeDoor?.focus();});
function imageReady() { $('calendar').classList.remove('no-image'); $('missing').hidden = true; $('doors').hidden = false; }
function imageMissing() { $('calendar').classList.add('no-image'); $('missing').hidden = false; $('doors').hidden = true; }
$('picture').addEventListener('load',imageReady); $('picture').addEventListener('error',imageMissing);
if ($('picture').complete) $('picture').naturalWidth ? imageReady() : imageMissing();
if(config.bild) $('picture').src = config.bild;
let imageUrl;
$('image-input').addEventListener('change', event => { const file = event.target.files[0]; if(!file) return; if(imageUrl) URL.revokeObjectURL(imageUrl); imageUrl = URL.createObjectURL(file); $('picture').src = imageUrl; });
document.addEventListener('visibilitychange',refresh); setInterval(refresh,30000); applyLanguage();
