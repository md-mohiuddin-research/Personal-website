(function loadGoogleAnalytics() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-E433MWD071');
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-E433MWD071';
  document.head.appendChild(script);
})();

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Filter tabs for Publications, Research, and Academic Life gallery
  document.querySelectorAll('[data-filter-group]').forEach(bar => {
    const targetSelector = bar.dataset.filterTarget;
    const buttons = bar.querySelectorAll('[data-filter]');
    const items = targetSelector ? document.querySelectorAll(targetSelector) : [];
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        buttons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        items.forEach(item => {
          const cats = (item.dataset.category || '').split(',').map(s => s.trim());
          const match = filter === 'all' || cats.includes(filter);
          item.classList.toggle('is-filtered-out', !match);
        });
      });
    });
  });

  // Enhanced Lightbox with Prev / Next figure navigation
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const image = lightbox.querySelector('img');
    const caption = lightbox.querySelector('figcaption');
    const fig = lightbox.querySelector('figure');

    let counter = lightbox.querySelector('.lightbox-counter');
    if (!counter && fig) {
      counter = document.createElement('div');
      counter.className = 'lightbox-counter';
      fig.appendChild(counter);
    }

    let prevBtn = lightbox.querySelector('.lightbox-prev');
    let nextBtn = lightbox.querySelector('.lightbox-next');
    if (!prevBtn) {
      prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'lightbox-nav lightbox-prev';
      prevBtn.setAttribute('aria-label', 'Previous figure');
      prevBtn.textContent = '‹';
      lightbox.appendChild(prevBtn);
    }
    if (!nextBtn) {
      nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'lightbox-nav lightbox-next';
      nextBtn.setAttribute('aria-label', 'Next figure');
      nextBtn.textContent = '›';
      lightbox.appendChild(nextBtn);
    }

    let activeList = [];
    let activeIndex = 0;

    const getVisibleTriggers = () =>
      Array.from(document.querySelectorAll('[data-lightbox]')).filter(
        el => !el.closest('.is-filtered-out')
      );

    const showIndex = idx => {
      if (!activeList.length) return;
      activeIndex = (idx + activeList.length) % activeList.length;
      const trigger = activeList[activeIndex];
      image.src = trigger.dataset.lightbox;
      image.alt = trigger.querySelector('img')?.alt || 'Enlarged research figure';
      caption.textContent = trigger.dataset.caption || '';
      if (counter) {
        counter.textContent = activeList.length > 1 ? `${activeIndex + 1} / ${activeList.length}` : '';
      }
      prevBtn.hidden = activeList.length <= 1;
      nextBtn.hidden = activeList.length <= 1;
    };

    const close = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox]').forEach(button => {
      button.addEventListener('click', () => {
        activeList = getVisibleTriggers();
        const idx = activeList.indexOf(button);
        showIndex(idx >= 0 ? idx : 0);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    prevBtn.addEventListener('click', e => { e.stopPropagation(); showIndex(activeIndex - 1); });
    nextBtn.addEventListener('click', e => { e.stopPropagation(); showIndex(activeIndex + 1); });
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', event => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') showIndex(activeIndex - 1);
      if (event.key === 'ArrowRight') showIndex(activeIndex + 1);
    });
  }
});
