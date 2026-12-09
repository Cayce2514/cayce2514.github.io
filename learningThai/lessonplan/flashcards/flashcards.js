(() => {
  const touchDevice = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const isAppleTouchDevice = /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isWebKitTouchDevice = 'WebkitAppearance' in document.documentElement.style && touchDevice;
  if (isAppleTouchDevice || isWebKitTouchDevice) {
    document.documentElement.classList.add('flashcard-fade-flip');
  }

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

  function setupHelp() {
    const mastheadTools = document.querySelector('.masthead-tools');
    if (!mastheadTools || document.querySelector('#help-modal')) return;

    const helpButton = document.createElement('button');
    helpButton.className = 'help-button';
    helpButton.type = 'button';
    helpButton.textContent = '?';
    helpButton.dataset.tooltip = 'Report an issue or make a request';
    helpButton.setAttribute('aria-label', 'Report an issue or make a request');
    helpButton.setAttribute('aria-haspopup', 'dialog');
    mastheadTools.append(helpButton);

    const modal = document.createElement('div');
    modal.className = 'help-modal-backdrop';
    modal.id = 'help-modal';
    modal.hidden = true;
    modal.innerHTML = `
      <section class="help-modal" role="dialog" aria-modal="true" aria-labelledby="help-modal-title" aria-describedby="help-modal-intro">
        <div class="help-modal-heading">
          <div>
            <p class="eyebrow">Learn Thai help</p>
            <h2 id="help-modal-title">Report an issue or make a request</h2>
          </div>
          <button class="help-modal-close" type="button" aria-label="Close help form">×</button>
        </div>
        <p class="help-modal-intro" id="help-modal-intro">Tell us what needs attention or what would make this lesson more useful. Your email app will open with the report ready to send.</p>
        <form class="help-form">
          <label for="help-issue">Issue</label>
          <input id="help-issue" name="issue" type="text" required autocomplete="off" placeholder="Short description">
          <label for="help-details">Details</label>
          <textarea id="help-details" name="details" required placeholder="What happened, or what would you like to request?"></textarea>
          <div class="help-form-actions">
            <p class="help-submit-note">After clicking the Submit button, your default email application will draft a message for you to send to us. Please verify and send!</p>
            <button class="button secondary" type="button" data-help-close>Cancel</button>
            <button class="button" type="submit">Submit</button>
          </div>
        </form>
      </section>
    `;
    document.body.append(modal);

    const form = modal.querySelector('.help-form');
    const issueField = modal.querySelector('#help-issue');
    const detailsField = modal.querySelector('#help-details');
    const closeButton = modal.querySelector('.help-modal-close');
    let returnFocus = null;

    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('help-modal-open');
      form.reset();
      if (returnFocus) returnFocus.focus();
    };

    const openModal = () => {
      returnFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add('help-modal-open');
      issueField.focus();
    };

    helpButton.addEventListener('click', openModal);
    closeButton.addEventListener('click', closeModal);
    modal.querySelector('[data-help-close]').addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) closeModal();
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const issue = issueField.value.trim();
      const details = detailsField.value.trim();
      const subject = `Learn Thai Issue: ${issue}`;
      const body = `${details}\n\nPage: ${document.title}\nURL: ${window.location.href}`;
      const mailto = `mailto:cayce2514@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      closeModal();
      window.location.href = mailto;
    });
  }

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
  setupHelp();
  render();
})();
