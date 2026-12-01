document.querySelectorAll('.paper-citation').forEach((panel) => {
  const citation = panel.querySelector('code');
  const actions = document.createElement('div');
  actions.className = 'citation-actions';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = 'Copy';
  copy.setAttribute('aria-label', 'Copy citation');
  actions.append(status, copy);
  panel.prepend(actions);

  let resetTimer;
  copy.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(citation.textContent);
      status.textContent = 'Copied!';
      resetTimer = setTimeout(() => { status.textContent = ''; }, 2500);
    } catch {
      if (panel.hidden) return;
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Citation selected. Use your device’s Copy command.';
    }
  });
});

// Show one citation at a time, with keyboard-accessible controls.
document.querySelector('.recent-publications').addEventListener('click', (event) => {
  const button = event.target.closest('button[aria-controls]');
  if (!button) return;

  const panel = document.getElementById(button.getAttribute('aria-controls'));
  if (!panel) return;
  const shouldOpen = panel.hidden;

  document.querySelectorAll('.paper-links button[aria-controls]').forEach((control) => {
    control.setAttribute('aria-expanded', 'false');
    document.getElementById(control.getAttribute('aria-controls')).hidden = true;
  });

  panel.hidden = !shouldOpen;
  button.setAttribute('aria-expanded', String(shouldOpen));
});
