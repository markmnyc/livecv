/* ─────────────────────────────────────────────────────────────
   Page UX
   ───────────────────────────────────────────────────────────── */
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelector('.nav__toggle').addEventListener('click', () => {
  document.querySelector('.nav__links').classList.toggle('open');
});

document.querySelectorAll('.nav__links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav__links').classList.remove('open');
  });
});

const copyPromptBtn = document.getElementById('copyPromptBtn');
if (copyPromptBtn) {
  copyPromptBtn.addEventListener('click', async () => {
    const promptEl = document.getElementById('fitPromptText');
    const text = promptEl.textContent;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const range = document.createRange();
      range.selectNode(promptEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand('copy');
      sel.removeAllRanges();
    }

    const original = copyPromptBtn.textContent;
    copyPromptBtn.textContent = 'Copied ✓';
    copyPromptBtn.classList.add('is-copied');
    setTimeout(() => {
      copyPromptBtn.textContent = original;
      copyPromptBtn.classList.remove('is-copied');
    }, 2000);
  });
}

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form     = e.target;
  const feedback = document.getElementById('formFeedback');
  const btn      = form.querySelector('button[type="submit"]');

  btn.disabled    = true;
  btn.textContent = 'Sending...';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      feedback.textContent  = "Thanks — your message is in. I'll be in touch soon.";
      feedback.style.color  = 'var(--color-primary)';
      form.reset();
    } else {
      feedback.textContent = 'Sending failed. Please try again or reach out on LinkedIn.';
      feedback.style.color = '#b42318';
    }
  } catch {
    feedback.textContent = 'Network error. Please try again.';
    feedback.style.color = '#b42318';
  }

  feedback.hidden     = false;
  btn.disabled        = false;
  btn.textContent     = 'Send Message';
  setTimeout(() => { feedback.hidden = true; }, 6000);
});
