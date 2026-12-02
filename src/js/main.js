/**
 * Entry point. Loaded as a module, so it runs after the DOM is parsed.
 * Each feature lives in its own file and no-ops if its markup is missing.
 */
import { initTheme } from './theme.js';
import { initMobileNav } from './mobile-nav.js';
import { initCopyEmail } from './copy-email.js';
import { initArchive } from './archive.js';
import { initScrollSpy } from './scrollspy.js';
import { initContactForm } from './contact-form.js';

initTheme();
initMobileNav();
initCopyEmail();
initArchive();
initScrollSpy();
initContactForm();

// Keep the footer year current between deploys
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
