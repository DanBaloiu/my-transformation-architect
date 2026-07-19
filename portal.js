const storageKey = 'alexandraPortalDemo';
const demoState = JSON.parse(localStorage.getItem(storageKey) || '{}');

function saveDemo(patch) {
  Object.assign(demoState, patch);
  localStorage.setItem(storageKey, JSON.stringify(demoState));
}

const authTabs = document.querySelectorAll('[data-auth-tab]');
function showAuthPanel(name) {
  authTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.authTab === name));
  document.querySelectorAll('[data-auth-panel]').forEach(panel => panel.classList.toggle('active', panel.dataset.authPanel === name));
}
authTabs.forEach(tab => tab.addEventListener('click', () => showAuthPanel(tab.dataset.authTab)));
if (location.hash === '#signup') showAuthPanel('signup');

document.querySelector('#signup-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const password = data.get('password');
  const message = event.currentTarget.querySelector('.form-message');
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    message.textContent = 'Please include at least one letter and one number.';
    return;
  }
  saveDemo({ firstName: data.get('firstName'), lastName: data.get('lastName'), email: data.get('email') });
  message.textContent = 'Prototype account created. Opening your client-space preview…';
  setTimeout(() => location.href = 'portal.html', 650);
});

document.querySelector('#login-form')?.addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Opening the client-space preview…';
  setTimeout(() => location.href = 'portal.html', 500);
});

document.querySelector('[data-forgot]')?.addEventListener('click', () => {
  document.querySelector('#login-form .form-message').textContent = 'Password-reset email is a planned backend integration.';
});

const panels = document.querySelectorAll('.portal-panel');
const navButtons = document.querySelectorAll('[data-panel]');
function openPanel(id) {
  panels.forEach(panel => panel.classList.toggle('active', panel.id === id));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.panel === id));
  document.querySelector('.sidebar')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
navButtons.forEach(button => button.addEventListener('click', () => openPanel(button.dataset.panel)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => openPanel(button.dataset.go)));
document.querySelector('.side-toggle')?.addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));

if (demoState.firstName) {
  const fullName = `${demoState.firstName} ${demoState.lastName || ''}`.trim();
  const initials = `${demoState.firstName[0]}${demoState.lastName?.[0] || ''}`.toUpperCase();
  document.querySelectorAll('.client-first-name').forEach(el => el.textContent = demoState.firstName);
  document.querySelectorAll('.client-name').forEach(el => el.textContent = fullName);
  document.querySelectorAll('.client-initials').forEach(el => el.textContent = initials);
}

const picker = document.querySelector('.slot-picker');
let selectedBooking = {};
document.querySelectorAll('.choose-type').forEach(button => button.addEventListener('click', () => {
  selectedBooking = { type: button.dataset.type, price: button.dataset.price, duration: button.dataset.duration };
  picker.hidden = false;
  picker.querySelector('.selected-type').textContent = selectedBooking.type;
  picker.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
document.querySelector('.close-picker')?.addEventListener('click', () => picker.hidden = true);
document.querySelectorAll('.week-strip .day').forEach(day => day.addEventListener('click', () => {
  document.querySelectorAll('.week-strip .day').forEach(el => el.classList.remove('active'));
  day.classList.add('active');
}));
document.querySelectorAll('.slots button').forEach(slot => slot.addEventListener('click', () => {
  document.querySelectorAll('.slots button').forEach(el => el.classList.remove('selected'));
  slot.classList.add('selected');
  const day = document.querySelector('.week-strip .day.active');
  const date = `${day.querySelector('span').textContent} ${day.querySelector('strong').textContent} JUL at ${slot.textContent}`;
  picker.querySelector('.summary-value').textContent = date;
  picker.querySelector('.summary-meta').textContent = `${selectedBooking.duration} · ${selectedBooking.price} · Europe/London`;
  picker.querySelector('.booking-summary').hidden = false;
}));
document.querySelector('.confirm-booking')?.addEventListener('click', () => {
  const message = picker.querySelector('.booking-message');
  if (selectedBooking.price === 'Free') message.textContent = 'Discovery-call slot reserved in this prototype. Production will create the Google Calendar event and email confirmation.';
  else message.textContent = 'Production will hold this slot and email a secure Stripe invoice. It will confirm only after payment.';
});

const dialog = document.querySelector('.contract-dialog');
document.querySelector('.open-contract')?.addEventListener('click', () => dialog.showModal());
document.querySelector('.sign-contract')?.addEventListener('click', () => {
  const name = document.querySelector('#signature-name').value.trim();
  const consent = document.querySelector('#contract-consent').checked;
  const message = document.querySelector('.contract-message');
  if (!consent || name.length < 3) { message.textContent = 'Please tick the agreement and type your full name.'; return; }
  message.textContent = 'Prototype signature recorded locally. Production signing requires an audit trail and immutable document copy.';
});

document.querySelector('.demo-payment')?.addEventListener('click', event => {
  event.target.textContent = 'Stripe test link not connected';
});
