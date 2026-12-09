(() => {
  const data = window.LESSON_QUIZ || {};
  const answers = Array.isArray(data.answers) ? data.answers : [];
  const questions = Array.isArray(data.questions) ? data.questions : [];
  const form = document.querySelector('#quiz-form');
  const quizList = document.querySelector('#quiz-list');
  const answerBank = document.querySelector('#quiz-answer-bank');
  const progress = document.querySelector('#quiz-progress');
  const results = document.querySelector('#quiz-results');
  const score = document.querySelector('#quiz-score');
  const scoreNote = document.querySelector('#quiz-score-note');
  const resultGrid = document.querySelector('#quiz-result-grid');

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);

  const answerByLetter = Object.fromEntries(answers.map((answer) => [answer.letter, answer]));
  const optionLabel = (answer) => `${answer.letter} — ${answer.english}`;

  function renderAnswerBank() {
    answerBank.innerHTML = answers.map((answer) => `
      <div class="quiz-answer" data-letter="${escapeHtml(answer.letter)}">
        <span class="quiz-answer-letter" aria-hidden="true">${escapeHtml(answer.letter)}</span>
        <span>${escapeHtml(answer.english)}</span>
      </div>
    `).join('');
  }

  function renderQuiz() {
    const options = answers.map((answer) => `<option value="${escapeHtml(answer.letter)}">${escapeHtml(optionLabel(answer))}</option>`).join('');
    quizList.innerHTML = questions.map((question) => `
      <li class="quiz-question" id="quiz-question-${escapeHtml(question.id)}">
        <div class="quiz-word-row">
          <span class="quiz-number" aria-hidden="true">${escapeHtml(question.number)}</span>
          <div>
            <span class="quiz-thai" lang="th">${escapeHtml(question.thai)}</span>
            <span class="quiz-roman">${escapeHtml(question.roman)}</span>
          </div>
        </div>
        <div>
          <label for="quiz-answer-${escapeHtml(question.id)}">English meaning</label>
          <select id="quiz-answer-${escapeHtml(question.id)}" name="quiz-answer-${escapeHtml(question.id)}" data-question-id="${escapeHtml(question.id)}">
            <option value="">Choose an answer</option>
            ${options}
          </select>
        </div>
        <p class="quiz-feedback" id="quiz-feedback-${escapeHtml(question.id)}" aria-live="polite"></p>
      </li>
    `).join('');
  }

  function updateProgress() {
    const answered = questions.filter((question) => document.querySelector(`#quiz-answer-${question.id}`).value).length;
    progress.textContent = `${answered} of ${questions.length} answered`;
  }

  function updateAnswerBank() {
    const selected = new Set([...form.querySelectorAll('select')].map((select) => select.value).filter(Boolean));
    answerBank.querySelectorAll('[data-letter]').forEach((answer) => {
      answer.classList.toggle('used', selected.has(answer.dataset.letter));
    });
  }

  function scoreQuiz(event) {
    event.preventDefault();
    let total = 0;
    const resultItems = [];
    questions.forEach((question) => {
      const selected = document.querySelector(`#quiz-answer-${question.id}`).value;
      const isCorrect = selected === question.correct;
      if (isCorrect) total += 1;
      const card = document.querySelector(`#quiz-question-${question.id}`);
      const feedback = document.querySelector(`#quiz-feedback-${question.id}`);
      card.classList.remove('correct', 'incorrect');
      card.classList.add(isCorrect ? 'correct' : 'incorrect');
      feedback.textContent = isCorrect
        ? 'Correct'
        : `Correct answer: ${optionLabel(answerByLetter[question.correct])}`;
      const selectedText = selected && answerByLetter[selected] ? optionLabel(answerByLetter[selected]) : 'No answer';
      resultItems.push(`<div class="quiz-result-item"><strong>${escapeHtml(question.number)}. <span lang="th">${escapeHtml(question.thai)}</span></strong><br>Your answer: ${escapeHtml(selectedText)}<br>Correct answer: ${escapeHtml(optionLabel(answerByLetter[question.correct]))}</div>`);
    });
    score.textContent = `${total} / ${questions.length}`;
    scoreNote.textContent = total === questions.length
      ? 'Excellent work. You matched every lesson item.'
      : 'Review the corrections below, then try the quiz again.';
    resultGrid.innerHTML = resultItems.join('');
    results.classList.remove('hidden');
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetQuiz() {
    form.reset();
    document.querySelectorAll('.quiz-question').forEach((card) => card.classList.remove('correct', 'incorrect'));
    document.querySelectorAll('.quiz-feedback').forEach((item) => { item.textContent = ''; });
    results.classList.add('hidden');
    resultGrid.innerHTML = '';
    updateProgress();
    updateAnswerBank();
    const first = document.querySelector('#quiz-answer-1');
    if (first) first.focus();
  }

  if (!form || !quizList || !answerBank || !questions.length) return;
  renderAnswerBank();
  renderQuiz();
  updateProgress();
  updateAnswerBank();
  form.addEventListener('submit', scoreQuiz);
  form.addEventListener('change', () => {
    updateProgress();
    updateAnswerBank();
  });
  document.querySelector('#reset-quiz').addEventListener('click', resetQuiz);
})();
