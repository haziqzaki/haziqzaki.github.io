// ==========================================================================
// CENTRALIZED SITE INFORMATION
// Edit your personal details ONCE here — every page updates automatically.
// ==========================================================================
const SITE_INFO = {
  logoName: 'Haziq Zaki',
  fullName: 'Muhammad Haziq bin Mohamad Zaki',
  shortName: 'Muhammad Haziq',
  role: 'Software Developer',
  availability: 'Freelance',
  email: 'muhammadhaziq0327@email.com',
  phone: '0108405928',
  location: 'Selangor, Malaysia',
  githubUrl: 'https://github.com/haziqzaki',
  githubLabel: 'github.com/haziqzaki',
  footerBio:
    'Software developer building clean, reliable applications across C++, Python, relational databases, and modern web technologies.'
};

document.addEventListener('DOMContentLoaded', () => {
  applySiteInfo();
  initTheme();
  initMobileNav();
  initProjectFilter();
  initCopyButtons();
  initContactForm();
});

// Populate centralized info into header, footer, and any [data-site] fields
function applySiteInfo() {
  // Header brand
  const logo = document.querySelector('.site-logo');
  if (logo) {
    logo.innerHTML = `${SITE_INFO.logoName} <span>${SITE_INFO.role}</span>`;
  }

  // Centralized Footer across all pages
  const footer = document.querySelector('.site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="shell">
        <div class="footer-grid">
          <div>
            <div class="footer-title">${SITE_INFO.shortName}</div>
            <p class="footer-bio">${SITE_INFO.footerBio}</p>
          </div>

          <div>
            <div class="footer-heading">Contact</div>
            <ul class="footer-list">
              <li>
                <a href="mailto:${SITE_INFO.email}">${SITE_INFO.email}</a>
                <button type="button" class="copy-inline" data-copy="${SITE_INFO.email}">Copy</button>
              </li>
              <li>Phone: <a href="tel:${SITE_INFO.phone}">${SITE_INFO.phone}</a></li>
              <li>${SITE_INFO.location}</li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Profiles</div>
            <ul class="footer-list">
              <li><a href="${SITE_INFO.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub (${SITE_INFO.githubLabel}) ↗</a></li>
              <li><a href="contact.html">Send Direct Message →</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">Sitemap</div>
            <ul class="footer-list">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="education.html">Education</a></li>
              <li><a href="projects.html">Projects</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  // Bind individual fields on Home / About / Contact pages
  document.querySelectorAll('[data-site="availability"]').forEach(el => {
    el.textContent = SITE_INFO.availability;
  });

  document.querySelectorAll('[data-site="location"]').forEach(el => {
    el.textContent = SITE_INFO.location;
  });

  document.querySelectorAll('[data-site="phone"]').forEach(el => {
    if (el.tagName === 'A') {
      el.href = `tel:${SITE_INFO.phone}`;
    }
    el.textContent = SITE_INFO.phone;
  });

  document.querySelectorAll('[data-site="email"]').forEach(el => {
    if (el.tagName === 'A') {
      el.href = `mailto:${SITE_INFO.email}`;
    }
    el.textContent = SITE_INFO.email;
  });

  document.querySelectorAll('[data-site="email-copy"]').forEach(btn => {
    btn.setAttribute('data-copy', SITE_INFO.email);
  });

  document.querySelectorAll('[data-site="github"]').forEach(el => {
    if (el.tagName === 'A') {
      el.href = SITE_INFO.githubUrl;
    }
    el.textContent = `${SITE_INFO.githubLabel} ↗`;
  });
}

// 1. Light / Dark theme toggle
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('portfolio_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeButton(btn, saved);

  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio_theme', next);
    updateThemeButton(btn, next);
  });
}

function updateThemeButton(btn, theme) {
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
    btn.setAttribute('aria-label', 'Switch to light theme');
    btn.setAttribute('title', 'Switch to light theme');
  } else {
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.setAttribute('aria-label', 'Switch to dark theme');
    btn.setAttribute('title', 'Switch to dark theme');
  }
}

// 2. Mobile menu toggle + automatic active nav link
function initMobileNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === 'project-pos.html' && href === 'projects.html')) {
      link.classList.add('active');
    }
  });

  const toggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
}

// 3. Project category filter with live count feedback
function initProjectFilter() {
  const chips = document.querySelectorAll('.filter-chip');
  const items = document.querySelectorAll('[data-cat]');
  const countEl = document.getElementById('filter-count');
  if (!chips.length || !items.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const cat = chip.getAttribute('data-filter');
      let visible = 0;

      items.forEach(item => {
        const itemCats = item.getAttribute('data-cat').split(' ');
        const match = cat === 'all' || itemCats.includes(cat);
        item.style.display = match ? '' : 'none';
        if (match) visible++;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} project${visible === 1 ? '' : 's'}`;
      }
    });
  });
}

// 4. Copy email button feedback
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      const original = btn.textContent;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value);
      }
      btn.textContent = 'Copied ✓';
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
}

// 5. Contact form validation & character constraint
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('c-name');
  const emailInput = document.getElementById('c-email');
  const msgInput = document.getElementById('c-message');
  const counter = document.getElementById('c-counter');
  const status = document.getElementById('form-status');

  if (msgInput && counter) {
    msgInput.addEventListener('input', () => {
      counter.textContent = `${msgInput.value.length} / 400`;
    });
  }

  function checkField(input, valid, errId) {
    const err = document.getElementById(errId);
    if (valid) {
      input.classList.remove('invalid');
      if (err) err.classList.remove('visible');
    } else {
      input.classList.add('invalid');
      if (err) err.classList.add('visible');
    }
    return valid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const okName = checkField(nameInput, nameInput.value.trim().length >= 2, 'err-name');
    const okEmail = checkField(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()), 'err-email');
    const okMsg = checkField(msgInput, msgInput.value.trim().length >= 10, 'err-msg');

    if (okName && okEmail && okMsg) {
      form.reset();
      if (counter) counter.textContent = '0 / 400';
      if (status) {
        status.classList.add('visible');
        setTimeout(() => status.classList.remove('visible'), 5000);
      }
    }
  });
}
