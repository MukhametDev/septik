// ─── Универсальный Лайтбокс (Галерея и Отзывы) ──────────────────────────────
export function initGallery() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('.lightbox__image');
  const captionEl = lightbox.querySelector('.lightbox__caption');
  const prevBtn = lightbox.querySelector('.lightbox__prev');
  const nextBtn = lightbox.querySelector('.lightbox__next');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  let currentGroup = [];
  let currentIndex = 0;

  function openLightbox(group, index) {
    currentGroup = group;
    currentIndex = index;
    updateLightbox();
    
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    if (nextBtn && currentGroup.length > 1) {
      nextBtn.focus();
    } else if (closeBtn) {
      closeBtn.focus();
    }
  }

  function updateLightbox() {
    const data = currentGroup[currentIndex];
    
    if (data.type === 'color') {
      imgEl.src = '';
      imgEl.style.background = data.src;
    } else {
      imgEl.style.background = 'none';
      imgEl.src = data.src;
    }

    if (captionEl) {
      captionEl.textContent = data.caption || '';
      captionEl.hidden = !data.caption;
    }

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === currentGroup.length - 1;

    // Скрываем стрелки, если фото одно
    if (currentGroup.length <= 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
    } else {
      if (prevBtn) prevBtn.style.display = '';
      if (nextBtn) nextBtn.style.display = '';
    }
  }

  function next() {
    if (currentIndex < currentGroup.length - 1) {
      currentIndex++;
      updateLightbox();
    }
  }

  function prev() {
    if (currentIndex > 0) {
      currentIndex--;
      updateLightbox();
    }
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);
  if (closeBtn) closeBtn.addEventListener('click', close);
  
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox__inner')) {
      close();
    }
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Привязка к Галерее
  const galleryItems = document.querySelectorAll('.gallery__item');
  const galleryGroup = Array.from(galleryItems).map(item => {
    const bg = getComputedStyle(item.querySelector('.gallery__placeholder')).backgroundImage;
    return {
      type: 'color', // заглушка, в реальности тут src картинки
      src: bg,
      caption: item.dataset.caption
    };
  });
  
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(galleryGroup, i));
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(galleryGroup, i); }
    });
  });

  // Привязка к Отзывам
  const reviewCards = document.querySelectorAll('.reviews__card');
  reviewCards.forEach(card => {
    const photos = card.querySelectorAll('.reviews__photo');
    if (!photos.length) return;
    
    const photoGroup = Array.from(photos).map(p => ({
      type: 'image',
      src: p.dataset.full || p.src,
      caption: p.alt || 'Фото работы'
    }));

    photos.forEach((photo, i) => {
      photo.addEventListener('click', () => openLightbox(photoGroup, i));
      photo.setAttribute('tabindex', '0');
      photo.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(photoGroup, i); }
      });
    });
  });
}