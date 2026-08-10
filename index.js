document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ------------------------------------------------------------
  // 1. SMOOTH SCROLL FOR NAV LINKS (anchor links)
  // ------------------------------------------------------------
  const navLinks = document.querySelectorAll('.nav-links a, .hero-cta a');
  navLinks.forEach(link => {
    // Only apply to links that start with "#" (anchor links)
    if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          // Close mobile nav if needed 
        }
      });
    }
  });

  // ------------------------------------------------------------
  // 2. MOBILE NAV TOGGLE (hamburger menu for small screens)
  // ------------------------------------------------------------
  const nav = document.querySelector('.navbar');
  const navLinksContainer = document.querySelector('.nav-links');
  
  // Create hamburger button if it doesn't exist
  let hamburger = document.querySelector('.hamburger-menu');
  if (!hamburger) {
    hamburger = document.createElement('button');
    hamburger.className = 'hamburger-menu';
    hamburger.setAttribute('aria-label', 'Toggle navigation');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    hamburger.style.cssText = `
      background: transparent;
      border: none;
      font-size: 1.8rem;
      color: #1e1e2a;
      cursor: pointer;
      display: none;
      padding: 0.3rem 0.6rem;
      border-radius: 8px;
      transition: 0.2s;
    `;
    // Insert hamburger before nav-links
    const logo = document.querySelector('.logo');
    if (logo && logo.parentNode) {
      logo.parentNode.insertBefore(hamburger, navLinksContainer);
    } else {
      nav.appendChild(hamburger);
    }
  }

  // Function to toggle mobile menu
  function toggleMobileMenu() {
    const isOpen = navLinksContainer.classList.toggle('mobile-open');
    hamburger.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    // Update aria-expanded
    hamburger.setAttribute('aria-expanded', isOpen);
  }

  // Event listener for hamburger
  hamburger.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Close mobile menu when a nav link is clicked
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      if (navLinksContainer.classList.contains('mobile-open')) {
        toggleMobileMenu();
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (navLinksContainer.classList.contains('mobile-open')) {
      const isClickInside = nav.contains(e.target);
      if (!isClickInside) {
        toggleMobileMenu();
      }
    }
  });

  // ------------------------------------------------------------
  // 3. RESPONSIVE BEHAVIOR: show/hide hamburger based on width
  // ------------------------------------------------------------
  function handleResponsive() {
    const width = window.innerWidth;
    const breakpoint = 768; // adjust as needed

    if (width < breakpoint) {
      hamburger.style.display = 'block';
      // Ensure nav-links are hidden by default on mobile
      if (!navLinksContainer.classList.contains('mobile-open')) {
        navLinksContainer.style.display = 'none';
      } else {
        navLinksContainer.style.display = 'flex';
      }
    } else {
      hamburger.style.display = 'none';
      navLinksContainer.style.display = 'flex';
      navLinksContainer.classList.remove('mobile-open');
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
  }

  // Apply responsive styles
  function applyResponsiveStyles() {
    const width = window.innerWidth;
    const breakpoint = 768;
    if (width < breakpoint) {
      if (!navLinksContainer.classList.contains('mobile-open')) {
        navLinksContainer.style.display = 'none';
      } else {
        navLinksContainer.style.display = 'flex';
      }
    } else {
      navLinksContainer.style.display = 'flex';
    }
  }

  // Call on load and resize
  handleResponsive();
  window.addEventListener('resize', function() {
    handleResponsive();
  });

  // Also handle orientation change
  window.addEventListener('orientationchange', function() {
    setTimeout(handleResponsive, 300);
  });

  // Ensure nav-links have correct display when toggled
  // Override toggle to manage display properly
  const originalToggle = toggleMobileMenu;
  toggleMobileMenu = function() {
    const isOpen = navLinksContainer.classList.toggle('mobile-open');
    if (isOpen) {
      navLinksContainer.style.display = 'flex';
      hamburger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
      navLinksContainer.style.display = 'none';
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    }
    hamburger.setAttribute('aria-expanded', isOpen);
  };

  // Replace the toggle function
  hamburger.removeEventListener('click', toggleMobileMenu);
  hamburger.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Re-bind close on link click
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.removeEventListener('click', toggleMobileMenu);
    link.addEventListener('click', function() {
      if (navLinksContainer.classList.contains('mobile-open')) {
        toggleMobileMenu();
      }
    });
  });

  // ------------------------------------------------------------
  // 4. PROJECT CARD HOVER EFFECT (subtle interactive feedback)
  // ------------------------------------------------------------
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.25s ease';
    });
    card.addEventListener('mouseleave', function() {
      // optional: add a small delay for smoothness
    });
  });

  // ------------------------------------------------------------
  // 5. SKILL TAGS CLICK (copy to clipboard / show alert)
  // ------------------------------------------------------------
  const skillTags = document.querySelectorAll('.skill-tag');
  skillTags.forEach(tag => {
    tag.style.cursor = 'pointer';
    tag.addEventListener('click', function() {
      const skillName = this.textContent.trim();
      // Provide visual feedback
      const originalBg = this.style.backgroundColor;
      this.style.backgroundColor = '#c9cde6';
      this.style.transition = 'background 0.15s';
      
      // Show a small temporary message 
      const toast = document.createElement('div');
      toast.textContent = `💡 ${skillName}`;
      toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: #1e1e2a;
        color: white;
        padding: 0.7rem 1.8rem;
        border-radius: 60px;
        font-weight: 500;
        font-size: 0.9rem;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        z-index: 999;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;
      `;
      document.body.appendChild(toast);
      
      // Trigger fade in
      requestAnimationFrame(() => {
        toast.style.opacity = '1';
      });
      
      // Remove after 1.5s
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
          toast.remove();
        }, 300);
      }, 1500);
      
      // Reset background after a moment
      setTimeout(() => {
        this.style.backgroundColor = originalBg || '';
      }, 200);
    });
  });

  // ------------------------------------------------------------
  // 6. CONTACT ITEMS HOVER / COPY EMAIL 
  // ------------------------------------------------------------
  const contactItems = document.querySelectorAll('.contact-item');
  contactItems.forEach(item => {
    item.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('mailto:')) {
        e.preventDefault();
        const email = href.replace('mailto:', '');
        // Copy email to clipboard
        navigator.clipboard.writeText(email).then(() => {
          // Show feedback
          const originalText = this.innerHTML;
          this.innerHTML = `<i class="fas fa-check" style="color: #4a7a5c;"></i> Copied!`;
          setTimeout(() => {
            this.innerHTML = originalText;
          }, 1800);
        }).catch(() => {
          // Fallback: open mail client
          window.location.href = href;
        });
      }
    });
  });

  // ------------------------------------------------------------
  // 7. SCROLL-TO-TOP BUTTON (for long pages)
  // ------------------------------------------------------------
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 2.5rem;
    right: 2rem;
    background: #1e1e2a;
    color: white;
    border: none;
    border-radius: 60px;
    width: 3.5rem;
    height: 3.5rem;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s ease, background 0.2s;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  document.body.appendChild(scrollBtn);

  // Show/hide based on scroll
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(function() {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollY > 400) {
        scrollBtn.style.opacity = '1';
        scrollBtn.style.transform = 'translateY(0)';
      } else {
        scrollBtn.style.opacity = '0';
        scrollBtn.style.transform = 'translateY(20px)';
      }
    });
  });

  scrollBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ------------------------------------------------------------
  // 8. DYNAMIC YEAR IN FOOTER (optional, for freshness)
  // ------------------------------------------------------------
  const footerSpan = document.querySelector('.footer-note span:first-child');
  if (footerSpan) {
    const currentYear = new Date().getFullYear();
    footerSpan.innerHTML = footerSpan.innerHTML.replace(/\d{4}/, currentYear);
  }

  // ------------------------------------------------------------
  // 9. KEYBOARD ACCESSIBILITY: close mobile menu on ESC
  // ------------------------------------------------------------
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (navLinksContainer.classList.contains('mobile-open')) {
        toggleMobileMenu();
      }
    }
  });

  // ------------------------------------------------------------
  // 10. PROJECT LINKS - subtle "clicked" feedback
  // ------------------------------------------------------------
  const projectLinks = document.querySelectorAll('.project-link');
  projectLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // If it's a real link (not a demo placeholder), we let it go.
      // But we add a tiny visual pulse.
      this.style.transition = 'color 0.1s';
      this.style.color = '#4a4e7a';
      setTimeout(() => {
        this.style.color = '';
      }, 300);
    });
  });

  // ------------------------------------------------------------
  // 11. CONSOLE WELCOME (nice touch for devs)
  // ------------------------------------------------------------
  console.log('%c✨ Portfolio · Alex Rivera', 'font-size: 1.5rem; font-weight: bold; color: #2b2d42;');
  console.log('%c👋 Thanks for checking out the code!', 'font-size: 1rem; color: #4a4e7a;');
  console.log('%c🔧 Built with vanilla JS + CSS', 'font-size: 0.9rem; color: #6b6f9e;');

  // ------------------------------------------------------------
  // 12. INITIAL LOAD: ensure responsive state is correct
  // ------------------------------------------------------------
  setTimeout(() => {
    applyResponsiveStyles();
  }, 100);

  // Also re-apply on any resize after fonts load etc.
  let resizeTimer;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applyResponsiveStyles();
    }, 150);
  });

  // ------------------------------------------------------------
  // Helper: apply responsive styles (consolidated)
  // ------------------------------------------------------------
  function applyResponsiveStyles() {
    const width = window.innerWidth;
    const breakpoint = 768;
    if (width < breakpoint) {
      if (!navLinksContainer.classList.contains('mobile-open')) {
        navLinksContainer.style.display = 'none';
      } else {
        navLinksContainer.style.display = 'flex';
      }
    } else {
      navLinksContainer.style.display = 'flex';
    }
  }

  // Expose toggle for debugging (optional)
  window.__toggleMobile = toggleMobileMenu;

}); // end DOMContentLoaded

    
    
    (function() {
      'use strict';

      // Get the toggle button and the icon inside it
      const toggleBtn = document.getElementById('themeToggle');
      const icon = toggleBtn.querySelector('i');

      // Check localStorage for saved preference
      const storedTheme = localStorage.getItem('theme');
      // Check system preference as fallback
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

      // Determine initial theme
      let isDark = false;
      if (storedTheme === 'dark') {
        isDark = true;
      } else if (storedTheme === 'light') {
        isDark = false;
      } else {
        // No saved preference: use system preference
        isDark = prefersDark;
      }

      // Apply theme function
      function setTheme(dark) {
        if (dark) {
          document.documentElement.setAttribute('data-theme', 'dark');
          icon.className = 'fas fa-sun';
          localStorage.setItem('theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
          icon.className = 'fas fa-moon';
          localStorage.setItem('theme', 'light');
        }
        isDark = dark;
      }

      // Initial apply
      setTheme(isDark);

      // Toggle on click
      toggleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        setTheme(!isDark);
      });

      // Optional: listen for system theme changes while the page is open
      const darkModeMedia = window.matchMedia('(prefers-color-scheme: dark)');
      darkModeMedia.addEventListener('change', function(e) {
        // Only change if user hasn't manually set a preference
        if (!localStorage.getItem('theme')) {
          setTheme(e.matches);
        }
      });

      // Small console greeting
      console.log(' Dark mode !', 'font-size: 1.2rem; font-weight: bold; color: #8b8fc4;');
    })();
  
 