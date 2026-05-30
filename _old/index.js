// ===================================
// MODERN PORTFOLIO JAVASCRIPT
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

// ===================================
// MAIN INITIALIZATION
// ===================================
function initializeApp() {
  initMobileMenu();
  initScrollAnimations();
  initNavbarScroll();
  initFormValidation();
  initSmoothScroll();
  initParallaxEffects();
  hideLoader();
}

// ===================================
// HAMBURGER MENU
// ===================================
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (!hamburger || !navMenu) return;

  // Create hamburger spans if they don't exist
  if (hamburger.children.length === 0) {
    hamburger.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
  }

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking on a nav link
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');

        // Add staggered animation for children
        const children = entry.target.children;
        Array.from(children).forEach((child, index) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, index * 100);
        });
      }
    });
  }, observerOptions);

  // Observe elements
  const elementsToAnimate = document.querySelectorAll(`
    .aboutme,
    .experience,
    .education,
    .projects,
    .contact,
    .project,
    .contact2,
    .project1,
    .reviewcard,
    .text-box
  `);

  elementsToAnimate.forEach(el => {
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow on scroll
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

// ===================================
// FORM VALIDATION
// ===================================
function initFormValidation() {
  const form = document.getElementById('waterform');
  if (!form) return;

  const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');

  // Add focus/blur effects
  inputs.forEach(input => {
    const formGroup = input.closest('.formgroup');
    if (!formGroup) return;

    input.addEventListener('focus', () => {
      formGroup.classList.add('formgroup-active');
      formGroup.classList.remove('formgroup-error');
    });

    input.addEventListener('blur', () => {
      formGroup.classList.remove('formgroup-active');

      // Validate on blur
      if (input.value.trim() === '' && input.hasAttribute('required')) {
        formGroup.classList.add('formgroup-error');
      }
    });

    // Real-time validation
    input.addEventListener('input', () => {
      if (input.value.trim() !== '') {
        formGroup.classList.remove('formgroup-error');
      }
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    // Validate name
    if (nameInput && nameInput.value.trim() === '') {
      document.getElementById('name-form')?.classList.add('formgroup-error');
      isValid = false;
    }

    // Validate email
    if (emailInput) {
      const emailValue = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailValue === '' || !emailRegex.test(emailValue)) {
        document.getElementById('email-form')?.classList.add('formgroup-error');
        isValid = false;
      }
    }

    if (isValid) {
      // Show success message
      showNotification('Message sent successfully!', 'success');
      form.reset();
    } else {
      showNotification('Please fill in all required fields correctly.', 'error');
    }
  });
}

// ===================================
// SMOOTH SCROLL
// ===================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      // Only handle internal links
      if (href && href.length > 1) {
        const target = document.querySelector(href);

        if (target) {
          e.preventDefault();
          const offsetTop = target.offsetTop - 80; // Account for fixed navbar

          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// ===================================
// PARALLAX EFFECTS
// ===================================
function initParallaxEffects() {
  const heroImage = document.querySelector('.imagecontainer img');

  if (heroImage) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;

      // Only apply parallax in the hero section
      if (scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
      }
    });
  }
}

// ===================================
// LOADING ANIMATION
// ===================================
function hideLoader() {
  // Create loader if it doesn't exist
  let loader = document.querySelector('.loading-wrapper');

  if (!loader) {
    loader = document.createElement('div');
    loader.className = 'loading-wrapper';
    loader.innerHTML = '<div class="loader"></div>';
    document.body.prepend(loader);
  }

  // Hide loader after page loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => {
        loader.remove();
      }, 500);
    }, 500);
  });
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    border-radius: 10px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// ===================================
// TYPING EFFECT (Optional Enhancement)
// ===================================
function initTypingEffect() {
  const typewriterElement = document.querySelector('.introcontainer h2');
  if (!typewriterElement) return;

  const originalText = typewriterElement.textContent;
  typewriterElement.textContent = '';

  let charIndex = 0;

  function type() {
    if (charIndex < originalText.length) {
      typewriterElement.textContent += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    }
  }

  setTimeout(type, 1000);
}

// ===================================
// CURSOR EFFECT (Optional Enhancement)
// ===================================
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #3b82f6;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease;
    display: none;
  `;

  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  // Scale cursor on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.background = 'rgba(59, 130, 246, 0.2)';
    });

    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.background = 'transparent';
    });
  });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function for scroll events
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===================================
// ADDITIONAL ANIMATIONS
// ===================================
// Add CSS for additional animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }

  .scroll-reveal {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.8s ease-out;
  }

  .scroll-reveal.active {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

// ===================================
// EXPORT FOR TESTING (Optional)
// ===================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initializeApp,
    initMobileMenu,
    initScrollAnimations,
    initFormValidation,
    showNotification
  };
}
