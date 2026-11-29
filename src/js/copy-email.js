/**
 * Copy-to-clipboard buttons.
 *
 * Markup:
 *   <button data-copy-email="me@example.com" data-copy-status="status-el-id">
 *     <span class="copy-text">Copy</span>
 *   </button>
 *
 * `data-copy-status` is optional and points at a live region for screen readers.
 */
const FEEDBACK_MS = 2200;
const STATUS_MS = 3500;

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }

  // Fallback for non-secure contexts / older browsers
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (_) {}
  ta.remove();
  return ok;
}

function setup(btn) {
  const email = btn.dataset.copyEmail;
  const label = btn.querySelector('.copy-text');
  const status = btn.dataset.copyStatus ? document.getElementById(btn.dataset.copyStatus) : null;
  const originalLabel = label?.textContent;

  btn.addEventListener('click', async () => {
    await copyText(email);

    if (label) {
      label.textContent = '✓ Copied!';
      setTimeout(() => { label.textContent = originalLabel; }, FEEDBACK_MS);
    }
    if (status) {
      status.textContent = `✓ Copied to clipboard: ${email}`;
      setTimeout(() => { status.textContent = ''; }, STATUS_MS);
    }
  });
}

export function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach(setup);
}
