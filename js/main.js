// Light/dark switch. The page's <head> applies the saved choice before it paints;
// this keeps the button label in step and saves new choices.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.toggle');
  if (!btn) return;
  var sync = function () {
    var dark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.querySelector('.tt').textContent = dark ? 'Light' : 'Dark';
  };
  btn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('jp-theme', root.dataset.theme); } catch (e) { /* private mode */ }
    sync();
  });
  sync();
})();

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
