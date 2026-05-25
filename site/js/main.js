(function(){
  'use strict';

  // Nav scrolled state
  const nav = document.querySelector('.nav');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 24) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
    lastScroll = y;
  }, {passive:true});

  // Mobile nav drawer
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const closeDrawer = () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    document.body.classList.remove('lock');
  };
  const openDrawer = () => {
    links.classList.add('open');
    toggle.setAttribute('aria-expanded','true');
    document.body.classList.add('lock');
  };
  toggle.addEventListener('click', () => {
    if (links.classList.contains('open')) closeDrawer(); else openDrawer();
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && links.classList.contains('open')) closeDrawer();
  });

  // Reveal on scroll (with layered fallback)
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {threshold:0.04, rootMargin:'0px 0px -40px 0px'});
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }
  setTimeout(() => {
    reveals.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 2) el.classList.add('in');
    });
  }, 600);
  setTimeout(() => reveals.forEach(el => el.classList.add('force')), 3000);

  // Count-up stats
  const nums = document.querySelectorAll('[data-count]');
  const animateNum = el => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    const start = performance.now();
    const isInt = Number.isInteger(target);
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = target * eased;
      el.textContent = (isInt ? Math.round(v) : v.toFixed(1)) + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = (isInt ? target : target.toFixed(1)) + suffix;
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const numIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateNum(e.target); numIO.unobserve(e.target); }
      });
    }, {threshold:0.4});
    nums.forEach(n => numIO.observe(n));
  } else {
    nums.forEach(animateNum);
  }
  setTimeout(() => {
    nums.forEach(el => {
      if (!el.dataset.done) {
        const target = parseFloat(el.dataset.count);
        const isInt = Number.isInteger(target);
        el.textContent = (isInt ? target : target.toFixed(1)) + (el.dataset.suffix || '');
        el.dataset.done = '1';
      }
    });
  }, 2000);

  // Quote modal
  const modal = document.querySelector('.modal-backdrop');
  const openButtons = document.querySelectorAll('[data-open-quote]');
  const closeButtons = document.querySelectorAll('[data-close-quote]');
  const openModal = () => {
    modal.classList.add('open');
    document.body.classList.add('lock');
    setTimeout(() => modal.querySelector('input,select,textarea')?.focus(), 320);
  };
  const closeModal = () => {
    modal.classList.remove('open');
    document.body.classList.remove('lock');
  };
  openButtons.forEach(b => b.addEventListener('click', e => { e.preventDefault(); openModal(); }));
  closeButtons.forEach(b => b.addEventListener('click', closeModal));
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  // Form handler (mailto fallback)
  const form = document.querySelector('#quote-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('Quote request from ' + (data.get('name') || 'website'));
      const body = encodeURIComponent(
        'Name: ' + (data.get('name') || '') + '\n' +
        'Phone: ' + (data.get('phone') || '') + '\n' +
        'Email: ' + (data.get('email') || '') + '\n' +
        'Pool type: ' + (data.get('pool') || '') + '\n\n' +
        'Message:\n' + (data.get('message') || '')
      );
      window.location.href = 'mailto:bluedolphinpoolservice@gmail.com?subject=' + subject + '&body=' + body;
      form.querySelector('.form-note').textContent = "Opening your email app. If nothing happens, call us at 601-544-7319.";
    });
  }

  // Lightbox for gallery
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const lbCap = lightbox.querySelector('figcaption');
    const lbPrev = lightbox.querySelector('[data-lightbox-prev]');
    const lbNext = lightbox.querySelector('[data-lightbox-next]');
    const lbClose = lightbox.querySelector('[data-lightbox-close]');
    const tiles = Array.from(document.querySelectorAll('[data-lightbox]'));
    let lbIndex = 0;

    const showAt = i => {
      lbIndex = (i + tiles.length) % tiles.length;
      const tile = tiles[lbIndex];
      const img = tile.querySelector('img');
      const cap = tile.querySelector('.cap');
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = cap ? cap.textContent : '';
    };
    const openLb = i => {
      showAt(i);
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add('open'));
      document.body.classList.add('lock');
    };
    const closeLb = () => {
      lightbox.classList.remove('open');
      document.body.classList.remove('lock');
      setTimeout(() => { lightbox.hidden = true; lbImg.src = ''; }, 260);
    };
    tiles.forEach((t, i) => t.addEventListener('click', () => openLb(i)));
    lbClose.addEventListener('click', closeLb);
    lbPrev.addEventListener('click', e => { e.stopPropagation(); showAt(lbIndex - 1); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); showAt(lbIndex + 1); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', e => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') showAt(lbIndex - 1);
      else if (e.key === 'ArrowRight') showAt(lbIndex + 1);
    });
  }

  // Hero parallax (lightweight, no GSAP needed for this)
  const heroImg = document.querySelector('.hero-visual img');
  if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 800) heroImg.style.transform = `scale(1.08) translateY(${y * 0.06}px)`;
    }, {passive:true});
  }

  // Year
  const yEl = document.getElementById('year');
  if (yEl) yEl.textContent = new Date().getFullYear();

  // Hero scroll-driven video scrub (dirty pool -> clean pool)
  (function initHeroVideoScrub(){
    const canvas = document.querySelector('.hero-video');
    const wrapper = document.querySelector('.hero-scroll-wrapper');
    if (!canvas || !wrapper) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const TOTAL_FRAMES = 97;
    const framePath = (i) => `/assets/pool-frames/frame_${String(i).padStart(4,'0')}.jpg`;
    const ctx = canvas.getContext('2d');
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    const frames = new Array(TOTAL_FRAMES);
    let currentFrame = -1;
    let ticking = false;
    let firstReady = false;

    function sizeCanvas(){
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    function drawFrame(i){
      const img = frames[i];
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.width, ch = canvas.height;
      if (!cw || !ch) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw, dh, dx, dy;
      if (ir > cr) {
        // cover-fit: image wider than canvas -> match height, crop sides
        dh = ch; dw = ch * ir; dx = (cw - dw) / 2; dy = 0;
      } else {
        dw = cw; dh = cw / ir; dx = 0; dy = (ch - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function update(){
      const rect = wrapper.getBoundingClientRect();
      const total = wrapper.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
      if (frameIdx !== currentFrame){
        currentFrame = frameIdx;
        drawFrame(frameIdx);
      }
    }

    function onScroll(){
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    }

    function onResize(){
      sizeCanvas();
      currentFrame = -1;
      update();
    }

    // Load first frame immediately so the canvas isn't blank
    const first = new Image();
    first.onload = () => {
      frames[0] = first;
      firstReady = true;
      sizeCanvas();
      drawFrame(0);
      update();
    };
    first.src = framePath(1);

    // Preload the rest in the background
    for (let i = 2; i <= TOTAL_FRAMES; i++){
      const img = new Image();
      img.src = framePath(i);
      frames[i - 1] = img;
    }

    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', onResize, {passive:true});
  })();
})();
