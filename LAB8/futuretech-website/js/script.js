// 1. Dynamically populate the Service Details Modal
const serviceModal = document.getElementById('serviceModal');
if (serviceModal) {
  serviceModal.addEventListener('show.bs.modal', (event) => {
    const button = event.relatedTarget;
    const title = button.getAttribute('data-service-title');
    const description = button.getAttribute('data-service-desc');

    document.getElementById('serviceModalLabel').textContent = title;
    document.getElementById('serviceModalBody').textContent = description;
  });
}

// 2. Contact Form Validation & Submission Feedback
const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Check HTML5 validation rules
    if (!contactForm.checkValidity()) {
      event.stopPropagation();
      contactForm.classList.add('was-validated');
      return;
    }

    // Show success message and reset form
    formAlert.classList.remove('d-none');
    contactForm.reset();
    contactForm.classList.remove('was-validated');
  });
}

// 3. Auto-collapse mobile navbar when a link is clicked
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.getElementById('navbarNav');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navbarCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navbarCollapse).hide();
    }
  });
});