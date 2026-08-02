/**
 * Antigravity - Premium Apple-Inspired Landing Page script
 * Author: Antigravity UI/UX Team
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollProgress();
  initStickyNavbar();
  initMobileMenu();
  initActiveLinkHighlight();
  initScrollReveal();
  initStatsCounters();
  initFaqAccordion();
  initButtonRipples();
  initCardSpotlightHover();
  initBackToTop();
  initLanguageSelector();
  initHeroAnimations();
  initSentenceRevealAnimations();
  initBackgroundGlowAnimations();
  initHeroParticles();
});

/* ==========================================================================
   SCROLL PROGRESS BAR
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (windowScroll / height) * 100 : 0;
    progressBar.style.width = scrolled + '%';
  });
}

/* ==========================================================================
   STICKY & SENSING NAVBAR
   ========================================================================== */
function initStickyNavbar() {
  const header = document.querySelector('.navbar-header');
  if (!header) return;

  let lastScrollTop = 0;
  const navbarHeight = header.offsetHeight;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Sticky darken background
    if (scrollTop > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Hide navbar on scroll down, show on scroll up (Apple style)
    if (scrollTop > navbarHeight + 100) {
      if (scrollTop > lastScrollTop) {
        header.classList.add('nav-hidden');
      } else {
        header.classList.remove('nav-hidden');
      }
    } else {
      header.classList.remove('nav-hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, { passive: true });
}

/* ==========================================================================
   MOBILE MENU DRAWER
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const menu = document.querySelector('.nav-menu');
  const links = document.querySelectorAll('.nav-link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
    // Lock scroll when menu is open
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   ACTIVE LINK HIGHLIGHT ON SCROLL
   ========================================================================== */
function initActiveLinkHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 200; // Offset for header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!revealElements.length) return;

  revealElements.forEach(el => {
    let xVal = 0;
    let yVal = 0;

    if (el.classList.contains('reveal-left')) {
      xVal = -30;
    } else if (el.classList.contains('reveal-right')) {
      xVal = 30;
    } else {
      yVal = 30;
    }

    // Determine stagger delay from class
    let delay = 0;
    if (el.classList.contains('reveal-delay-1')) {
      delay = 0.12;
    } else if (el.classList.contains('reveal-delay-2')) {
      delay = 0.24;
    } else if (el.classList.contains('reveal-delay-3')) {
      delay = 0.36;
    }

    // Set initial state
    gsap.set(el, {
      opacity: 0,
      x: xVal,
      y: yVal,
      scale: (xVal === 0 && yVal !== 0) ? 0.98 : 1
    });

    // Create ScrollTrigger tween
    gsap.to(el, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.65,
      delay: delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      }
    });
  });
}

/* ==========================================================================
   STATISTICS COUNTERS COUNT-UP ANIMATION
   ========================================================================== */
function initStatsCounters() {
  const counterElements = document.querySelectorAll('.stats-number');
  if (!counterElements.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // ms
    const stepTime = 20; // ms
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, stepTime);
  };

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => counterObserver.observe(el));
}

/* ==========================================================================
   FAQ ACCORDION TOGGLE
   ========================================================================== */
function initFaqAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');
  if (!faqHeaders.length) return;

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.closest('.faq-item');
      const isActive = parent.classList.contains('active');

      // Close all other accordions and set aria-expanded to false
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const btn = item.querySelector('.faq-header');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      // Toggle current accordion and update aria-expanded
      if (!isActive) {
        parent.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   BUTTON CLICK RIPPLE EFFECT
   ========================================================================== */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Find coordinates relative to the button
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Append to button
      this.appendChild(ripple);

      // Remove after animation completes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* ==========================================================================
   INTERACTIVE Spotlight/Glowing HOVER EFFECT FOR CARDS
   ========================================================================== */
function initCardSpotlightHover() {
  const cards = document.querySelectorAll('.product-card, .feature-card, .testimonial-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside element
      const y = e.clientY - rect.top;  // y position inside element

      // Create a spotlight glow center
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // Update background with light orange spotlight tracking
      card.style.backgroundImage = `radial-gradient(circle 250px at ${x}px ${y}px, rgba(255, 122, 61, 0.10), transparent 80%)`;
      card.style.borderColor = `rgba(255, 122, 61, 0.35)`;
    });

    card.addEventListener('mouseleave', () => {
      // Restore default gradients/borders smoothly
      card.style.backgroundImage = '';
      card.style.borderColor = '';
    });
  });
}

/* ==========================================================================
   BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   FOOTER LANGUAGE SELECTOR
   ========================================================================== */
function initLanguageSelector() {
  const btn = document.querySelector('.lang-selector-btn');
  const dropdown = document.querySelector('.lang-dropdown-menu');
  const options = document.querySelectorAll('.lang-option');
  const currentLangText = document.querySelector('.lang-selector-btn span');

  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });

  options.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = opt.textContent.trim();
      currentLangText.textContent = lang;
      dropdown.classList.remove('active');
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    dropdown.classList.remove('active');
  });
}

/* ==========================================================================
   TESTIMONIAL AUTO SLIDER
   ========================================================================== */
window.addEventListener('load', () => {
  initTestimonialsSlider();
});

function initTestimonialsSlider() {
  const track = document.querySelector('.testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const paginationContainer = document.querySelector('.slider-pagination');

  if (!track || !cards.length) return;

  let currentIndex = 0;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let isDragging = false;
  let animationID = 0;
  let autoPlayInterval;

  // Create Pagination Dots
  cards.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('pagination-dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      clearInterval(autoPlayInterval);
      scrollToIndex(idx);
      startAutoPlay();
    });
    paginationContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.pagination-dot');

  // Handle Resize and Positioning
  function getCardWidth() {
    return cards[0].offsetWidth + parseInt(window.getComputedStyle(track).gap || '0', 10);
  }

  function scrollToIndex(index) {
    if (index < 0) index = 0;
    if (index >= cards.length) index = cards.length - 1;
    currentIndex = index;
    
    // Calculate scroll offset based on display mode
    const cardWidth = getCardWidth();
    currentTranslate = -currentIndex * cardWidth;
    prevTranslate = currentTranslate;
    
    track.style.transform = `translateX(${currentTranslate}px)`;
    
    // Update pagination
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
    }
  }

  // Auto Slider
  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      // Check screen width - auto slider is especially for mobile and smaller screens
      const isMobile = window.innerWidth <= 768;
      const isTablet = window.innerWidth <= 991;
      
      let maxIndex = cards.length - 1;
      if (!isMobile) {
        if (!isTablet) {
          maxIndex = cards.length - 3; // 3 visible cards on desktop
        } else {
          maxIndex = cards.length - 2; // 2 visible cards on tablet
        }
      }
      
      if (maxIndex < 0) maxIndex = 0;
      
      let nextIndex = currentIndex + 1;
      if (nextIndex > maxIndex) {
        nextIndex = 0;
      }
      scrollToIndex(nextIndex);
    }, 4500);
  }

  // Touch & Drag events for swipe
  track.addEventListener('touchstart', touchStart);
  track.addEventListener('touchend', touchEnd);
  track.addEventListener('touchmove', touchMove);
  
  track.addEventListener('mousedown', dragStart);
  track.addEventListener('mouseup', dragEnd);
  track.addEventListener('mouseleave', dragEnd);
  track.addEventListener('mousemove', dragMove);

  function dragStart(e) {
    clearInterval(autoPlayInterval);
    isDragging = true;
    startX = e.clientX;
    track.style.transition = 'none';
  }

  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    
    const movedBy = currentTranslate - prevTranslate;
    const cardWidth = getCardWidth();
    
    if (movedBy < -cardWidth / 4) {
      scrollToIndex(currentIndex + 1);
    } else if (movedBy > cardWidth / 4) {
      scrollToIndex(currentIndex - 1);
    } else {
      scrollToIndex(currentIndex);
    }
    
    startAutoPlay();
  }

  function dragMove(e) {
    if (!isDragging) return;
    const currentX = e.clientX;
    const diff = currentX - startX;
    currentTranslate = prevTranslate + diff;
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  function touchStart(e) {
    clearInterval(autoPlayInterval);
    isDragging = true;
    startX = e.touches[0].clientX;
    track.style.transition = 'none';
  }

  function touchEnd() {
    isDragging = false;
    track.style.transition = '';
    const movedBy = currentTranslate - prevTranslate;
    const cardWidth = getCardWidth();
    
    if (movedBy < -cardWidth / 4) {
      scrollToIndex(currentIndex + 1);
    } else if (movedBy > cardWidth / 4) {
      scrollToIndex(currentIndex - 1);
    } else {
      scrollToIndex(currentIndex);
    }
    
    startAutoPlay();
  }

  function touchMove(e) {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX;
    currentTranslate = prevTranslate + diff;
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  // Listen for window resize to adjust widths
  window.addEventListener('resize', () => {
    scrollToIndex(currentIndex);
  });

  // Start auto play initially
  startAutoPlay();
}

/* ==========================================================================
   HERO 3D MODEL & GSAP ANIMATIONS
   ========================================================================== */
function initHeroAnimations() {
  const modelViewer = document.querySelector('#iphone-3d-model');
  
  // 1. Initial State configuration to prevent FOUC (without setting y translation on parents to avoid overlapping offsets)
  gsap.set(['.hero-label', '.hero-btn-group .btn-primary', '.hero-btn-group .btn-secondary'], {
    opacity: 0,
    y: 15
  });
  gsap.set(['.hero-title', '.hero-desc'], {
    opacity: 0
  });
  gsap.set('.hero-device-wrapper', {
    opacity: 0
  });

  // 2. Timeline for Hero load in sequence (paused, triggered by preloader callback)
  heroTimeline = gsap.timeline({ paused: true });

  // Split Hero title and description into words immediately for a premium stagger
  const heroTitle = document.querySelector('.hero-title');
  const heroDesc = document.querySelector('.hero-desc');
  splitTextIntoWords(heroTitle);
  splitTextIntoWords(heroDesc);

  // Set parent element opacities to 1 so the split words can be visible
  gsap.set([heroTitle, heroDesc], { opacity: 1, y: 0 });

  const titleWords = heroTitle ? heroTitle.querySelectorAll('.reveal-word') : [];
  const descWords = heroDesc ? heroDesc.querySelectorAll('.reveal-word') : [];

  heroTimeline
    .to('.hero-label', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out'
    })
    .to(titleWords, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.6,
      stagger: 0.03,
      ease: 'power2.out'
    }, '-=0.45')
    .to(descWords, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.6,
      stagger: 0.015,
      ease: 'power2.out'
    }, '-=0.45')
    .to(['.hero-btn-group .btn-primary', '.hero-btn-group .btn-secondary'], {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out'
    }, '-=0.45')
    .to('.hero-device-wrapper', {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.6');

  // 3. Model Viewer entrance and continuous float loop
  if (modelViewer) {
    const handleModelLoad = () => {
      // Animate camera orbit from -45deg to 0deg (model rotates slightly on page load)
      const orbitObj = { theta: -45, phi: 75, radius: 100 };
      gsap.to(orbitObj, {
        theta: 0,
        duration: 2.0,
        ease: 'power2.out',
        onUpdate: () => {
          modelViewer.cameraOrbit = `${orbitObj.theta}deg ${orbitObj.phi}deg ${orbitObj.radius}%`;
        }
      });

      // Continuous gentle floating animation using GSAP (floating up and down)
      gsap.to(modelViewer, {
        y: -15,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.2
      });

      // Pulse the hero model glow behind the phone
      gsap.to('.hero-model-glow', {
        scale: 1.12,
        opacity: 0.85,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    };

    if (modelViewer.loaded) {
      handleModelLoad();
    } else {
      modelViewer.addEventListener('load', handleModelLoad);
    }
  }
}

/* Organic slow background glow drifting & breathing animation */
function initBackgroundGlowAnimations() {
  gsap.to('.glow-circle-1', {
    x: '50px',
    y: '-40px',
    scale: 1.15,
    opacity: 0.35,
    duration: 15,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
  });

  gsap.to('.glow-circle-2', {
    x: '-60px',
    y: '30px',
    scale: 1.25,
    opacity: 0.22,
    duration: 18,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
  });

  gsap.to('.glow-circle-3', {
    x: '40px',
    y: '50px',
    scale: 1.1,
    opacity: 0.28,
    duration: 20,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
  });
}

/* ==========================================================================
   PREMIUM HERO PARTICLES BACKGROUND (Canvas-based)
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('hero-particles');
  const heroSection = document.getElementById('home');
  if (!canvas || !heroSection) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId = null;
  let width = 0;
  let height = 0;
  let isMobile = false;

  // Mouse Parallax variables
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;
  const maxParallax = 12; // Maximum offset in px
  const lerpSpeed = 0.05; // Smooth interpolation factor

  // Setup sizing and high-DPI scaling (Retina support)
  function resizeCanvas() {
    isMobile = window.innerWidth < 768;
    const rect = heroSection.getBoundingClientRect();
    width = rect.width;
    height = rect.height;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    initParticles();
  }

  // Particle creator helper
  function createParticle() {
    const isOrange = Math.random() < 0.10; // ~10% orange accent particles, 90% white
    const size = 1 + Math.random() * 2; // Tiny dots (1-3px)
    return {
      baseX: Math.random() * width,
      baseY: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.03, // Extremely slow drift (almost unnoticeable)
      vy: (Math.random() - 0.5) * 0.03,
      size: size,
      baseOpacity: 0.10 + Math.random() * 0.10, // Opacity between 10% and 20%
      twinklePhase: Math.random() * Math.PI * 2, // Random initial phase
      twinkleSpeed: 0.004 + Math.random() * 0.012, // Slow breathing timing
      color: isOrange ? '255, 122, 61' : '255, 255, 255' // Accent orange vs White
    };
  }

  function initParticles() {
    particles = [];
    const count = isMobile ? 35 : 80; // Reduced count automatically on mobile
    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  }

  // Handle cursor parallax input globally
  function handleMouseMove(e) {
    // Normalize coordinates relative to window center (-1 to 1)
    targetMouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    targetMouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  }

  window.addEventListener('mousemove', handleMouseMove, { passive: true });

  // Animation rendering frame
  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Easing the mouse movement parallax offsets
    currentMouseX += (targetMouseX - currentMouseX) * lerpSpeed;
    currentMouseY += (targetMouseY - currentMouseY) * lerpSpeed;

    const len = particles.length;
    for (let i = 0; i < len; i++) {
      const p = particles[i];

      // Update position with slow drift velocity
      p.baseX += p.vx;
      p.baseY += p.vy;

      // Wrap around canvas edges
      if (p.baseX < 0) p.baseX = width;
      else if (p.baseX > width) p.baseX = 0;

      if (p.baseY < 0) p.baseY = height;
      else if (p.baseY > height) p.baseY = 0;

      // Depth based parallax displacement (larger = closer, moves more)
      const depth = p.size / 3.0; 
      const px = currentMouseX * maxParallax * depth;
      const py = currentMouseY * maxParallax * depth;

      const finalX = p.baseX + px;
      const finalY = p.baseY + py;

      // Organic twinkling via sinusoidal modulation of base opacity
      p.twinklePhase += p.twinkleSpeed;
      const twinkleFactor = 0.6 + 0.4 * Math.sin(p.twinklePhase);
      const opacity = p.baseOpacity * twinkleFactor;

      ctx.beginPath();
      ctx.arc(finalX, finalY, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${opacity})`;
      ctx.fill();
    }

    animationId = requestAnimationFrame(draw);
  }

  // Optimization: Pause animation loop when Hero is scrolled off-screen
  let isAnimating = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!isAnimating) {
          isAnimating = true;
          draw();
        }
      } else {
        if (isAnimating) {
          cancelAnimationFrame(animationId);
          isAnimating = false;
        }
      }
    });
  }, { threshold: 0.01 });

  // Handle window resizing and retina scaling
  window.addEventListener('resize', resizeCanvas, { passive: true });
  resizeCanvas();

  observer.observe(heroSection);
}

/* ==========================================================================
   PREMIUM LIQUID GLASS PRELOADER LOGIC
   ========================================================================== */
let heroTimeline;

function initPreloader() {
  document.body.style.overflow = 'hidden';
  
  const progressText = document.querySelector('.preloader-progress');
  const ringProgress = document.querySelector('.loading-ring-progress');
  const preloader = document.getElementById('preloader');
  
  if (!progressText || !ringProgress || !preloader) {
    document.body.style.overflow = '';
    return;
  }
  
  let currentProgress = 0;
  const duration = 2500;
  const intervalTime = 25;
  const step = 100 / (duration / intervalTime);
  
  const timer = setInterval(() => {
    currentProgress += step;
    if (currentProgress >= 100) {
      currentProgress = 100;
      clearInterval(timer);
      
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => {
          preloader.style.display = 'none';
          document.body.style.overflow = '';
          
          if (heroTimeline) {
            heroTimeline.play();
          }
        }
      });
    }
    
    progressText.innerText = Math.round(currentProgress) + '%';
    
    const offset = 283 - (283 * currentProgress) / 100;
    ringProgress.style.strokeDashoffset = offset;
  }, intervalTime);
}

/* ==========================================================================
   GSAP SENTENCE REVEAL ANIMATIONS (WORD-BY-WORD)
   ========================================================================== */
function splitTextIntoWords(element) {
  if (!element) return;
  
  // Guard: If the element is already split, do not split it again to avoid duplication
  if (element.querySelector('.reveal-word')) {
    return;
  }
  
  const html = element.innerHTML.trim();
  const tempHtml = html.replace(/<br\s*\/?>/gi, ' [br] ');
  const tokens = tempHtml.split(/\s+/);
  const result = tokens.map(token => {
    if (token === '[br]') {
      return '<br>';
    }
    return `<span class="reveal-word" style="display: inline-block; opacity: 0; filter: blur(4px); transform: translateY(12px); will-change: transform, opacity, filter;">${token}</span>`;
  }).join(' ');
  element.innerHTML = result;
}

function initSentenceRevealAnimations() {
  const targets = [
    { el: document.querySelector('#products .section-title'), trigger: '#products', delay: 0 },
    { el: document.querySelector('#products .section-subtitle'), trigger: '#products', delay: 0.1 },
    { el: document.querySelector('#features .section-title'), trigger: '#features', delay: 0 },
    { el: document.querySelector('#features .section-subtitle'), trigger: '#features', delay: 0.1 },
    { el: document.querySelector('#gallery .section-title'), trigger: '#gallery', delay: 0 },
    { el: document.querySelector('#gallery .section-subtitle'), trigger: '#gallery', delay: 0.1 },
    { el: document.querySelector('#reviews .section-title'), trigger: '#reviews', delay: 0 },
    { el: document.querySelector('#reviews .section-subtitle'), trigger: '#reviews', delay: 0.1 },
    { el: document.querySelector('#faq .section-title'), trigger: '#faq', delay: 0 },
    { el: document.querySelector('#faq .section-subtitle'), trigger: '#faq', delay: 0.1 },
    { el: document.querySelector('.cta-title'), trigger: '.cta-section', delay: 0 }
  ];

  targets.forEach(item => {
    if (!item.el) return;
    
    splitTextIntoWords(item.el);
    
    // Ensure parent containers have full visibility and zero offset so children words flow correctly
    gsap.set(item.el, { opacity: 1, y: 0 });

    const words = item.el.querySelectorAll('.reveal-word');
    if (words.length === 0) return;

    gsap.to(words, {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.5,
      stagger: 0.02,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item.trigger,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      },
      delay: item.delay
    });
  });
}
