/* ==========================================================================
   Kiểm toán ICAEW CFAB — Landing Page
   main.js — mobile menu, image placeholders, count-up, hexagon CFAB,
   FAQ accordion, sticky header shadow, smooth anchor scroll.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Lucide icons ---------- */
  if (window.lucide) {
    lucide.createIcons();
  }

  /* ---------- AOS init ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }

  /* ---------- Mobile menu toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    });

    // Close mobile menu after tapping a link
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  const onScrollHeader = () => {
    if (!header) return;
    if (window.scrollY > 12) {
      header.style.boxShadow = '0 8px 24px -12px rgba(0,0,0,0.35)';
    } else {
      header.style.boxShadow = 'none';
    }
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Image placeholder fallback ----------
     Ảnh thật sẽ tự hiển thị khi đúng đường dẫn trong assets/.
     Nếu ảnh chưa tồn tại (404) hoặc lỗi tải, hiển thị khung placeholder
     có sẵn (không cần sửa code khi thay ảnh thật sau này). */
  document.querySelectorAll('.img-frame img').forEach((img) => {
    const frame = img.closest('.img-frame');
    const markError = () => frame && frame.classList.add('img-error');

    if (img.complete && img.naturalWidth === 0) {
      markError();
    }
    img.addEventListener('error', markError);
  });

  /* ---------- Count-up animation for quick stats ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const pad = parseInt(el.getAttribute('data-pad'), 10) || 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const value = Math.round(eased * target);
      const display = pad ? String(value).padStart(pad, '0') : String(value);
      el.textContent = display + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  if (statNumbers.length) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach((el) => statsObserver.observe(el));
  }

  /* ---------- CFAB honeycomb: tap-to-reveal on touch devices ---------- */
  const hexCells = document.querySelectorAll('.hex-cell, .hex-cell-mobile');
  hexCells.forEach((cell) => {
    cell.addEventListener('click', () => {
      const alreadyActive = cell.classList.contains('is-active');
      hexCells.forEach((c) => c.classList.remove('is-active'));
      if (!alreadyActive) {
        cell.classList.add('is-active');
      }
    });
  });

  /* ---------- FAQ accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // close all
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Smooth-scroll — rely on CSS scroll-margin-top for offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();

      // Close mobile menu first (synchronously) so it doesn't affect scroll position
      if (mobileMenu && mobileMenu.classList.contains('is-open')) {
        mobileMenu.classList.remove('is-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        if (iconOpen) iconOpen.classList.remove('hidden');
        if (iconClose) iconClose.classList.add('hidden');
      }

      // Let CSS scroll-margin-top handle the offset
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

});
