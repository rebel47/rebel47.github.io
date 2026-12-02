/**
 * Contact form: submits to Formspree in the background and shows the result
 * inline, instead of navigating to Formspree's page. Without JS the form
 * still posts normally.
 *
 * Markup: <form data-contact-form action="https://formspree.io/f/..."> with a
 * <p class="form-status"> inside for the result message.
 */
const MESSAGES = {
  sending: 'Sending…',
  success: "Thanks! Your message was sent. I'll get back to you soon.",
  error: 'Sorry, the message could not be sent. Please email me directly instead.',
};

function setStatus(el, text, kind) {
  el.textContent = text;
  el.dataset.kind = kind;
  el.hidden = false;
}

async function handleSubmit(event) {
  const form = event.currentTarget;
  event.preventDefault();

  const status = form.querySelector('.form-status');
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  setStatus(status, MESSAGES.sending, 'pending');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      form.reset();
      setStatus(status, MESSAGES.success, 'success');
    } else {
      const data = await response.json().catch(() => ({}));
      const detail = data.errors?.map((e) => e.message).join(' ');
      setStatus(status, detail ? `${detail} ${MESSAGES.error}` : MESSAGES.error, 'error');
    }
  } catch (_) {
    setStatus(status, MESSAGES.error, 'error');
  } finally {
    button.disabled = false;
  }
}

export function initContactForm() {
  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', handleSubmit);
  });
}
