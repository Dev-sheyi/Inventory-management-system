// ---------- Mobile menu toggle ----------
const navBar = document.querySelector('.nav-bar');
const header = document.querySelector('header');

// Create hamburger button and inject it into the header
const hamburger = document.createElement('button');
hamburger.classList.add('hamburger-btn');
hamburger.setAttribute('aria-label', 'Toggle navigation menu');
hamburger.innerHTML = '<span></span><span></span><span></span>';
header.insertBefore(hamburger, navBar);

hamburger.addEventListener('click', () => {
  navBar.classList.toggle('nav-open');
  hamburger.classList.toggle('active');
});

// Close mobile menu when a nav link is clicked
document.querySelectorAll('.nav-bar a').forEach(link => {
  link.addEventListener('click', () => {
    navBar.classList.remove('nav-open');
    hamburger.classList.remove('active');
  });
});

// ---------- Smooth scroll for nav anchors ----------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- Contact form validation ----------
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = contactForm.querySelector('[name="name"]');
    const email = contactForm.querySelector('[name="email"]');
    const message = contactForm.querySelector('[name="message"]');

    let isValid = true;
    let errorMessage = '';

    if (name.value.trim() === '') {
      isValid = false;
      errorMessage = 'Please enter your name.';
    } else if (email.value.trim() === '' || !isValidEmail(email.value.trim())) {
      isValid = false;
      errorMessage = 'Please enter a valid email address.';
    } else if (message.value.trim() === '') {
      isValid = false;
      errorMessage = 'Please tell us a bit about your business.';
    }

    showFormFeedback(isValid ? 'Thanks! We\'ll be in touch shortly.' : errorMessage, isValid);

    if (isValid) {
      // NOTE: this only resets the form on the page.
      // To actually send the message somewhere, connect this form
      // to a backend or a service like Formspree, then submit here.
      contactForm.reset();
    }
  });
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showFormFeedback(text, success) {
  let feedback = contactForm.querySelector('.form-feedback');

  if (!feedback) {
    feedback = document.createElement('p');
    feedback.classList.add('form-feedback');
    contactForm.appendChild(feedback);
  }

  feedback.textContent = text;
  feedback.style.color = success ? '#1f7a3d' : '#c0392b';
}