/* ==========================================================================
   BARACO PRIME - Request Service Modal & Interactive Quote Controller
   ========================================================================== */

import { sendInquiryToWhatsApp } from './whatsapp.js';

document.addEventListener('DOMContentLoaded', () => {
  const modalOverlay = document.getElementById('serviceModal');
  const openModalBtns = document.querySelectorAll('[data-open-modal="service"]');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalForm = document.getElementById('quoteModalForm');

  if (!modalOverlay) return;

  function openModal(defaultService = '') {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    if (defaultService) {
      const serviceSelect = document.getElementById('modalServiceType');
      if (serviceSelect) serviceSelect.value = defaultService;
    }
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openModal(service);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();

      sendInquiryToWhatsApp('New Service Request - BARACO PRIME', [
        { label: 'Service Type', value: document.getElementById('modalServiceType')?.value },
        { label: 'Skip Size', value: document.getElementById('modalSkipSize')?.value },
        { label: 'Full Name', value: document.getElementById('modalName')?.value },
        { label: 'Phone Number', value: document.getElementById('modalPhone')?.value },
        { label: 'Email Address', value: document.getElementById('modalEmail')?.value },
        { label: 'Location / Notes', value: document.getElementById('modalNotes')?.value },
      ]);

      closeModal();
      modalForm.reset();

      if (window.showToast) {
        window.showToast('Redirecting to WhatsApp to send your service request...');
      }
    });
  }
});
