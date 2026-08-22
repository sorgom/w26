"use strict";

const i18n = {
  de: {
    heroSubtitle: 'Design & Entwicklung',
    consultingTitle: 'Consulting seit 2000',
    consultingText: '<p>25 Jahre Erfahrung in Applikations- und Testentwicklung, Spezifikation, Requirements Management, Projekt- und Teamarbeit.</p><p>Bahntechnologie, Web-Entwicklung, HS-Trading, SIL4, ETCS, UNISIG, C++, Python, Scripting, GitLab, visuelle Kommunikation.</p><p>KI-unterstützte Entwicklung, Github Copilot, Open AI, Anthropic.</p>',
    githubLink: 'Besuchen Sie mich auf GitHub',
    clientsTitle: 'Klienten', clientsIntro: 'Auswahl',
    contactTitle: 'Kontakt / Impressum', responsible: 'Inhaltlich verantwortlich', formTitle: 'Kontaktformular',
    nameLabel: 'Name', phoneLabel: 'Telefon', emailLabel: 'E-Mail', messageLabel: 'Nachricht', submit: 'Absenden',
    formNote: 'Erforderlich: Name, Nachricht und mindestens Telefon oder E-Mail.', toTop: 'Nach oben',
    invalidPhone: 'Bitte eine Telefonnummer aus Ziffern verwenden; optional mit + am Anfang und einzelnen Leerzeichen zwischen Zifferngruppen.', invalidEmail: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    sent: 'Nachricht wurde gesendet.', sendError: 'Sendefehler. Bitte versuchen Sie es später erneut.'
  },
  en: {
    heroSubtitle: 'Design & Development',
    consultingTitle: 'Consulting since 2000',
    consultingText: '<p>25 years of experience in application and test development, specification, requirements management, project and team work.</p><p>Railway technology, web development, HS trading, SIL4, ETCS, UNISIG, C++, Python, scripting, GitLab, visual communication.</p><p>AI-assisted development, Github Copilot, Open AI, Anthropic.</p>',
    githubLink: 'Visit me on GitHub',
    clientsTitle: 'Clients', clientsIntro: 'Selection',
    contactTitle: 'Contact / Legal notice', responsible: 'Responsible for content', formTitle: 'Contact form',
    nameLabel: 'Name', phoneLabel: 'Phone', emailLabel: 'Email', messageLabel: 'Message', submit: 'Send',
    formNote: 'Required: name, message and at least a phone number or email address.', toTop: 'Back to top',
    invalidPhone: 'Please enter digits, optionally starting with + and using single spaces between digit groups.', invalidEmail: 'Please enter a valid email address.',
    sent: 'Message sent successfully.', sendError: 'Sending failed. Please try again later.'
  }
};

let currentLang = localStorage.getItem('lang') || 'de';
const root = document.documentElement;
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const dialog = document.getElementById('messageDialog');
const dialogText = document.getElementById('dialogText');

function applyLanguage(lang) {
  currentLang = lang;
  root.lang = lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (i18n[lang][key]) el.innerHTML = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    if (i18n[lang][key]) {
      el.setAttribute('aria-label', i18n[lang][key]);
      el.setAttribute('title', i18n[lang][key]);
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  validateForm(false);
}

document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));

function validateForm(showErrors = true) {
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const phoneValid = !phone || /^\+?\d+(?: \d+)*$/.test(phone);
  const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const contactPresent = Boolean(phone || email);
  submitBtn.disabled = !(name && message && contactPresent && phoneValid && emailValid);
  if (showErrors) {
    document.getElementById('phoneError').textContent = phoneValid ? '' : i18n[currentLang].invalidPhone;
    document.getElementById('emailError').textContent = emailValid ? '' : i18n[currentLang].invalidEmail;
  }
  return !submitBtn.disabled;
}

form.addEventListener('input', () => validateForm(false));
['phone', 'email'].forEach(fieldName => {
  const field = form[fieldName];
  const error = document.getElementById(`${fieldName}Error`);
  field.addEventListener('input', () => { error.textContent = ''; });
  field.addEventListener('blur', () => {
    validateForm(false);
    const value = field.value.trim();
    const valid = fieldName === 'phone'
      ? (!value || /^\+?\d+(?: \d+)*$/.test(value))
      : (!value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    error.textContent = valid ? '' : i18n[currentLang][fieldName === 'phone' ? 'invalidPhone' : 'invalidEmail'];
  });
});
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
document.querySelector('.to-top').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('year').textContent = new Date().getFullYear();
applyLanguage(currentLang);
