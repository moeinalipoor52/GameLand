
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

langToggle.addEventListener('click', () => {
  setLanguage(currentLang === 'fa' ? 'en' : 'fa');
});

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

// جستجو و فیلتر بازی‌ها
const filterButtons = document.querySelectorAll('.filter');
const gameCards = document.querySelectorAll('.game-card');
const searchInput = document.getElementById('searchInput');
let activeFilter = 'all';

function updateGames() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;

  gameCards.forEach(card => {
    const matchesFilter =
      activeFilter === 'all' ||
      card.dataset.category === activeFilter;

    const matchesSearch =
      !term ||
      card.dataset.search.toLowerCase().includes(term) ||
      card.innerText.toLowerCase().includes(term);

    card.hidden = !(matchesFilter && matchesSearch);

    if (!card.hidden) visible++;
  });

  document.getElementById('emptyState').hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    activeFilter = button.dataset.filter;
    updateGames();
  });
});

searchInput.addEventListener('input', updateGames);

// پنجره جزئیات بازی
const dialog = document.getElementById('gameDialog');

document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const game = button.dataset.game;

    document.getElementById('dialogTitle').textContent = game;
    document.getElementById('dialogText').textContent =
      currentLang === 'fa'
        ? `این کارت معرفی ${game} است. بعداً می‌توانی توضیحات، ژانر، پلتفرم‌ها و لینک‌های رسمی بازی را به این بخش اضافه کنی.`
        : `This is the ${game} game profile. You can add its description, genre, platforms and official links here later.`;

    dialog.showModal();
  });
});

document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
document.getElementById('dialogOk').addEventListener('click', () => dialog.close());

// دریافت اخبار از پنل مدیریت GameLand
const NEWS_API_URL =
  'https://script.google.com/macros/s/AKfycbwEXnzwWfRoSeQwMJmGXrRA5ejTnP_THagYH0VAFZ1BonTlcMPMmHq8kcHeIqcfD-M/exec';

const newsList = document.getElementById('newsList');

function showNewsMessage(message) {
  newsList.textContent = message;
}

function renderGameLandNews(news) {
  newsList.replaceChildren();

  if (!Array.isArray(news) || news.length === 0) {
    showNewsMessage('هنوز خبری منتشر نشده است.');
    return;
  }

  news.forEach(item => {
    const card = document.createElement('article');
    card.className = 'news-card';

    if (item.image && /^https?:\/\//i.test(item.image)) {
      const image = document.createElement('img');
      image.src = item.image;
      image.alt = item.title || 'تصویر خبر';
      image.loading = 'lazy';
      image.onerror = () => image.remove();
      card.appendChild(image);
    }

    const body = document.createElement('div');
    body.className = 'news-card-body';

    const date = document.createElement('small');
    date.className = 'news-date';
    date.textContent = item.date || '';

    const title = document.createElement('h3');
    title.textContent = item.title || 'بدون عنوان';

    const content = document.createElement('p');
    content.textContent = item.content || '';

    body.append(date, title, content);
    card.appendChild(body);
    newsList.appendChild(card);
  });
}

// دریافت اطلاعات با JSONP
window.gameLandNewsCallback = function(data) {
  renderGameLandNews(data);
};

function loadGameLandNews() {
  showNewsMessage('در حال دریافت آخرین اخبار...');

  const script = document.createElement('script');
  script.src =
    NEWS_API_URL +
    '?action=news&callback=gameLandNewsCallback';

  script.onerror = () => {
    showNewsMessage('دریافت اخبار با خطا مواجه شد. بعداً دوباره تلاش کن.');
  };

  document.body.appendChild(script);
}

loadGameLandNews();
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm && newsletterMessage) {
  newsletterForm.addEventListener("submit", function () {
    newsletterMessage.textContent =
      "درخواست ثبت شد. برای تأیید عضویت، صندوق ورودی و پوشه اسپم ایمیل خود را بررسی کنید.";
  });
}
