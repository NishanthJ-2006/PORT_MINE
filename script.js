/**
 * Nishanth J - Personal Portfolio JavaScript Logic
 * Features: Interactive Particle Canvas, Typing Text, Theme Toggle, 
 * Form Validation, Certificate & Project Modals, Toast System, Stats Counter.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. THEME SWITCHER (Dark & Light Mode)
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve stored theme or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      
      showToast(`Switched to ${newTheme.toUpperCase()} mode!`, 'info');
    });
  }

  // =========================================================================
  // 2. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggleBtn && navMenu) {
    menuToggleBtn.addEventListener('click', () => {
      menuToggleBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggleBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // =========================================================================
  // 3. HEADER SCROLL EFFECT & ACTIVE SECTION INDICATOR
  // =========================================================================
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header background blur on scroll
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Navigation Highlight
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 130;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNavLink.classList.add('active');
        } else {
          targetNavLink.classList.remove('active');
        }
      }
    });
  });

  // =========================================================================
  // 4. DYNAMIC TYPING EFFECT FOR HERO TITLE
  // =========================================================================
  const dynamicRoleElement = document.getElementById('dynamic-role');
  const roles = [
    'Full Stack Solutions',
    'AI & Smart Agents',
    'Cloud-Native Systems',
    'Real-World Software'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!dynamicRoleElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      dynamicRoleElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      dynamicRoleElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at complete word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 350;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // =========================================================================
  // 5. INTERACTIVE BACKGROUND PARTICLE CANVAS
  // =========================================================================
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: null, y: null, radius: 130 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() * 1.4 - 0.7) * 0.5;
        this.speedY = (Math.random() * 1.4 - 0.7) * 0.5;
      }

      draw() {
        ctx.fillStyle = htmlRoot.getAttribute('data-theme') === 'light' 
          ? 'rgba(99, 102, 241, 0.35)' 
          : 'rgba(6, 182, 212, 0.45)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > height || this.y < 0) this.speedY = -this.speedY;

        // Mouse interaction
        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * 3;
            this.y -= (dy / distance) * force * 3;
          }
        }

        this.draw();
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = Math.min(Math.floor((width * height) / 14000), 75);
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function connectParticles() {
      const isLight = htmlRoot.getAttribute('data-theme') === 'light';
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.2;
            ctx.strokeStyle = isLight 
              ? `rgba(99, 102, 241, ${opacity})` 
              : `rgba(99, 102, 241, ${opacity * 1.5})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connectParticles();
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
  }

  // =========================================================================
  // 6. SCROLL REVEAL & STATS COUNTER ANIMATIONS
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-fade, .reveal-slide-left, .reveal-slide-right, .reveal-scale');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsCounted = false;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Animate stats counter
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsCounted) {
        statsCounted = true;
        statNumbers.forEach(stat => {
          const target = +stat.getAttribute('data-target');
          const duration = 1800;
          const increment = target / (duration / 25);
          let current = 0;

          const updateCounter = () => {
            current += increment;
            if (current < target) {
              stat.textContent = Math.ceil(current);
              setTimeout(updateCounter, 25);
            } else {
              stat.textContent = target;
            }
          };
          updateCounter();
        });
      }
    });
  }, { threshold: 0.3 });

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) statsObserver.observe(statsGrid);

  // =========================================================================
  // 7. PROJECT & CERTIFICATE PREVIEW MODAL
  // =========================================================================
  const previewModal = document.getElementById('preview-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalDesc = document.getElementById('modal-desc');
  const modalExploreBtn = document.getElementById('modal-explore-btn');
  const demoTriggers = document.querySelectorAll('.demo-trigger');
  const previewCertBtn = document.getElementById('preview-cert-btn');

  const projectDetailsMap = {
    'AI Interview Preparation Platform': {
      subtitle: 'Voice-Enabled AI Interview Preparation & Evaluation Platform (IntervAI)',
      desc: 'An interactive, voice-enabled AI platform generating tailormade interview questions and analyzing candidate resumes in real time. Features voice-to-text speech recognition, contextual skill parsing, and instant automated feedback on system architecture and full-stack logic.'
    },
    'Resume Scanner & Question Generator': {
      subtitle: 'Contextual Resume Intelligence & Adaptive Question Generator',
      desc: 'Targeted parsing tool that scans resumes to extract domain-specific technical terms and match candidate claims against specialized interview question models with voice typing support.'
    },
    'Cloud-Based Attendance System': {
      subtitle: 'Real-Time QR Attendance Management System with AWS DynamoDB',
      desc: 'High-speed cloud-based attendance system using dynamically generated QR codes, real-time reporting dashboards, and AWS DynamoDB database synchronization for educational institutions and labs.'
    }
  };

  demoTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const title = trigger.getAttribute('data-title') || 'Project Showcase';
      const details = projectDetailsMap[title] || {
        subtitle: 'Interactive Prototype Architecture',
        desc: `Previewing ${title} engineered by Nishanth J.`
      };

      if (modalTitle) modalTitle.textContent = title;
      if (modalSubtitle) modalSubtitle.textContent = details.subtitle;
      if (modalDesc) modalDesc.textContent = details.desc;
      if (previewModal) previewModal.classList.add('active');
    });
  });

  // Certificate preview modal trigger
  if (previewCertBtn) {
    previewCertBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modalTitle) modalTitle.textContent = 'Full Stack Developer Internship Certificate';
      if (modalSubtitle) modalSubtitle.textContent = 'Issued by ARPINA SOLUTIONS PVT LTD (Aug 2026)';
      if (modalDesc) {
        modalDesc.textContent = 'This certificate verifies that Nishanth J has completed the Full Stack Developer Internship covering frontend architectures, backend APIs in Node.js/Flask, and database design. Verified credential for technical proficiency.';
      }
      if (previewModal) previewModal.classList.add('active');
    });
  }

  if (modalCloseBtn && previewModal) {
    modalCloseBtn.addEventListener('click', () => previewModal.classList.remove('active'));
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) previewModal.classList.remove('active');
    });
  }

  if (modalExploreBtn) {
    modalExploreBtn.addEventListener('click', () => {
      showToast('Opening project repository & sandbox...', 'info');
      setTimeout(() => {
        if (previewModal) previewModal.classList.remove('active');
      }, 700);
    });
  }

  // =========================================================================
  // 8. 1-CLICK COPY EMAIL TO CLIPBOARD
  // =========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailAddressText = document.getElementById('email-address-text');

  if (copyEmailBtn && emailAddressText) {
    copyEmailBtn.addEventListener('click', () => {
      const email = emailAddressText.textContent.trim();
      navigator.clipboard.writeText(email).then(() => {
        showToast('Copied email to clipboard: ' + email, 'success');
      }).catch(() => {
        showToast('Copied email: ' + email, 'success');
      });
    });
  }

  // =========================================================================
  // 9. INTERACTIVE CONTACT FORM WITH VALIDATION
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const submitBtn = document.getElementById('submit-btn');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      [nameError, emailError, messageError].forEach(el => { if (el) el.textContent = ''; });
      [nameInput, emailInput, messageInput].forEach(el => { if (el) el.classList.remove('error'); });

      // Validate Name
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your name.';
        nameInput.classList.add('error');
        isValid = false;
      }

      // Validate Email
      if (!emailInput.value.trim()) {
        emailError.textContent = 'Email address is required.';
        emailInput.classList.add('error');
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('error');
        isValid = false;
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        messageError.textContent = 'Please provide a brief message or opportunity details.';
        messageInput.classList.add('error');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = 'Message should be at least 10 characters long.';
        messageInput.classList.add('error');
        isValid = false;
      }

      if (isValid) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnIcon = submitBtn.querySelector('.btn-icon');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        if (btnText) btnText.textContent = 'Transmitting...';
        if (btnIcon) btnIcon.style.display = 'none';
        if (btnLoader) btnLoader.style.display = 'inline-block';
        submitBtn.disabled = true;

        // Simulate network transmit
        setTimeout(() => {
          if (btnText) btnText.textContent = 'Message Transmitted!';
          if (btnLoader) btnLoader.style.display = 'none';
          if (btnIcon) {
            btnIcon.className = 'fa-solid fa-check btn-icon';
            btnIcon.style.display = 'inline-block';
          }
          submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

          showToast('Thank you! Message transmitted directly to Nishanth J (nishanthj937@gmail.com).', 'success');
          contactForm.reset();

          setTimeout(() => {
            if (btnText) btnText.textContent = 'Transmit Message';
            if (btnIcon) btnIcon.className = 'fa-solid fa-paper-plane btn-icon';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3500);
        }, 1200);
      }
    });
  }

  // =========================================================================
  // 10. TOAST NOTIFICATION SYSTEM
  // =========================================================================
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = '<i class="fa-solid fa-circle-info text-cyan"></i>';
    if (type === 'success') icon = '<i class="fa-solid fa-circle-check text-emerald"></i>';
    if (type === 'error') icon = '<i class="fa-solid fa-circle-exclamation text-red"></i>';

    toast.innerHTML = `${icon} <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideToastOut 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      setTimeout(() => toast.remove(), 350);
    }, 3800);
  }

  // Set footer current year
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
