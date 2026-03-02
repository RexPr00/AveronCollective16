const body = document.body;
const focusableSel = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

const toggleScrollLock = (lock) => {
  body.style.overflow = lock ? 'hidden' : '';
};

const trapFocus = (container, event) => {
  if (event.key !== 'Tab') return;
  const nodes = [...container.querySelectorAll(focusableSel)];
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

document.querySelectorAll('[data-dropdown]').forEach(drop => {
  const btn = drop.querySelector('[data-dropdown-toggle]');
  const menu = drop.querySelector('[data-dropdown-menu]');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!drop.contains(e.target)) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
});

const drawer = document.querySelector('[data-drawer]');
const drawerPanel = drawer?.querySelector('.drawer-panel');
const openBtn = document.querySelector('[data-drawer-open]');
const closeBtns = drawer?.querySelectorAll('[data-drawer-close]') || [];
const closeDrawer = () => {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  openBtn?.setAttribute('aria-expanded', 'false');
  toggleScrollLock(false);
};
openBtn?.addEventListener('click', () => {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  openBtn.setAttribute('aria-expanded', 'true');
  toggleScrollLock(true);
  drawer.querySelector('a,button')?.focus();
});
closeBtns.forEach(b => b.addEventListener('click', closeDrawer));
drawer?.addEventListener('click', e => {
  if (!drawerPanel.contains(e.target)) closeDrawer();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeDrawer();
    closePrivacy();
  }
  if (drawer.classList.contains('open')) trapFocus(drawerPanel, e);
  if (privacyModal.classList.contains('open')) trapFocus(privacyDialog, e);
});

document.querySelectorAll('[data-faq] article').forEach(item => {
  const btn = item.querySelector('button');
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-faq] article').forEach(other => {
      if (other !== item) other.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});

const privacyModal = document.querySelector('[data-privacy-modal]');
const privacyDialog = privacyModal?.querySelector('.privacy-dialog');
const openPrivacy = () => {
  privacyModal.classList.add('open');
  privacyModal.setAttribute('aria-hidden', 'false');
  toggleScrollLock(true);
  privacyModal.querySelector('[data-close-privacy]')?.focus();
};
const closePrivacy = () => {
  privacyModal.classList.remove('open');
  privacyModal.setAttribute('aria-hidden', 'true');
  if (!drawer.classList.contains('open')) toggleScrollLock(false);
};
document.querySelector('[data-open-privacy]')?.addEventListener('click', e => {
  e.preventDefault();
  openPrivacy();
});
document.querySelectorAll('[data-close-privacy]').forEach(btn => btn.addEventListener('click', closePrivacy));
privacyModal?.addEventListener('click', e => {
  if (!privacyDialog.contains(e.target)) closePrivacy();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('section .container > *').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
