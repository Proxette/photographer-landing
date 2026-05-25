/* =========================================
   Maria Ivanova · Photographer Landing
   Vanilla JS — no deps
   ========================================= */

(() => {
  'use strict';

  /* ---------- 1. PORTFOLIO DATA ---------- */
  // Сюда подставьте свои фото — оставьте seed для воспроизводимости картинок-заглушек.
  const PORTFOLIO = [
    { seed: 'wed-1',  cat: 'wedding', w: 1200, h: 1500, title: 'Аркадий и Полина · Москва' },
    { seed: 'wed-2',  cat: 'wedding', w: 1200, h: 800,  title: 'Первый танец' },
    { seed: 'wed-3',  cat: 'wedding', w: 1200, h: 1600, title: 'Утро невесты' },
    { seed: 'wed-4',  cat: 'wedding', w: 1200, h: 1500, title: 'Алёна и Иван · Суздаль' },
    { seed: 'wed-5',  cat: 'wedding', w: 1200, h: 900,  title: 'Кольца' },
    { seed: 'wed-6',  cat: 'wedding', w: 1200, h: 1500, title: 'Венчание' },

    { seed: 'fam-1',  cat: 'family',  w: 1200, h: 1500, title: 'Семья Петровых' },
    { seed: 'fam-2',  cat: 'family',  w: 1200, h: 900,  title: 'Лето на даче' },
    { seed: 'fam-3',  cat: 'family',  w: 1200, h: 1500, title: 'Первый зуб' },
    { seed: 'fam-4',  cat: 'family',  w: 1200, h: 1500, title: 'Дома по утрам' },
    { seed: 'fam-5',  cat: 'family',  w: 1200, h: 800,  title: 'У моря' },
    { seed: 'fam-6',  cat: 'family',  w: 1200, h: 1500, title: 'Бабушка и внучка' },

    { seed: 'prod-1', cat: 'product', w: 1200, h: 1200, title: 'Керамика · «Глина»' },
    { seed: 'prod-2', cat: 'product', w: 1200, h: 1500, title: 'Парфюм AURA' },
    { seed: 'prod-3', cat: 'product', w: 1200, h: 1200, title: 'Часы · Hermès' },
    { seed: 'prod-4', cat: 'product', w: 1200, h: 1500, title: 'Украшения Aira' },
    { seed: 'prod-5', cat: 'product', w: 1200, h: 1200, title: 'Кофе · Drift' },

    { seed: 'por-1',  cat: 'portrait', w: 1200, h: 1500, title: 'Алина' },
    { seed: 'por-2',  cat: 'portrait', w: 1200, h: 1500, title: 'Михаил' },
    { seed: 'por-3',  cat: 'portrait', w: 1200, h: 1500, title: 'Соня · студия' },
    { seed: 'por-4',  cat: 'portrait', w: 1200, h: 1500, title: 'Лиза на пленер' },
  ];

  /* ---------- 2. NAV: sticky bg + mobile burger ---------- */
  const nav = document.getElementById('nav');
  const burger = nav.querySelector('.nav__burger');
  const links = nav.querySelector('.nav__links');

  const onScroll = () => {
    nav.classList.toggle('is-stuck', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 3. HERO SLIDER (no autoplay — dots + swipe only) ---------- */
  const slider = document.querySelector('[data-slider]');
  const slides = slider ? [...slider.querySelectorAll('[data-slide]')] : [];
  const dots = [...document.querySelectorAll('[data-dots] [data-go]')];
  let heroIdx = 0;

  const showSlide = (i) => {
    heroIdx = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === heroIdx));
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === heroIdx));
  };
  dots.forEach((d) => d.addEventListener('click', () => showSlide(+d.dataset.go)));

  // swipe on hero
  if (slider) {
    let sx = 0;
    slider.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) showSlide(heroIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ---------- 4. PORTFOLIO RENDER + FILTERS + LAZY FADE-IN ---------- */
  const masonry = document.getElementById('masonry');
  const filterBtns = [...document.querySelectorAll('.filters__btn')];
  let currentFilter = 'all';

  const imgUrl = (item, w) => `https://picsum.photos/seed/${item.seed}/${w}/${Math.round(w * item.h / item.w)}`;

  const renderMasonry = () => {
    const visible = PORTFOLIO.filter((p) => currentFilter === 'all' || p.cat === currentFilter);
    masonry.innerHTML = visible.map((p, i) => {
      const src = imgUrl(p, 800);
      const srcset = `${imgUrl(p, 400)} 400w, ${imgUrl(p, 800)} 800w, ${imgUrl(p, 1200)} 1200w`;
      const eager = i === 0 ? 'eager' : 'lazy';
      const fetchpri = i === 0 ? 'high' : 'auto';
      return `
        <figure class="masonry__item" data-idx="${i}" data-cat="${p.cat}">
          <img
            src="${src}"
            srcset="${srcset}"
            sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 33vw"
            width="${p.w}" height="${p.h}"
            alt="${p.title}"
            loading="${eager}"
            decoding="async"
            fetchpriority="${fetchpri}"
          />
          <figcaption class="masonry__cap">${p.title}</figcaption>
        </figure>
      `;
    }).join('');

    // store current visible set on element so lightbox knows what to navigate
    masonry._visible = visible;

    observeItems();
    bindThumbs();
  };

  const io = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 })
    : null;

  const observeItems = () => {
    masonry.querySelectorAll('.masonry__item').forEach((el) => {
      if (io) io.observe(el);
      else el.classList.add('is-in');
    });
  };

  filterBtns.forEach((b) => {
    b.addEventListener('click', () => {
      filterBtns.forEach((x) => {
        x.classList.remove('is-active');
        x.setAttribute('aria-selected', 'false');
      });
      b.classList.add('is-active');
      b.setAttribute('aria-selected', 'true');
      currentFilter = b.dataset.filter;
      renderMasonry();
    });
  });

  renderMasonry();

  /* ---------- 5. LIGHTBOX (keyboard + swipe) ---------- */
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('.lb__img');
  const lbCap = lb.querySelector('.lb__caption');
  const lbCount = lb.querySelector('.lb__counter');
  const lbClose = lb.querySelector('.lb__close');
  const lbPrev = lb.querySelector('.lb__nav--prev');
  const lbNext = lb.querySelector('.lb__nav--next');
  let lbIdx = 0;
  let lastFocus = null;

  const openLb = (i) => {
    lastFocus = document.activeElement;
    lbIdx = i;
    paint();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };
  const closeLb = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  };
  const paint = () => {
    const list = masonry._visible;
    const item = list[lbIdx];
    if (!item) return;
    // load larger size in lightbox
    lbImg.src = imgUrl(item, 1600);
    lbImg.alt = item.title;
    lbCap.textContent = item.title;
    lbCount.textContent = `${lbIdx + 1} / ${list.length}`;
    // preload neighbors
    [-1, 1].forEach((d) => {
      const n = list[(lbIdx + d + list.length) % list.length];
      if (n) { const im = new Image(); im.src = imgUrl(n, 1600); }
    });
  };
  const step = (d) => {
    const list = masonry._visible;
    lbIdx = (lbIdx + d + list.length) % list.length;
    paint();
  };

  const bindThumbs = () => {
    masonry.querySelectorAll('.masonry__item').forEach((el, i) => {
      el.addEventListener('click', () => openLb(i));
      el.style.cursor = 'zoom-in';
    });
  };

  lbClose.addEventListener('click', closeLb);
  lbPrev.addEventListener('click', () => step(-1));
  lbNext.addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // swipe in lightbox
  let lbSx = 0;
  lb.addEventListener('touchstart', (e) => { lbSx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - lbSx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- 6. FORM (client-side validation, demo submit) ---------- */
  const form = document.getElementById('bookForm');
  const formStatus = document.getElementById('formStatus');

  // мин. дата = сегодня
  const dateInput = form.querySelector('input[type="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.contact || !data.type || !data.date) {
      formStatus.textContent = 'Заполните, пожалуйста, обязательные поля.';
      formStatus.style.color = '#e08a8a';
      return;
    }
    // здесь — реальная отправка (fetch на ваш backend / Telegram Bot API / FormSpree)
    formStatus.textContent = 'Заявка отправлена. Я отвечу в течение 24 часов.';
    formStatus.style.color = '';
    form.reset();
  });

  /* ---------- 7. SMOOTH SCROLL OFFSET FOR STICKY NAV ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.pageYOffset - 60;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();
