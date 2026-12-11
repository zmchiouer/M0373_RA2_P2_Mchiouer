// Navegació mòbil i validació demostrativa del formulari.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.main-nav');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      menu.classList.toggle('open', !isOpen);
    });
  }

  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = 'Revisa els camps obligatoris abans de continuar.';
        form.reportValidity();
        return;
      }
      status.textContent = 'Validació correcta. Aquest formulari és demostratiu i no envia dades a cap servidor.';
      form.reset();
    });
  }
});
