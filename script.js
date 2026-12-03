document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
}
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const msg = document.getElementById('formMessage');
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    msg.textContent = 'Sending...';
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error('Request failed');
      msg.textContent = 'Thank you! Your message has been sent. We will reply soon.';
      form.reset();
    } catch (error) {
      msg.innerHTML = 'Sorry, your message could not be sent. Please message us on <a href="https://wa.me/256791963889?text=Hello%20Layla%2C%20I%27d%20like%20to%20book%20an%20appointment.">WhatsApp</a> instead.';
    }
    button.disabled = false;
  });
}
