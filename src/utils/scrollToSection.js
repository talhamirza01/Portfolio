const NAVBAR_OFFSET = 88;

export function scrollToSection(selectorOrId) {
  const id = selectorOrId.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });

  // Update URL hash without jumping
  if (window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  } else {
    window.location.hash = id;
  }
}
