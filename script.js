const nav = document.querySelector('.nav');
const btn = document.querySelector('.menu-btn');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? 'Close' : 'Menu';
});

document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form: preselect interest from ?interest=, then send via FormSubmit's AJAX endpoint.
const form = document.querySelector('form');
if (form) {
  const pick = new URLSearchParams(location.search).get('interest');
  const radio = pick && form.querySelector(`input[name=interest][value^="${pick === 'coaching' ? 'Coaching' : 'Wellness'}"]`);
  if (radio) radio.checked = true;

  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const submit = form.querySelector('[type=submit]');
    submit.disabled = true;
    submit.textContent = 'Sending…';
    try {
      const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form)
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      form.classList.add('sent');
      submit.textContent = 'Sent';
    } catch {
      submit.disabled = false;
      submit.textContent = 'Send enquiry';
      alert('Sorry, that did not send. Please email hello@yourdomain.com directly.');
    }
  });
}
