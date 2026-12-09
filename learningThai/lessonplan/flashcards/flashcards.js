(() => {
  const cards = Array.isArray(window.FLASHCARDS) ? window.FLASHCARDS : [];
  const lessonTitle = window.LESSON_TITLE || 'Thai lesson';
  const card = document.querySelector('#flashcard');
  const cardCounter = document.querySelector('#card-counter');
  const cardTopic = document.querySelector('#card-topic');
  const thaiWord = document.querySelector('#thai-word');
  const roman = document.querySelector('#roman');
  const english = document.querySelector('#english');
  const previous = document.querySelector('#previous-card');
  const next = document.querySelector('#next-card');
  const shuffle = document.querySelector('#shuffle-cards');
  const status = document.querySelector('#flashcard-status');
  let current = 0;

  function render() {
    const item = cards[current];
    if (!item) return;
    card.classList.remove('is-flipped');
    card.setAttribute('aria-label', `Flashcard ${current + 1} of ${cards.length}. Click to reveal the English meaning.`);
    card.setAttribute('aria-pressed', 'false');
    cardCounter.textContent = `${current + 1} / ${cards.length}`;
    cardTopic.textContent = lessonTitle;
    thaiWord.textContent = item.thai;
    roman.textContent = item.roman || 'Transliteration not listed in lesson';
    english.textContent = item.english;
    previous.disabled = current === 0;
    next.disabled = current === cards.length - 1;
    status.textContent = `Card ${current + 1} of ${cards.length}`;
  }

  function flip() {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  }

  card.addEventListener('click', flip);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      flip();
    }
  });
  previous.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  next.addEventListener('click', () => { if (current < cards.length - 1) { current += 1; render(); } });
  shuffle.addEventListener('click', () => {
    for (let i = cards.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    current = 0;
    render();
  });
  document.addEventListener('keydown', (event) => {
    if (event.target.matches('input, textarea, select, button')) return;
    if (event.key === 'ArrowLeft' && current > 0) { current -= 1; render(); }
    if (event.key === 'ArrowRight' && current < cards.length - 1) { current += 1; render(); }
    if (event.key === ' ') { event.preventDefault(); flip(); }
  });
  render();
})();
