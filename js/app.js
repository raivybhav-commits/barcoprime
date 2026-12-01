/* ==========================================================================
   BARACO PRIME - Main Application Script
   Sticky Navigation, Scroll Reveals, Active Nav Spy, Toast & Forms
   ========================================================================== */

import { sendInquiryToWhatsApp } from './whatsapp.js';

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Controller
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // Scroll Reveal System using IntersectionObserver
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // Active Navigation Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function scrollSpy() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', scrollSpy);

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
