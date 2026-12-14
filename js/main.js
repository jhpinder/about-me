// Keep the footer year current.
document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Until a Formspree form ID is set, stop the contact form from posting to a dead URL.
var form = document.querySelector('.contact-form');
if (form && form.action.indexOf('YOUR_FORM_ID') !== -1) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('The contact form is not set up yet. Add your Formspree form ID in contact/index.html.');
  });
}
