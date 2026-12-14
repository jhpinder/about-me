// Keep the footer year current.
document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Contact form: send to Formspree in the background and show the result on the page.
// Without JavaScript the form still posts normally and Formspree shows its own thank-you page.
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  // Not named "status": a global by that name collides with the browser's window.status.
  var statusEl = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');

  var show = function (message, isError) {
    statusEl.textContent = message;
    statusEl.classList.toggle('form-status--error', !!isError);
    statusEl.hidden = false;
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
      show('The contact form is not set up yet.', true);
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          form.hidden = true;
          show('Thank you! Your message has been sent and I will reach out to you shortly.');
          statusEl.focus();
          return;
        }
        return res.json().then(function (data) {
          var detail = data && data.errors ? data.errors.map(function (x) { return x.message; }).join(' ') : '';
          throw new Error(detail);
        });
      })
      .catch(function (err) {
        show('Sorry, your message could not be sent. ' + (err.message || 'Please try again in a moment.'), true);
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = 'Send';
      });
  });
})();
