/* ============================================================
   O REISADO NA EDUCAÇÃO — interactions
   Vanilla JS · sem dependências
============================================================ */
(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  /* ---------- Loader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#loader')?.classList.add('is-done'), 600);
  });
  /* ---------- Year ---------- */
  $('#year') && ($('#year').textContent = new Date().getFullYear());
  /* ---------- Header scroll ---------- */
  const header = $('#header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
    // Progress
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    $('#scrollProgress').style.transform = `scaleX(${pct})`;
    // FAB
    $('.fab')?.classList.toggle('is-visible', window.scrollY > 600);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  /* ---------- Mobile menu ---------- */
  const burger = $('#burger');
  const mobile = $('#mobileMenu');
  burger?.addEventListener('click', () => {
    const open = burger.classList.toggle('is-open');
    mobile.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobile.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    mobile.classList.remove('is-open');
    document.body.style.overflow = '';
  }));
  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  /* ---------- Scroll Spy ---------- */
  const links = $$('.nav a[data-link]');
  const sections = links.map(a => $(a.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = '#' + e.target.id;
        links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && spy.observe(s));
  /* ---------- Gallery ---------- */
  const galleryImages = [
    'https://static.wixstatic.com/media/a446cd_b2d8b3ffd8dc4888991182ee71c90186~mv2.jpg/v1/fit/w_960,h_960,q_90,enc_avif,quality_auto/a446cd_b2d8b3ffd8dc4888991182ee71c90186~mv2.jpg',
    'https://static.wixstatic.com/media/9be196_53e170e2db9b484fbdb2f0e84e9a8b5d~mv2.jpg/v1/fit/w_960,h_960,q_90,enc_avif,quality_auto/9be196_53e170e2db9b484fbdb2f0e84e9a8b5d~mv2.jpg',
    'https://static.wixstatic.com/media/a446cd_2a6b9530a6de4b69bba025d9a539d44b~mv2.jpeg/v1/fit/w_960,h_960,q_90,enc_avif,quality_auto/a446cd_2a6b9530a6de4b69bba025d9a539d44b~mv2.jpeg',
    'https://static.wixstatic.com/media/9be196_4c9866f0e2eb44b4a97bde099befe496~mv2.jpg/v1/fit/w_960,h_960,q_90,enc_avif,quality_auto/9be196_4c9866f0e2eb44b4a97bde099befe496~mv2.jpg',
  ];
  const gallery = $('#gallery');
  if (gallery) {
    const items = [];
    for (let i = 0; i < 12; i++) {
      const src = galleryImages[i % galleryImages.length];
      items.push(`
        <figure class="gallery__item reveal" data-src="${src}">
          <img loading="lazy" src="${src}" alt="Imagem do Reisado de Congo" />
        </figure>`);
    }
    gallery.innerHTML = items.join('');
    // observe new reveals
    $$('.gallery__item').forEach(el => io.observe(el));
  }
  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  const lbImg = lb?.querySelector('img');
  let lbIndex = 0;
  const lbItems = () => $$('.gallery__item');
  const openLb = (i) => {
    const items = lbItems();
    if (!items.length) return;
    lbIndex = (i + items.length) % items.length;
    lbImg.src = items[lbIndex].dataset.src;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeLb = () => {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  gallery?.addEventListener('click', (e) => {
    const fig = e.target.closest('.gallery__item');
    if (!fig) return;
    openLb(lbItems().indexOf(fig));
  });
  lb?.addEventListener('click', (e) => {
    if (e.target === lb || e.target.classList.contains('lightbox__close')) closeLb();
    if (e.target.classList.contains('lightbox__nav--next')) openLb(lbIndex + 1);
    if (e.target.classList.contains('lightbox__nav--prev')) openLb(lbIndex - 1);
  });
  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') openLb(lbIndex + 1);
    if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
  });
  /* ---------- Hero parallax (suave) ---------- */
  const heroImg = document.querySelector('.hero__media img');
  if (heroImg && window.matchMedia('(min-width: 992px)').matches) {
    document.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, 800);
      heroImg.style.transform = `scale(1.05) translate3d(0, ${y * 0.12}px, 0)`;
    }, { passive: true });
  }
  /* ---------- Split reveal nos títulos (sutil) ---------- */
  $$('[data-split]').forEach(el => {
    const text = el.innerHTML;
    if (!/<em>/.test(text)) return; // mantém HTML quando há marcação
  });
})();