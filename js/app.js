/* ==========================================================================
   BARACO PRIME - Main Application Script
   Sticky Navigation, Scroll Progress, Reveals, Parallax, Counters & Forms
   ========================================================================== */

import { sendInquiryToWhatsApp } from './whatsapp.js';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky Navbar & Scroll Progress Bar
  const navbar = document.querySelector('.navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  let scrollTicking = false;
  function onScrollFrame() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${progress}%`;
    }

    if (!prefersReducedMotion && parallaxElements.length) {
      const viewHeight = window.innerHeight;
      parallaxElements.forEach((el) => {
        const rect = el.parentElement ? el.parentElement.getBoundingClientRect() : el.getBoundingClientRect();
        if (rect.bottom >= 0 && rect.top <= viewHeight) {
          const speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
          const centerOffset = rect.top + rect.height / 2 - viewHeight / 2;
          el.style.transform = `translate3d(0, ${(-centerOffset * speed).toFixed(1)}px, 0)`;
        }
      });
    }

    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(onScrollFrame);
      scrollTicking = true;
    }
  }, { passive: true });
  onScrollFrame();

  // Mobile Hamburger Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('.nav__link, [data-open-modal]').forEach((item) => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll Reveal System using IntersectionObserver
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }

  // Animated Number Counters
  const counterElements = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counterElements.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counterElements.forEach((el) => counterObserver.observe(el));
  } else {
    counterElements.forEach((el) => animateCounter(el));
  }

  // Active Navigation Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function scrollSpy() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', scrollSpy, { passive: true });

  // Global Toast Notification Helper
  window.showToast = function(message) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
      const toastMarkup = `
        <div id="globalToast" class="toast">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#72C783" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <span id="toastMessage"></span>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', toastMarkup);
      toast = document.getElementById('globalToast');
    }

    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };

  // Contact Form Submission Handler
  const mainContactForm = document.getElementById('mainContactForm');
  if (mainContactForm) {
    mainContactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      sendInquiryToWhatsApp('New Enquiry - BARACO PRIME', [
        { label: 'Full Name', value: document.getElementById('fullName')?.value },
        { label: 'Company Name', value: document.getElementById('companyName')?.value },
        { label: 'Phone Number', value: document.getElementById('phone')?.value },
        { label: 'Email Address', value: document.getElementById('email')?.value },
        { label: 'Service Required', value: document.getElementById('serviceReq')?.value },
        { label: 'Message', value: document.getElementById('message')?.value },
      ]);

      mainContactForm.reset();
      window.showToast('Redirecting to WhatsApp to send your enquiry...');
    });
  }
});
