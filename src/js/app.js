// ─── Entry Point ──────────────────────────────────────────────────────────────
import { initHeader }     from './modules/header.js';
import { initModal }      from './modules/modal.js';
import { initGallery }    from './modules/gallery.js';
import { initReviews }    from './modules/reviews.js';
import { initFaq }        from './modules/faq.js';
import { initForms }      from './modules/form.js';
import { initAnimations } from './modules/animations.js';
import { initPhoneMasks } from './modules/phone-mask.js';
import { initWidget }     from './modules/widget.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initModal();
  initForms();
  initPhoneMasks();
  initGallery();
  initReviews();
  initFaq();
  initAnimations();
  initWidget();
});
