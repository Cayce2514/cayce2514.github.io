(() => {
  if (document.querySelector('#help-modal')) return;

  const mastheadTools = document.querySelector('.masthead-tools');
  const pageTopbar = document.querySelector('.page-topbar');
  let host = mastheadTools;

  if (!host && pageTopbar) {
    host = pageTopbar.querySelector('.page-topbar-controls, .topbar-tools');
    if (!host) {
      host = document.createElement('div');
      host.className = 'page-topbar-controls';
      [...pageTopbar.children].forEach((child) => {
        if (!child.matches('.site-mark, .brand, .home-link')) host.append(child);
      });
      pageTopbar.append(host);
    }
  }

  const helpButton = document.createElement('button');
  helpButton.className = 'help-button';
  helpButton.type = 'button';
  helpButton.textContent = '?';
  helpButton.dataset.tooltip = 'Report an issue or make a request';
  helpButton.setAttribute('aria-label', 'Report an issue or make a request');
  helpButton.setAttribute('aria-haspopup', 'dialog');
  if (host) host.append(helpButton);
  else {
    helpButton.classList.add('help-button-floating');
    document.body.append(helpButton);
  }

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
})();
