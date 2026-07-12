/* ==========================================================================
   MOHAMED KAMIL - PORTFOLIO INTERACTION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const header = document.querySelector('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  // --- Sticky Header State ---
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Initialize check on load

  // --- Mobile Drawer Navigation Menu ---
  const toggleMobileMenu = () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    // Prevent background scrolling when menu is open
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when nav links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // --- Active Nav Link Highlighter on Scroll ---
  const activeLinkScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-30% 0px -60% 0px' // Highlighting trigger window
  });

  sections.forEach(section => activeLinkScrollObserver.observe(section));

  // --- Reveal-on-Scroll Animations ---
  const scrollRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve to run animation only once
        scrollRevealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => scrollRevealObserver.observe(el));

  // --- Skills Progress Bars Animation Trigger ---
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillsSection = document.getElementById('skills');

  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const val = bar.getAttribute('data-percentage');
          bar.style.width = `${val}%`;
        });
        skillsObserver.unobserve(skillsSection);
      }
    });
  }, {
    threshold: 0.2
  });

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  // --- Contact Form Simulation ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      
      // Visual feedback: submitting...
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending Message...</span>`;

      // Format WhatsApp Message
      const formattedMessage = `*New Contact Form Submission*\n\n` +
                               `*Name:* ${name}\n` +
                               `*Email:* ${email}\n` +
                               `*Subject:* ${subject}\n` +
                               `*Message:* ${message}`;
      
      const whatsappUrl = `https://wa.me/94771345867?text=${encodeURIComponent(formattedMessage)}`;

      // Simulate API delay
      setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Hide form, show custom success message card
        contactForm.style.display = 'none';
        formSuccess.style.display = 'flex';
        
        // Open WhatsApp Web/App
        window.open(whatsappUrl, '_blank');
      }, 1000);
    });
  }
});
