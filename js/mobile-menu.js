(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const toggle = header.querySelector('.nav-toggle');
  const panel = header.querySelector('.mobile-menu');
  if (!toggle || !panel) return;
  const mobile = window.matchMedia('(max-width: 600px)');

  // Reuse each page's existing destinations, including the main page anchors.
  header.querySelectorAll('.nav-pill > a:not(.brand)').forEach(link => {
    const item = link.cloneNode(true);
    item.className = 'mobile-menu-link';
    panel.appendChild(item);
  });

  const setOpen = open => {
    const expanded = open && mobile.matches;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', expanded ? '메뉴 닫기' : '메뉴 열기');
    panel.hidden = !expanded;
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) setOpen(false);
  });
  mobile.addEventListener('change', () => setOpen(false));
})();
