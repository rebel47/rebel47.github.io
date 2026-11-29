/**
 * Project archive: expand/collapse, category filter pills, and keyword search.
 * Counts come from the rendered rows, so nothing here needs editing when
 * projects are added to src/_data/projects/archive.yml.
 */
function initToggle() {
  const btn = document.getElementById('archive-toggle-btn');
  const content = document.getElementById('archive-content');
  if (!btn || !content) return;

  const label = btn.querySelector('span');
  const collapsedLabel = label?.textContent;

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(expanded));
    content.hidden = !expanded;
    if (label) label.textContent = expanded ? 'Hide Archive' : collapsedLabel;
  });
}

function initFilters() {
  const table = document.getElementById('archive-table');
  if (!table) return;

  const rows = Array.from(table.querySelectorAll('.archive-row'));
  const pills = Array.from(document.querySelectorAll('.filter-pill'));
  const search = document.getElementById('archive-search');
  const countLabel = document.getElementById('archive-count-label');
  const emptyLabel = document.getElementById('archive-empty-label');
  let activeCategory = 'all';

  function apply() {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;

    rows.forEach((row) => {
      const matchesCategory = activeCategory === 'all' || row.dataset.category === activeCategory;
      const matchesSearch = !query || row.textContent.toLowerCase().includes(query);
      row.hidden = !(matchesCategory && matchesSearch);
      if (!row.hidden) visible++;
    });

    if (countLabel) countLabel.textContent = `Showing ${visible} of ${rows.length} projects`;
    if (emptyLabel) emptyLabel.hidden = visible > 0;
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.toggle('active', p === pill));
      activeCategory = pill.dataset.filter || 'all';
      apply();
    });
  });

  search?.addEventListener('input', apply);
}

export function initArchive() {
  initToggle();
  initFilters();
}
