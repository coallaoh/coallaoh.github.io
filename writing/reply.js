(function () {
  var open = document.getElementById('reply-open');
  var form = document.getElementById('reply-form');
  var status = document.getElementById('reply-status');
  open.addEventListener('click', function () {
    open.hidden = true;
    form.hidden = false;
    form.message.focus();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var send = form.querySelector('button[type=submit]');
    send.disabled = true;
    status.textContent = 'Sending...';
    fetch('https://writing-replies.vercel.app/api/reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: form.message.value,
        from: form.from.value,
        website: form.website.value,
        page: document.title
      })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.ok) throw new Error();
      form.message.value = '';
      status.textContent = 'Sent. Thank you.';
    }).catch(function () {
      send.disabled = false;
      status.textContent = 'Something went wrong. Please try again.';
    });
  });
})();
