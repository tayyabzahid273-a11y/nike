(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. split headings into letters
  document.querySelectorAll('.split').forEach(el => {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = ch === ' ' ? ' ' : ch;
      el.append(s);
    });
  });

  // 2. scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv,.split,.card').forEach(el => io.observe(el));

  // 3. marquee: duplicate content for a seamless loop
  document.querySelectorAll('.marquee-track').forEach(t => t.innerHTML += t.innerHTML);

  // 4. collection filters
  const chips = [...document.querySelectorAll('.chip')];
  const cards = [...document.querySelectorAll('.card[data-cat]')];
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    const cat = c.dataset.filter;
    cards.forEach((card, i) => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.classList.toggle('hide', !show);
      if (show && !reduce) {
        card.style.transition = 'none'; card.style.opacity = 0; card.style.transform = 'translateY(24px)';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          card.style.transition = ''; card.style.transitionDelay = (i % 8) * 50 + 'ms';
          card.style.opacity = 1; card.style.transform = 'none';
        }));
      }
    });
  }));

  // deep link: collection.html?cat=shoes|tops|outer
  const want = new URLSearchParams(location.search).get('cat');
  if (want) chips.find(c => c.dataset.filter === want)?.click();

  // 5. lookbook: drag, arrows, progress, parallax
  const track = document.querySelector('.lb-track');
  if (track) {
    const bar = document.querySelector('.lb-progress i');
    const count = document.querySelector('.lb-count');
    const looks = [...track.querySelectorAll('.look')];
    const update = () => {
      const max = track.scrollWidth - track.clientWidth || 1;
      bar.style.transform = 'scaleX(' + (track.scrollLeft / max) + ')';
      let best = 0, bd = 1e9;
      looks.forEach((l, i) => {
        const r = l.getBoundingClientRect(), tr = track.getBoundingClientRect();
        const d = Math.abs(r.left - tr.left - 56);
        if (d < bd) { bd = d; best = i; }
        if (!reduce) l.style.setProperty('--py', ((r.left + r.width / 2 - tr.width / 2) * -0.06).toFixed(1) + 'px');
      });
      count.textContent = String(best + 1).padStart(2, '0') + ' / ' + String(looks.length).padStart(2, '0');
    };
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', update);
    update();

    const step = dir => track.scrollBy({ left: dir * (looks[0].offsetWidth + 28), behavior: reduce ? 'auto' : 'smooth' });
    document.querySelector('[data-prev]').onclick = () => step(-1);
    document.querySelector('[data-next]').onclick = () => step(1);
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });

    let down = false, sx = 0, sl = 0, moved = 0;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0; track.classList.add('drag');
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      moved = e.clientX - sx; track.scrollLeft = sl - moved;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false; track.classList.remove('drag');
      if (Math.abs(moved) > 30) step(moved < 0 ? 1 : -1); // snap to next/prev
    });
  }
})();
