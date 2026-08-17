/**
 * BLOCKCOMMAND - Modal Window Controller
 */

const Modal = {
  activeModal: null,

  open(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.classList.add('active');
    this.activeModal = modal;
    document.body.style.overflow = 'hidden';

    // Focus first input if available
    const input = modal.querySelector('input, textarea');
    if (input) setTimeout(() => input.focus(), 50);
  },

  close(modalId) {
    const modal = modalId ? document.getElementById(modalId) : this.activeModal;
    if (!modal) return;
    
    modal.classList.remove('active');
    this.activeModal = null;
    document.body.style.overflow = '';
  },

  init() {
    // Close on backdrop click
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop')) {
        this.close();
      }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeModal) {
        this.close();
      }
    });
  }
};

window.Modal = Modal;
