const i18n = {
  de: {
    heroEyebrow: 'Design & Entwicklung',
    heroCopy: 'Technisches Design, Entwicklung und Consulting.',
    contactLink: 'Kontakt aufnehmen →',
    consultingTitle: 'Consulting seit 2000',
    consultingText: 'Der ausführliche Inhalt für diesen Abschnitt wird noch erstellt.',
    clientsTitle: 'Klienten', clientsIntro: 'Auswahl bisheriger Auftraggeber.',
    contactTitle: 'Kontakt / Impressum', responsible: 'Inhaltlich verantwortlich', designDev: 'Design & Entwicklung',
    nameLabel: 'Name', phoneLabel: 'Telefon', emailLabel: 'E-Mail', messageLabel: 'Nachricht', submit: 'Absenden',
    formNote: 'Erforderlich: Name, Nachricht und mindestens Telefon oder E-Mail.', toTop: 'Nach oben ↑',
    invalidPhone: 'Bitte nur +, Ziffern 1–9 und Leerzeichen verwenden.', invalidEmail: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    sent: 'Nachricht wurde gesendet.', sendError: 'Sendefehler. Bitte versuchen Sie es später erneut.'
  },
  en: {
    heroEyebrow: 'Design & Development',
    heroCopy: 'Technical design, development and consulting.',
    contactLink: 'Get in touch →',
    consultingTitle: 'Consulting since 2000',
    consultingText: 'Detailed content for this section is still being prepared.',
    clientsTitle: 'Clients', clientsIntro: 'A selection of previous clients.',
    contactTitle: 'Contact / Legal notice', responsible: 'Responsible for content', designDev: 'Design & Development',
    nameLabel: 'Name', phoneLabel: 'Phone', emailLabel: 'Email', messageLabel: 'Message', submit: 'Send',
    formNote: 'Required: name, message and at least a phone number or email address.', toTop: 'Back to top ↑',
    invalidPhone: 'Please use only +, digits 1–9 and spaces.', invalidEmail: 'Please enter a valid email address.',
    sent: 'Message sent successfully.', sendError: 'Sending failed. Please try again later.'
  }
};

let currentLang = localStorage.getItem('lang') || 'de';
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const dialog = document.getElementById('messageDialog');
const dialogText = document.getElementById('dialogText');

function applyLanguage(lang) {
  currentLang = lang;
  root.lang = lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  validateForm(false);
}

document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));

const savedTheme = localStorage.getItem('theme') || 'auto';
root.dataset.theme = savedTheme;
themeToggle.addEventListener('click', () => {
  const current = root.dataset.theme;
  const next = current === 'auto' ? 'light' : current === 'light' ? 'dark' : 'auto';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
  themeToggle.title = `Theme: ${next}`;
});

function validateForm(showErrors = true) {
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const phoneValid = !phone || /^[+1-9 ]+$/.test(phone);
  const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const contactPresent = Boolean(phone || email);
  submitBtn.disabled = !(name && message && contactPresent && phoneValid && emailValid);
  if (showErrors) {
    document.getElementById('phoneError').textContent = phoneValid ? '' : i18n[currentLang].invalidPhone;
    document.getElementById('emailError').textContent = emailValid ? '' : i18n[currentLang].invalidEmail;
  }
  return !submitBtn.disabled;
}

form.addEventListener('input', () => validateForm(true));
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!validateForm(true)) return;
  submitBtn.disabled = true;
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'X-Requested-With': 'fetch' } });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error('send failed');
    dialogText.textContent = i18n[currentLang].sent;
    form.reset();
    validateForm(false);
  } catch (error) {
    dialogText.textContent = i18n[currentLang].sendError;
  } finally {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else alert(dialogText.textContent);
    validateForm(false);
  }
});

document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
document.getElementById('year').textContent = new Date().getFullYear();
applyLanguage(currentLang);
