/**
 * Highlights the nav link for the section currently in view.
 * Sections are discovered from the nav links' #hash targets.
 */
export function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;

  const links = Array.from(document.querySelectorAll('.nav-item[href^="#"]'));
  const sections = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const hash = `#${entry.target.id}`;
      links.forEach((link) => {
        if (link.hash === hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}
