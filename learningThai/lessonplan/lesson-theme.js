(() => {
  const body = document.body;
  const buttons = [...document.querySelectorAll('[data-theme-choice]')];
  const savedTheme = window.localStorage.getItem('learnThaiTheme');
  const initialTheme = savedTheme || body.dataset.theme || 'north';
  const setTheme = (theme) => {
    body.dataset.theme = theme;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    window.localStorage.setItem('learnThaiTheme', theme);
  };
  buttons.forEach((button) => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));
  setTheme(initialTheme);

  const date = document.querySelector('#thai-date');
  if (date) {
    const now = new Date();
    date.dateTime = now.toISOString().slice(0, 10);
    try {
      date.textContent = new Intl.DateTimeFormat('th-TH-u-ca-buddhist', { dateStyle: 'long' }).format(now);
    } catch (error) {
      date.textContent = `พ.ศ. ${now.getFullYear() + 543}`;
    }
  }
})();
