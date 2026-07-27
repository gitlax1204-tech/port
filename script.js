/**
 * PORTFOLIO SCRIPTS - SRIRAM.S
 * Handles typing animations, theme toggling, scroll reveals, skill fills, and copy functionality.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Theme Toggle (Light/Dark Mode)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  const themeIcon = themeToggle.querySelector('i');

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
  } else if (systemPrefersDark) {
    htmlElement.setAttribute('data-theme', 'dark');
    updateThemeIcon('dark');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  // ==========================================
  // 2. Typing Animation Effect (Hero)
  // ==========================================
  const typedTextSpan = document.getElementById('typed-text');
  const textArray = ["BCA Student", "Web Developer", "Python Programmer", "Firebase Enthusiast"];
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000; // Delay between words
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingSpeed + 500);
    }
  }

  // Start typing animation
  if (textArray.length) setTimeout(type, 1000);

  // ==========================================
  // 3. Navbar Scroll Class & Active Link Tracking
  // ==========================================
  const header = document.querySelector('.navbar-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scroll background effect
    if (window.scrollY > 50) {
      header.classList.add('nav-scrolled');
    } else {
      header.classList.remove('nav-scrolled');
    }

    // Active Section Tracking
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 4. Mobile Menu Toggle
  // ==========================================
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navLinksWrapper = document.querySelector('.nav-links-wrapper');

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
      mobileNavToggle.classList.toggle('active');
      navLinksWrapper.classList.toggle('active');
    });
  }

  // Close mobile nav when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavToggle) {
        mobileNavToggle.classList.remove('active');
        navLinksWrapper.classList.remove('active');
      }
    });
  });

  // ==========================================
  // 6. Intersection Observer for Scroll Reveals
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // If it's the skills section, animate progress bars
        if (entry.target.id === 'skills') {
          animateSkillBars();
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Animates the widths of the skill bars
  function animateSkillBars() {
    const progressFills = document.querySelectorAll('.skill-bar-fill');
    progressFills.forEach(fill => {
      // The CSS includes styles with width: X%, but we triggers transition from 0 width
      // By resetting and applying width after a tiny layout repaint delay
      const targetWidth = fill.style.width;
      fill.style.width = '0';
      setTimeout(() => {
        fill.style.width = targetWidth;
      }, 50);
    });
  }

  // ==========================================
  // 7. Copy to Clipboard Utility
  // ==========================================
  const copyButtons = document.querySelectorAll('.copy-btn');
  
  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        btn.classList.add('copied');
        
        // Change icon to tick momentarily
        const icon = btn.querySelector('i');
        const originalClass = icon.className;
        icon.className = 'fa-solid fa-check';
        
        setTimeout(() => {
          btn.classList.remove('copied');
          icon.className = originalClass;
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  });

  // ==========================================
  // 8. Contact Form Routing (WhatsApp & Email)
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const whatsappBtn = document.getElementById('send-whatsapp-btn');
  const emailBtn = document.getElementById('send-email-btn');

  if (contactForm && whatsappBtn && emailBtn) {
    // Shared validation function
    function getFormValues() {
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const msg = document.getElementById('form-msg').value.trim();
      
      if (!name || !email || !msg) {
        alert('Please fill out all fields (Name, Email, and Message) before sending.');
        return null;
      }
      
      return { name, email, msg };
    }

    // WhatsApp handler
    whatsappBtn.addEventListener('click', () => {
      const values = getFormValues();
      if (!values) return;

      const whatsappText = `Hello Sriram, my name is ${values.name} (${values.email}).\n\n${values.msg}`;
      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/919894239704?text=${encodedText}`;
      
      window.open(whatsappUrl, '_blank');
    });

    // Email handler (routes directly to Gmail Compose Web to avoid Outlook launching)
    emailBtn.addEventListener('click', () => {
      const values = getFormValues();
      if (!values) return;

      const emailSubject = `Portfolio Contact from ${values.name}`;
      const emailBody = `Hello Sriram,\n\n${values.msg}\n\nBest regards,\n${values.name}\nEmail: ${values.email}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=srirams3706@gmail.com&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      
      window.open(gmailUrl, '_blank');
    });
  }
});
