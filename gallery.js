(() => {
  const fig = document.querySelector('.story .figure');
  const links = document.querySelectorAll('.gallery a');
  if (!fig || !links.length) return;
  const mark = (a) => links.forEach((l) => l.classList.toggle('active', l === a));
  const cur = fig.querySelector('img, video');
  links.forEach((a) => {
    if (cur && cur.getAttribute('src') === a.getAttribute('href')) mark(a);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const v = a.dataset.video, alt = (a.querySelector('img') || {}).alt || '';
      const img = fig.querySelector('img');
      if (v && v.endsWith('.mp4')) {
        fig.innerHTML = `<video src="${v}" autoplay muted loop playsinline></video>`;
      } else if (v) {
        fig.innerHTML = `<iframe src="${v}?autoplay=1&rel=0" title="Project demo video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      } else if (img && img.tagName === 'IMG') {
        img.src = a.getAttribute('href'); img.alt = alt;
      } else {
        fig.innerHTML = `<img src="${a.getAttribute('href')}" alt="${alt}">`;
      }
      mark(a);
      fig.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
})();
