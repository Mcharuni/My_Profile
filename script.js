/* ==========================================================================
   METTEM CHARUNI - PORTFOLIO INTERACTIVE JAVASCRIPT
   Clean, Vanilla JS with modular functions, zero dependencies.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all core modules
    initPreloader();
    initThemeToggle();
    initNavigation();
    initTypingEffect();
    initParticleBackground();
    initScrollReveal();
    initStatCounters();
    initSkillProgressBars();
    initTiltEffects();
    initCursorGlow();
    initContactForm();
    initBackToTop();
    initDynamicYear();
});

/* --------------------------------------------------------------------------
   1. Preloader Fade-out
   -------------------------------------------------------------------------- */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
        }, 600);
    });

    // Fallback hide preloader if load event takes too long
    setTimeout(() => {
        if (!preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
        }
    }, 2500);
}

/* --------------------------------------------------------------------------
   2. Dark / Light Theme Switching
   -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    if (!themeBtn || !themeIcon) return;

    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('mc_portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('mc_portfolio_theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-moon';
        } else {
            themeIcon.className = 'fa-solid fa-sun';
        }
    }
}

/* --------------------------------------------------------------------------
   3. Navigation, Hamburger Menu & ScrollSpy
   -------------------------------------------------------------------------- */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Sticky Navbar & Active Section Highlighting on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // ScrollSpy logic
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('active');
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', !isOpen);
        });

        // Close mobile nav when clicking any nav link
        links.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', false);
            });
        });
    }
}

/* --------------------------------------------------------------------------
   4. Typing Animation Effect
   -------------------------------------------------------------------------- */
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const roles = [
        'Aspiring Data Scientist',
        'Data Analytics Enthusiast',
        'Problem Solver',
        'Technology Enthusiast'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of phrase
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* --------------------------------------------------------------------------
   5. Interactive Particle Canvas Background
   -------------------------------------------------------------------------- */
function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(width / 15), 60);

    let mouse = {
        x: null,
        y: null,
        radius: 120
    };

    window.addEventListener('resize', () => {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
        createParticles();
    });

    window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
            this.baseAlpha = Math.random() * 0.5 + 0.2;
        }

        draw() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? `rgba(0, 242, 254, ${this.baseAlpha})` : `rgba(0, 150, 199, ${this.baseAlpha})`;
            ctx.fill();
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // Interactive mouse repelling / connection
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouse.radius) {
                    const angle = Math.atan2(dy, dx);
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= Math.cos(angle) * force * 2;
                    this.y -= Math.sin(angle) * force * 2;
                }
            }
        }
    }

    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 130) {
                    const opacity = (1 - distance / 130) * 0.25;
                    ctx.beginPath();
                    ctx.strokeStyle = isDark ? `rgba(0, 242, 254, ${opacity})` : `rgba(0, 150, 199, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        connectParticles();
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
}

/* --------------------------------------------------------------------------
   6. Scroll Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(element => {
        revealObserver.observe(element);
    });
}

/* --------------------------------------------------------------------------
   7. Stat Counters Animation
   -------------------------------------------------------------------------- */
function initStatCounters() {
    const statCards = document.querySelectorAll('.stat-card');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                const statNumbers = document.querySelectorAll('.stat-number');

                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-target'));
                    const decimals = parseInt(stat.getAttribute('data-decimals')) || 0;
                    const duration = 1500; // ms
                    const startTime = performance.now();

                    function updateCount(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // Ease out cubic
                        const currentVal = target * (1 - Math.pow(1 - progress, 3));
                        
                        stat.textContent = currentVal.toFixed(decimals);

                        if (progress < 1) {
                            requestAnimationFrame(updateCount);
                        } else {
                            stat.textContent = target.toFixed(decimals);
                        }
                    }

                    requestAnimationFrame(updateCount);
                });
            }
        });
    }, { threshold: 0.3 });

    if (statCards.length > 0) {
        observer.observe(statCards[0]);
    }
}

/* --------------------------------------------------------------------------
   8. Skill Progress Bars Animation
   -------------------------------------------------------------------------- */
function initSkillProgressBars() {
    const skillCategoryCards = document.querySelectorAll('.skill-category-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress;
                });
            }
        });
    }, { threshold: 0.2 });

    skillCategoryCards.forEach(card => observer.observe(card));
}

/* --------------------------------------------------------------------------
   9. Glass Card 3D Tilt Micro-Interaction
   -------------------------------------------------------------------------- */
function initTiltEffects() {
    const tiltCards = document.querySelectorAll('.glass-card, .profile-card');

    tiltCards.forEach(card => {
        const isWideSpotlight = card.classList.contains('capstone-spotlight');
        const maxTilt = isWideSpotlight ? 0.9 : 1.8;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

            const rotateX = (-ny * maxTilt).toFixed(2);
            const rotateY = (nx * maxTilt).toFixed(2);

            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

/* --------------------------------------------------------------------------
   10. Custom Cursor Glow Follower
   -------------------------------------------------------------------------- */
function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;

    // Hide glow on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        glow.style.display = 'none';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    });
}

/* --------------------------------------------------------------------------
   11. Form Validation & Simulation
   -------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');
    
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const formStatus = document.getElementById('form-status');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.parentElement.parentElement.classList.remove('invalid');
        });
        formStatus.style.display = 'none';

        // Validate Name
        if (!nameInput.value.trim()) {
            nameInput.parentElement.parentElement.classList.add('invalid');
            isValid = false;
        }

        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailInput.parentElement.parentElement.classList.add('invalid');
            isValid = false;
        }

        // Validate Subject
        if (!subjectInput.value.trim()) {
            subjectInput.parentElement.parentElement.classList.add('invalid');
            isValid = false;
        }

        // Validate Message
        if (!messageInput.value.trim()) {
            messageInput.parentElement.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!isValid) return;

        // Show loading state
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
        submitBtn.disabled = true;

        // Simulate asynchronous server dispatch
        setTimeout(() => {
            btnText.style.display = 'inline-block';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;

            formStatus.className = 'form-status-msg success';
            formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully. Mettem Charuni will get back to you soon.';
            formStatus.style.display = 'block';

            form.reset();

            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 6000);
        }, 1500);
    });
}

/* --------------------------------------------------------------------------
   12. Back To Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const backBtn = document.getElementById('back-to-top');
    if (!backBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backBtn.classList.add('visible');
        } else {
            backBtn.classList.remove('visible');
        }
    });

    backBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* --------------------------------------------------------------------------
   13. Dynamic Copyright Year
   -------------------------------------------------------------------------- */
function initDynamicYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}
