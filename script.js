// Project category filters
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.projects [data-category]');
const count = document.querySelector('.project-count');

filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(filter => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });

    let visible = 0;
    projects.forEach(project => {
      const shouldHide = category !== 'all' && project.dataset.category !== category;
      project.hidden = shouldHide;
      if (!shouldHide) visible++;
    });

    if (count) {
      count.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
    }
  });
});

// Contact form validation & alert
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.textContent = 'Please fill out your name, email, and message.';
        formStatus.classList.add('error');
      }
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      if (formStatus) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('error');
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = `Thanks, ${name}! Your message was submitted.`;
      formStatus.classList.remove('error');
    }

    alert(`Thank you for contacting me, ${name}!`);
    contactForm.reset();
  });
}

// Dark / light theme toggle
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.textContent = isLight ? 'Dark' : 'Light';
    themeToggle.setAttribute('aria-pressed', String(isLight));
  }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  applyTheme(savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });
}
