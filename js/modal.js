/* ============================================================
   MODAL.JS — open/close logic for the big slide-style modal
   ============================================================ */

function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');

  document.querySelectorAll('.trigger-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.modal;
      const html = hotlineModalContent[key];
      if (!html) return;
      content.innerHTML = html;
      overlay.classList.remove('hidden');
    });
  });

  const close = () => overlay.classList.add('hidden');

  closeBtn.addEventListener('click', close);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) close();
  });
}

document.addEventListener('DOMContentLoaded', initModal);
