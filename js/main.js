document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scroll Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Navigation Toggle
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      nav.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
    
    // Close nav when clicking a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        nav.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // 3. Theme Toggle (Light / Dark Mode)
  const themeToggle = document.querySelector('.theme-toggle');
  
  // Check local storage or browser preference
  const savedTheme = localStorage.getItem('theme');
  const userPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && userPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      let newTheme = 'light';
      if (currentTheme === 'light') {
        newTheme = 'dark';
      }
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // 4. Intersection Observer for Scroll Animations
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target); // Trigger animation only once
      }
    });
  }, observerOptions);

  animateElements.forEach(element => {
    scrollObserver.observe(element);
  });

  // 5. Modals Management (Lead Capture & Exit Intent)
  const exitIntentModal = document.getElementById('exit-intent-modal');
  const consultationModal = document.getElementById('consultation-modal');
  const newsletterSuccessModal = document.getElementById('newsletter-success-modal');
  
  // Close buttons
  const modalCloseButtons = document.querySelectorAll('.modal-close, .close-modal-btn');
  modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) modal.classList.remove('open');
    });
  });

  // Close when clicking backdrop
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  });

  // Exit Intent Logic (Triggered when user mouse exits top viewport)
  let exitIntentTriggered = false;
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 20 && !exitIntentTriggered && exitIntentModal) {
      // Show exit intent modal
      exitIntentModal.classList.add('open');
      exitIntentTriggered = true;
      localStorage.setItem('exit_intent_shown', 'true');
    }
  });

  // Timed Consultation Promo (Opens after 15 seconds)
  const sessionConsultationShown = sessionStorage.getItem('consultation_promo_shown');
  if (!sessionConsultationShown && consultationModal) {
    setTimeout(() => {
      consultationModal.classList.add('open');
      sessionStorage.setItem('consultation_promo_shown', 'true');
    }, 15000);
  }

  // 6. Generic Form Validation and Success Mock
  const forms = document.querySelectorAll('.validated-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('[required]');
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--accent-clay)';
        } else {
          input.style.borderColor = 'var(--border-color)';
        }
      });

      if (isValid) {
        // Show mockup success feedback
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';

        setTimeout(() => {
          submitBtn.innerHTML = 'Submitted Successfully! ✓';
          form.reset();
          
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Close any open modals
            const openModal = form.closest('.modal');
            if (openModal) {
              openModal.classList.remove('open');
            }
          }, 2000);
        }, 1500);
      }
    });
  });

  // 7. Footer Newsletter Form Handler
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        const originalVal = emailInput.value;
        emailInput.value = 'Subscribing...';
        emailInput.disabled = true;

        setTimeout(() => {
          emailInput.disabled = false;
          emailInput.value = '';
          if (newsletterSuccessModal) {
            newsletterSuccessModal.classList.add('open');
          } else {
            alert('Thank you for subscribing to Bhumi Designs Newsletter!');
          }
        }, 1500);
      }
    });
  }
});
