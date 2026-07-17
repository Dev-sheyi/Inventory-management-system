// ---------- Shared helpers ----------

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setFieldError(input, message) {
  clearFieldError(input);
  input.classList.add('input-error');

  const error = document.createElement('p');
  error.classList.add('field-error');
  error.textContent = message;
  input.insertAdjacentElement('afterend', error);
}

function clearFieldError(input) {
  input.classList.remove('input-error');
  const next = input.nextElementSibling;
  if (next && next.classList.contains('field-error')) {
    next.remove();
  }
}

function showAuthFeedback(form, text, success) {
  let feedback = form.querySelector('.auth-feedback');
  if (!feedback) {
    feedback = document.createElement('p');
    feedback.classList.add('auth-feedback');
    form.appendChild(feedback);
  }
  feedback.textContent = text;
  feedback.style.color = success ? '#1f7a3d' : '#c0392b';
}

// ---------- Login form ----------

const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    let isValid = true;

    clearFieldError(email);
    clearFieldError(password);

    if (email.value.trim() === '' || !isValidEmail(email.value.trim())) {
      setFieldError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    if (password.value.trim() === '') {
      setFieldError(password, 'Please enter your password.');
      isValid = false;
    }

    if (isValid) {
      // NOTE: this only validates on the page.
      // Connect this to your actual authentication endpoint to log users in.
      showAuthFeedback(loginForm, 'Signed in successfully.', true);
    } else {
      showAuthFeedback(loginForm, 'Please fix the errors above.', false);
    }
  });
}

// ---------- Signup form ----------

const signupForm = document.getElementById('signup-form');

if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('signup-name');
    const businessName = document.getElementById('signup-business');
    const email = document.getElementById('signup-email');
    const password = document.getElementById('signup-password');
    const confirmPassword = document.getElementById('signup-confirm-password');
    const terms = signupForm.querySelector('[name="terms"]');

    let isValid = true;

    [fullName, businessName, email, password, confirmPassword].forEach(clearFieldError);

    if (fullName.value.trim() === '') {
      setFieldError(fullName, 'Please enter your full name.');
      isValid = false;
    }

    if (businessName.value.trim() === '') {
      setFieldError(businessName, 'Please enter your business name.');
      isValid = false;
    }

    if (email.value.trim() === '' || !isValidEmail(email.value.trim())) {
      setFieldError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    if (password.value.length < 8) {
      setFieldError(password, 'Password must be at least 8 characters.');
      isValid = false;
    }

    if (confirmPassword.value !== password.value || confirmPassword.value === '') {
      setFieldError(confirmPassword, 'Passwords do not match.');
      isValid = false;
    }

    if (!terms.checked) {
      isValid = false;
      showAuthFeedback(signupForm, 'You must agree to the Terms of Service to continue.', false);
      return;
    }

    if (isValid) {
      // NOTE: this only validates on the page.
      // Connect this to your actual registration endpoint to create real accounts.
      showAuthFeedback(signupForm, 'Account created successfully.', true);
    } else {
      showAuthFeedback(signupForm, 'Please fix the errors above.', false);
    }
  });
}