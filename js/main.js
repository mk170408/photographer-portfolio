/* ==========================================================================
   AARAV MEHTA PHOTOGRAPHY — COMMON JAVASCRIPT
   Handles navigation, scroll progress, reveal animations, gallery filtering,
   custom lightbox modal (keyboard + touch swipe), and booking form UX.
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    initNavbarAndScroll();
    initScrollReveals();
    initPortfolioFilter();
    initLightbox();
    initBookingForm();
    initFooterYear();
    initMobileNavAutoClose();
  });

  /* ---------- Navbar, Scroll Progress & Back-to-Top ---------- */
  function initNavbarAndScroll() {
    const navbar = document.querySelector('.navbar-editorial');
    const progressBar = document.querySelector('.scroll-progress');
    const backToTop = document.querySelector('.back-to-top');

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;

      if (navbar && !navbar.classList.contains('nav-solid')) {
        navbar.classList.toggle('scrolled', scrollY > 40);
      }

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }

      if (backToTop) {
        backToTop.classList.toggle('show', scrollY > 520);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------- Close Bootstrap Mobile Menu on Link Click ---------- */
  function initMobileNavAutoClose() {
    const navCollapse = document.getElementById('mainNav');
    if (!navCollapse || typeof bootstrap === 'undefined') return;

    navCollapse.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          const instance = bootstrap.Collapse.getOrCreateInstance(navCollapse);
          instance.hide();
        }
      });
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  function initScrollReveals() {
    const elements = [...document.querySelectorAll('.reveal')];
    if (!elements.length) return;

    const revealPassedElements = () => {
      const triggerY = window.innerHeight * 0.98;
      elements.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.add('is-visible');
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    revealPassedElements();
    window.addEventListener('scroll', revealPassedElements, { passive: true });
    window.addEventListener('load', revealPassedElements);
  }

  /* ---------- Interactive Portfolio Filtering ---------- */
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');
    const countLabel = document.getElementById('galleryCount');

    if (!filterButtons.length || !items.length) return;

    const applyFilter = (category) => {
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === category;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      items.forEach((item) => {
        const itemCat = item.dataset.category || '';
        const shouldShow = category === 'all' || itemCat === category;

        if (shouldShow) {
          visibleCount += 1;
          item.classList.remove('is-hidden');
          requestAnimationFrame(() => {
            item.classList.remove('is-fading');
            item.classList.add('is-visible');
          });
        } else {
          item.classList.add('is-fading');
          setTimeout(() => {
            if (item.classList.contains('is-fading')) {
              item.classList.add('is-hidden');
            }
          }, 260);
        }
      });

      if (countLabel) {
        countLabel.textContent = `${visibleCount} ${visibleCount === 1 ? 'Photograph' : 'Photographs'}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    // Support direct category links like portfolio.html?category=wedding
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat && [...filterButtons].some((b) => b.dataset.filter === initialCat)) {
      applyFilter(initialCat);
    } else {
      applyFilter('all');
    }
  }

  /* ---------- Interactive Lightbox Modal ---------- */
  function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    const triggers = document.querySelectorAll('[data-lightbox="gallery"]');
    if (!modal || !triggers.length) return;

    const imgEl = modal.querySelector('.lightbox-img');
    const titleEl = modal.querySelector('.lightbox-title');
    const metaEl = modal.querySelector('.lightbox-meta');
    const descEl = modal.querySelector('.lightbox-desc');
    const counterEl = modal.querySelector('.lightbox-counter');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');

    let activeItems = [];
    let currentIndex = 0;
    let touchStartX = 0;

    const getVisibleTriggers = () => {
      return [...document.querySelectorAll('[data-lightbox="gallery"]')].filter((el) => {
        const wrapper = el.closest('.gallery-item');
        return !wrapper || !wrapper.classList.contains('is-hidden');
      });
    };

    const renderSlide = (index) => {
      if (!activeItems.length) return;
      currentIndex = (index + activeItems.length) % activeItems.length;
      const item = activeItems[currentIndex];
      const img = item.querySelector('img');
      const src = item.dataset.full || (img ? img.currentSrc || img.src : '');
      const alt = img ? img.alt : item.dataset.title || 'Portfolio photograph';

      imgEl.style.opacity = '0.25';
      imgEl.src = src;
      imgEl.alt = alt;
      imgEl.onload = () => {
        imgEl.style.opacity = '1';
      };

      titleEl.textContent = item.dataset.title || 'Untitled Frame';
      metaEl.textContent = [item.dataset.categoryLabel, item.dataset.location, item.dataset.exif]
        .filter(Boolean)
        .join('  ·  ');
      if (descEl) {
        descEl.textContent = item.dataset.caption || '';
      }
      counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(
        activeItems.length
      ).padStart(2, '0')}`;
    };

    const openLightbox = (trigger) => {
      activeItems = getVisibleTriggers();
      const idx = activeItems.indexOf(trigger);
      currentIndex = idx >= 0 ? idx : 0;
      renderSlide(currentIndex);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    };

    const closeLightbox = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(trigger);
      });
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(trigger);
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
    });

    // Mobile swipe support
    modal.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    modal.addEventListener(
      'touchend',
      (e) => {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 50) {
          renderSlide(delta > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );
  }

  /* ---------- Booking Enquiry Form Validation & Pre-selection ---------- */
  function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const statusBox = document.getElementById('formStatus');
    const eventSelect = document.getElementById('eventType');
    const messageField = document.getElementById('message');
    const dateField = document.getElementById('eventDate');

    // Prevent selecting past dates
    if (dateField) {
      const today = new Date().toISOString().split('T')[0];
      dateField.setAttribute('min', today);
    }

    // Pre-fill service or package from URL parameters
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const packageParam = params.get('package');

    if (eventSelect && serviceParam) {
      const match = [...eventSelect.options].find(
        (opt) => opt.value.toLowerCase() === serviceParam.toLowerCase()
      );
      if (match) eventSelect.value = match.value;
    }

    if (messageField && (packageParam || serviceParam)) {
      const chosen = packageParam || serviceParam;
      messageField.value = `Hello Aarav,\n\nI would love to enquire about availability and details for the ${chosen}. Looking forward to hearing from you.`;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
      }

      const clientName = document.getElementById('fullName')?.value.trim() || 'there';
      const chosenType = eventSelect?.value || 'photography session';
      const chosenDate = dateField?.value || 'your preferred date';
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML =
          '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending Enquiry...';
      }

      // Simulated instant submission feedback (connect Formspree/Web3Forms action URL for live email delivery)
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
        if (statusBox) {
          statusBox.innerHTML = `
            <div class="d-flex align-items-start gap-3">
              <i class="bi bi-check2-circle text-gold fs-4 mt-1"></i>
              <div>
                <h3 class="h5 mb-1 text-ivory">Thank you, ${escapeHtml(clientName)}.</h3>
                <p class="mb-0 small text-light">
                  Your enquiry for <strong>${escapeHtml(chosenType)}</strong> (${escapeHtml(
                    chosenDate
                  )}) has been received. Aarav Mehta's studio typically responds within 24 hours with availability and a tailored proposal.
                </p>
              </div>
            </div>`;
          statusBox.classList.add('show');
          statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        form.reset();
        form.classList.remove('was-validated');
      }, 750);
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[ch];
    });
  }

  /* ---------- Dynamic Copyright Year ---------- */
  function initFooterYear() {
    document.querySelectorAll('.current-year').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }
})();
