
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(opened));
      toggle.textContent = opened ? '×' : '☰';
    });
  }

  const readProfile = () => {
    try { return JSON.parse(localStorage.getItem('citadelDemoProfile') || 'null'); }
    catch { return null; }
  };

  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    const password = document.getElementById('reg-password');
    const hint = document.getElementById('password-hint');
    password.addEventListener('input', () => {
      const value = password.value;
      hint.textContent = value.length < 6 ? 'Use at least 6 characters.' : (/[A-Z]/.test(value) && /[0-9]/.test(value) ? 'Good demo password strength.' : 'Try adding a number and a capital letter.');
    });
    registerForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(registerForm);
      const message = document.getElementById('register-message');
      if (data.get('password') !== data.get('confirm')) {
        message.textContent = 'Your passwords do not match.';
        message.style.color = '#b42318';
        return;
      }
      const profile = {
        firstName: String(data.get('firstName')).trim(),
        lastName: String(data.get('lastName')).trim(),
        admission: String(data.get('admission')).trim(),
        username: String(data.get('username')).trim(),
        email: String(data.get('email')).trim(),
        password: String(data.get('password'))
      };
      localStorage.setItem('citadelDemoProfile', JSON.stringify(profile));
      message.style.color = '#137b54';
      message.textContent = 'Demo profile created! Taking you to the login page...';
      setTimeout(() => location.href = 'login.html', 900);
    });
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(loginForm);
      const profile = readProfile();
      const message = document.getElementById('login-message');
      if (!profile || data.get('username') !== profile.username || data.get('password') !== profile.password) {
        message.style.color = '#b42318';
        message.textContent = 'Demo profile not found or details do not match. Create a demo profile first.';
        return;
      }
      sessionStorage.setItem('citadelDemoSignedIn', 'yes');
      location.href = 'dashboard.html';
    });
  }

  if (false && location.pathname.endsWith('dashboard.html')) {
    const profile = readProfile();
    if (!profile || sessionStorage.getItem('citadelDemoSignedIn') !== 'yes') {
      location.replace('login.html');
    } else {
      const name = document.getElementById('welcome-name');
      if (name) name.textContent = profile.firstName;
    }
  }

  const logout = document.getElementById('logout-button');
  if (logout) logout.addEventListener('click', () => {
    sessionStorage.removeItem('citadelDemoSignedIn');
    location.href = 'index.html';
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const message = document.getElementById('contact-message');
    message.textContent = 'Thank you! Your sample message passed validation. This demo does not send it to a server.';
    contactForm.reset();
  });
});
