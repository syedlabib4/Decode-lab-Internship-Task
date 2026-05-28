/**
 * DecodeLabs Batch 2026 - Responsive Web UI State Management
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // MOBILE NAVIGATION CONTROLLER
  // ==========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('open');
      
      // Accessibility: Prevent body scrolling when mobile menu is open
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
        
        // Update active class
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  // ==========================================================================
  // THEME STATE CONTROLLER (Persistent Dark Mode)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const statusThemeBadge = document.getElementById('status-theme-badge');

  // Load from LocalStorage or default to system preference
  const currentTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // Apply Initial Theme
  setTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const targetTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(targetTheme);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update labels and badge status
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }
    if (statusThemeBadge) {
      statusThemeBadge.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
      statusThemeBadge.className = `badge ${theme === 'dark' ? 'badge-info' : ''}`;
    }
  }

  // ==========================================================================
  // COUNTER STATE CONTROLLER
  // ==========================================================================
  const counterVal = document.getElementById('counter-value');
  const counterInc = document.getElementById('counter-inc');
  const counterDec = document.getElementById('counter-dec');
  const counterReset = document.getElementById('counter-reset');

  let count = parseInt(localStorage.getItem('userCount')) || 0;
  updateCounterDisplay();

  if (counterInc && counterDec && counterReset) {
    counterInc.addEventListener('click', () => {
      count++;
      saveCount();
    });

    counterDec.addEventListener('click', () => {
      count--;
      saveCount();
    });

    counterReset.addEventListener('click', () => {
      count = 0;
      saveCount();
      showToast('Counter reset to 0');
    });
  }

  function saveCount() {
    localStorage.setItem('userCount', count);
    updateCounterDisplay();
  }

  function updateCounterDisplay() {
    if (counterVal) {
      counterVal.textContent = count;
    }
  }

  // ==========================================================================
  // ACCESSIBLE TOAST ALERT SYSTEM
  // ==========================================================================
  const toastContainer = document.getElementById('toast-container');
  const toastMsgInput = document.getElementById('toast-message');
  const triggerToastBtn = document.getElementById('trigger-toast');

  if (triggerToastBtn && toastMsgInput) {
    triggerToastBtn.addEventListener('click', () => {
      const msg = toastMsgInput.value.trim();
      if (msg) {
        showToast(msg);
        toastMsgInput.value = '';
      } else {
        showToast('Please type a notification message first!');
      }
    });

    // Support trigger on Enter key press
    toastMsgInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        triggerToastBtn.click();
      }
    });
  }

  function showToast(message) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    
    // Build toast body
    toast.innerHTML = `
      <span class="toast-text">${message}</span>
      <button class="toast-close" aria-label="Close message">&times;</button>
    `;

    toastContainer.appendChild(toast);

    // Auto dismiss after 4 seconds
    const dismissTimeout = setTimeout(() => {
      dismissToast(toast);
    }, 4000);

    // Manual close trigger
    toast.querySelector('.toast-close').addEventListener('click', () => {
      clearTimeout(dismissTimeout);
      dismissToast(toast);
    });
  }

  function dismissToast(toast) {
    toast.style.opacity = '0';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300); // matches CSS opacity transition
  }

  // ==========================================================================
  // NEWSLETTER MOCK SUBMISSION (With dynamic visual states)
  // ==========================================================================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');

  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('email');
      const email = emailInput.value.trim();

      if (email) {
        // Reset state & show sending
        newsletterStatus.textContent = 'Subscribing...';
        newsletterStatus.className = 'form-status';

        setTimeout(() => {
          newsletterStatus.textContent = `Successfully subscribed: ${email}!`;
          newsletterStatus.className = 'form-status success';
          emailInput.value = '';
          showToast('Thank you for subscribing to DecodeLabs!');
        }, 1000);
      } else {
        newsletterStatus.textContent = 'Please enter a valid email.';
        newsletterStatus.className = 'form-status error';
      }
    });
  }
});
