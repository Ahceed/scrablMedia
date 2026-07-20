

const messages = [
  "Analyzing content...",
  "Generating descriptions...",
  "Finding trending tags...",
  "Optimizing post for best output...",
  "Producing eye-catching title ideas..."
];

let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

const el = document.querySelector(".typing-text");

function typeEffect() {
  if (!el) return;

  if (!isDeleting && j <= messages[i].length) {
    currentText = messages[i].substring(0, j++);
  } else if (isDeleting && j >= 0) {
    currentText = messages[i].substring(0, j--);
  }

  el.textContent = currentText;

  if (j === messages[i].length) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (j === 0 && isDeleting) {
    isDeleting = false;
    i = (i + 1) % messages.length;
  }

  setTimeout(typeEffect, isDeleting ? 30 : 60);
}

typeEffect();

// ===== FLOATING PARTICLES INITIALIZATION =====
function initFloatingParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const particleCount = 5;
  const positions = [
    { top: '10%', left: '5%' },
    { top: '20%', right: '10%' },
    { top: '50%', left: '2%' },
    { bottom: '15%', right: '5%' },
    { bottom: '30%', left: '10%' }
  ];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle particle-leaf';
    particle.innerHTML = '<i data-lucide="leaf" style="color: #D4AF37;"></i>';
    
    Object.assign(particle.style, positions[i]);
    
    container.appendChild(particle);
  }

  // Re-initialize Lucide icons for particles
  if (window.lucide) {
    lucide.createIcons();
  }
}

// ===== SCROLL-TRIGGERED ANIMATIONS =====
function initScrollReveal() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);

  // Observe all elements with data-reveal
  document.querySelectorAll('[data-reveal]').forEach(el => {
    observer.observe(el);
  });

  // Also observe .reveal elements for backward compatibility
  document.querySelectorAll('.reveal').forEach(el => {
    if (!el.hasAttribute('data-reveal')) {
      observer.observe(el);
    }
  });
}

// ===== RIPPLE EFFECT ON BUTTONS =====
function initRippleEffect() {
  document.querySelectorAll('.cta-massive, .cta-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ===== MAGNETIC BUTTON HOVER =====
function initMagneticButtons() {
  document.querySelectorAll('.cta-massive').forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const distance = Math.sqrt(x * x + y * y);
      if (distance < 100) {
        const strength = (100 - distance) / 100;
        const moveX = x * strength * 0.15;
        const moveY = y * strength * 0.15;

        button.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
      }
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translate(0, 0) scale(1)';
    });
  });
}

// ===== ANIMATED STEP PROCESS =====
let currentStep = 1;

function initStepAnimation() {
  const window_el = document.getElementById('process-window');
  if (!window_el) return;

  // Animate through steps every 3 seconds
  setInterval(() => {
    currentStep = (currentStep % 3) + 1;
    updateStepVisuals();
  }, 3500);
}

function updateStepVisuals() {
  const cards = document.querySelectorAll('[data-step]');
  
  cards.forEach(card => {
    const step = parseInt(card.getAttribute('data-step'));
    
    if (step === 2) {
      // Step 2 (Scrabbling) - always active for typing effect
      card.classList.add('active');
    } else if (step === currentStep) {
      card.classList.add('active');
      card.style.transform = 'scale(1.02)';
      setTimeout(() => {
        card.style.transform = 'scale(1)';
      }, 300);
    } else {
      card.classList.remove('active');
    }
  });
}

// ===== FEATURE ICON ANIMATION ON SCROLL =====
function initFeatureIcons() {
  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const icon = entry.target.querySelector('.solution-icon-wrapper');
        if (icon) {
          icon.style.animation = 'float 4s ease-in-out infinite';
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.feature-item').forEach(item => {
    observer.observe(item);
  });
}

// ===== COUNTER ANIMATION ON SCROLL =====
function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  const startTime = Date.now();

  const animate = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current).toLocaleString() + '+';
      requestAnimationFrame(animate);
    } else {
      element.textContent = target.toLocaleString() + '+';
    }
  };

  animate();
}

function initCounterAnimation() {
  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        
        // Example counters from the testimonials section
        const counters = entry.target.querySelectorAll('.metric-number');
        counters.forEach(counter => {
          const targetValue = parseInt(counter.textContent.replace(/\D/g, ''));
          animateCounter(counter, targetValue);
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll('.metrics-row').forEach(row => {
    observer.observe(row);
  });
}

// ===== INITIALIZE ALL ON DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initFloatingParticles();
  initScrollReveal();
  initRippleEffect();
  initMagneticButtons();
  initStepAnimation();
  initFeatureIcons();
  initCounterAnimation();

  // Feedback Form Handler
  const feedbackForm = document.getElementById('creator-feedback-form');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const form = this;
      const container = form.closest('.feedback-form-container');

      // 1. Transition effect
      container.style.opacity = '0.5';
      container.style.transform = 'scale(0.98)';

      setTimeout(() => {
        // 2. Insert Success Content
        container.innerHTML = `
            <div class="success-message" style="text-align: center; padding: 40px 0; font-family: 'Poppins', sans-serif;">
                <div class="success-icon" style="margin-bottom: 24px;">
                    <i data-lucide="badge-check" style="width: 50px; height: 50px; color: #D4AF37; stroke-width: 2.5px;"></i>
                </div>
                <h3 style="font-weight: 700; font-size: 2rem; margin-bottom: 16px; color: #F5F5F5;">
                    We heard you, Creator<span>.</span>
                </h3>
                <p style="color: #8E8E93; line-height: 1.6; max-width: 320px; margin: 0 auto; font-size: 1rem;">
                    Your feedback is now part of the Scrabl. roadmap. Keep creating.
                </p>
                <button id="reset-feedback" class="cta-massive" style="margin-top: 32px; width: auto; padding: 14px 40px; font-size: 0.9rem;">
                    Send another
                </button>
            </div>
        `;

        // 3. Re-render Lucide icons
        if (window.lucide) {
          lucide.createIcons();
        }

        // 4. Reset logic
        document.getElementById('reset-feedback').addEventListener('click', () => {
          location.reload();
        });

        container.style.opacity = '1';
        container.style.transform = 'scale(1)';
      }, 400);
    });
  }

  // Premium Scroll Reveal Observer (backward compatibility)
  document.querySelectorAll('.reveal').forEach(el => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    observer.observe(el);
  });

  // How-to cards mousemove
  document.querySelectorAll('.how-to-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // Star rating
  document.querySelectorAll('.star-icon').forEach(star => {
    star.addEventListener('click', function() {
      const value = this.getAttribute('data-value');
      document.getElementById('rating-input').value = value;
      
      document.querySelectorAll('.star-icon').forEach(s => {
        s.classList.toggle('active', s.getAttribute('data-value') <= value);
      });
    });
  });

  // CTA Engine bubbles
  const ctaEngine = document.getElementById('cta-engine');
  if (ctaEngine) {
    ctaEngine.addEventListener('mousemove', (e) => {
      const bubbles = document.querySelectorAll('.bubble');
      const rect = ctaEngine.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      bubbles.forEach((bubble, index) => {
        const speed = (index + 1) * 0.05;
        const xOffset = (x - rect.width / 2) * speed;
        const yOffset = (y - rect.height / 2) * speed;
        
        bubble.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      });
    });
  }
});

document.getElementById('creator-feedback-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = this;
    const container = form.closest('.feedback-form-container');

    // 1. Transition effect
    container.style.opacity = '0.5';
    container.style.transform = 'scale(0.98)';

    setTimeout(() => {
        // 2. Insert Success Content with DM Sans and a working Reset Button
        container.innerHTML = `
            <div class="success-message" style="text-align: center; padding: 40px 0; font-family: 'DM Sans', sans-serif;">
                <div class="success-icon" style="margin-bottom: 24px;">
                    <i data-lucide="badge-check" style="width: 50px; height: 50px; color: var(--accent); stroke-width: 2.5px;"></i>
                </div>
                <h3 style="font-weight: 700; font-size: 2rem; margin-bottom: 16px; color: var(--text);">
                    We heard you, Creator<span>.</span>
                </h3>
                <p style="color: var(--subtext); line-height: 1.6; max-width: 320px; margin: 0 auto; font-size: 1rem;">
                    Your feedback is now part of the Scrabl. roadmap. Keep creating.
                </p>
                <button id="reset-feedback" class="cta-massive" style="margin-top: 32px; width: auto; padding: 14px 40px; font-size: 0.9rem;">
                    Send another
                </button>
            </div>
        `;

        // 3. Re-render Lucide icons for the popup
        if (window.lucide) {
            lucide.createIcons();
        }

        // 4. Reset logic (No reload needed, avoids theme-resetting)
        document.getElementById('reset-feedback').addEventListener('click', () => {
            location.reload(); // Using reload for now, but ensure your theme toggle logic is robust
        });

        container.style.opacity = '1';
        container.style.transform = 'scale(1)';
    }, 400);
});
