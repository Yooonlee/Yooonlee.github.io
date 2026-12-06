(function () {
  'use strict';

  const profile = document.querySelector('.reference-wrapper');
  if (!profile) return;

  const filters = profile.querySelectorAll('.pub-filters button[data-filter]');
  const papers = profile.querySelectorAll('.publication-entry[data-role]');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    papers.forEach(paper => {
      paper.hidden = filter !== 'all' && filter !== paper.dataset.role && filter !== paper.dataset.status;
    });
    filters.forEach(option => {
      option.classList.toggle('is-active', option === button);
      option.setAttribute('aria-pressed', String(option === button));
    });
  }));

  const dialog = document.getElementById('figure-lightbox');
  if (dialog) {
    const preview = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    profile.querySelectorAll('button.publication-media').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const figure = trigger.querySelector('img');
        const source = figure.currentSrc || figure.src;
        if (typeof dialog.showModal !== 'function') {
          window.location.assign(source);
          return;
        }
        preview.src = source;
        preview.alt = figure.alt;
        caption.textContent = trigger.dataset.zoomCaption;
        dialog.showModal();
      });
    });
    document.getElementById('lightbox-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  const nav = profile.querySelector('.profile-nav');
  const links = Array.from(nav.querySelectorAll('a'));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let activeLink;
  let scheduled = false;

  function updateSection() {
    scheduled = false;
    const navHeight = getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0;
    const marker = Math.max(navHeight + 8, window.innerHeight * 0.22);
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= marker) index = i;
    });
    // Adjacent final anchors can share the same scroll position on tall screens.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      const target = links.findIndex(link => link.hash === window.location.hash);
      const targetTop = target < 0 ? -1 : sections[target].getBoundingClientRect().top;
      index = targetTop >= 0 && targetTop < window.innerHeight ? target : sections.length - 1;
    }
    const next = links[index];
    if (next === activeLink) return;
    links.forEach(link => {
      link.classList.toggle('is-active', link === next);
      if (link === next) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    activeLink = next;
    if (nav.scrollWidth > nav.clientWidth) {
      const rect = next.getBoundingClientRect();
      const bounds = nav.getBoundingClientRect();
      if (rect.left < bounds.left) nav.scrollLeft += rect.left - bounds.left - 8;
      if (rect.right > bounds.right) nav.scrollLeft += rect.right - bounds.right + 8;
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateSection);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(scheduleUpdate, {rootMargin: '0px 0px -78% 0px'});
    sections.forEach(section => observer.observe(section));
  }
  window.addEventListener('scroll', scheduleUpdate, {passive: true});
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  updateSection();

  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  function updateToggle() {
    const dark = isDark();
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.querySelector('.theme-toggle-icon').textContent = dark ? '☾' : '☀';
    toggle.querySelector('.theme-toggle-label').textContent = dark ? 'Dark' : 'Light';
  }
  toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try {
      localStorage.setItem('homepage-theme', root.dataset.theme);
    } catch (error) { /* The selection still applies for this visit. */ }
    updateToggle();
  });
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', updateToggle);
  else systemTheme.addListener(updateToggle);
  updateToggle();
})();
