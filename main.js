// Language switch.

const TITLES = {
  ja: 'Gombo Khongor — ポートフォリオ',
  en: 'Gombo Khongor — Portfolio',
};

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.title = TITLES[lang];
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
}

document.querySelectorAll('[data-set-lang]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.setLang));
});
document.title = TITLES[document.documentElement.dataset.lang] || TITLES.en;
