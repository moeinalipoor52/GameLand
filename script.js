const langToggle = document.getElementById('langToggle');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
let currentLang = 'fa';

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.body.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fa][data-en]').forEach(el => {
    el.innerHTML = el.dataset[lang];
  });
  document.querySelectorAll('[data-placeholder-fa][data-placeholder-en]').forEach(el => {
    el.placeholder = el.dataset[`placeholder${lang.toUpperCase()}`];
  });
  langToggle.textContent = lang === 'fa' ? 'FA / EN' : 'EN / FA';
}
langToggle.addEventListener('click', () => setLanguage(currentLang === 'fa' ? 'en' : 'fa'));

menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));

const filterButtons = document.querySelectorAll('.filter');
const gameCards = document.querySelectorAll('.game-card');
const searchInput = document.getElementById('searchInput');
let activeFilter = 'all';

function updateGames() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  gameCards.forEach(card => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = !term || card.dataset.search.toLowerCase().includes(term) || card.innerText.toLowerCase().includes(term);
    card.hidden = !(matchesFilter && matchesSearch);
    if (!card.hidden) visible++;
  });
  document.getElementById('emptyState').hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  updateGames();
}));
searchInput.addEventListener('input', updateGames);

const dialog = document.getElementById('gameDialog');
document.querySelectorAll('.details-btn').forEach(button => button.addEventListener('click', () => {
  const game = button.dataset.game;
  document.getElementById('dialogTitle').textContent = game;
  document.getElementById('dialogText').textContent = currentLang === 'fa'
    ? `این کارت معرفی ${game} است. بعداً می‌توانی توضیحات، ژانر، پلتفرم‌ها و لینک‌های رسمی بازی را به این بخش اضافه کنی.`
    : `This is the ${game} game profile. You can add its description, genre, platforms and official links here later.`;
  dialog.showModal();
}));
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
document.getElementById('dialogOk').addEventListener('click', () => dialog.close());

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  const message = currentLang === 'fa'
    ? 'فرم نمایشی است؛ برای ذخیره ایمیل‌ها باید بعداً به سرویس خبرنامه متصل شود.'
    : 'Demo form only. Connect a newsletter service to store email addresses.';
  document.getElementById('formMessage').textContent = message;
  event.target.reset();
});
