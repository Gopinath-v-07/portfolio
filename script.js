/* =====================================================
   GOPINATH V – PORTFOLIO SCRIPT
   Full animation system with section-specific effects
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------
       FOOTER YEAR
    ------------------------------------------------ */
    document.getElementById('current-year').textContent = new Date().getFullYear();

    /* ------------------------------------------------
       NAVBAR – SCROLL & ACTIVE LINK HIGHLIGHT
    ------------------------------------------------ */
    const navbar   = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    function updateNavbar() {
        navbar.classList.toggle('scrolled', window.scrollY > 60);

        let current = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
        });

        navItems.forEach(link => {
            const isActive = link.getAttribute('href') === '#' + current;
            link.classList.toggle('active-link', isActive && !link.classList.contains('btn-primary-outline'));
        });
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    /* ------------------------------------------------
       MOBILE MENU
    ------------------------------------------------ */
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks   = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('active');
        menuToggle.querySelector('i').className = open ? 'fas fa-times' : 'fas fa-bars';
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').className = 'fas fa-bars';
        });
    });

    /* ------------------------------------------------
       HERO STAT COUNTERS
    ------------------------------------------------ */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        let count = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count + '+';
            if (count >= target) clearInterval(timer);
        }, 50);
    }

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number[data-target]').forEach(n => statObserver.observe(n));

    /* ------------------------------------------------
       GENERAL SCROLL FADES (.fade-in / .fade-left / .fade-right)
    ------------------------------------------------ */
    const generalFaders = document.querySelectorAll('.fade-in, .fade-left, .fade-right');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            // Animate header-line inside the element
            entry.target.querySelector?.('.header-line')?.classList.add('animated');
            fadeObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    generalFaders.forEach(el => fadeObserver.observe(el));

    /* ------------------------------------------------
       SECTION HEADER LINES
    ------------------------------------------------ */
    document.querySelectorAll('.section-header').forEach(header => {
        const lineObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.querySelector('.header-line')?.classList.add('animated');
                    lineObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        lineObs.observe(header);
    });

    /* ================================================
       SECTION-SPECIFIC ANIMATIONS
    ================================================ */

    /* -------- SKILLS: Bounce-pop + icon spin -------- */
    const skillCards = document.querySelectorAll('.skill-card');

    const skillObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = Array.from(skillCards).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('skill-visible');
                }, idx * 70);
                skillObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    skillCards.forEach(c => skillObs.observe(c));

    /* -------- ABOUT: Spotlight sweep on glass cards -------- */
    const aboutCards = document.querySelectorAll('.about .glass-card');

    const aboutObs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const idx = Array.from(aboutCards).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('about-visible');
                }, idx * 120);
                aboutObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    aboutCards.forEach(c => aboutObs.observe(c));

    /* -------- EXPERIENCE: Slide in + staggered tag pops -------- */
    const expCard = document.querySelector('.experience-content');

    if (expCard) {
        const expTags = expCard.querySelectorAll('.exp-tag');

        const expObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('exp-visible');
                    // Stagger tags after card slides in
                    expTags.forEach((tag, i) => {
                        tag.style.animationDelay = `${0.5 + i * 0.1}s`;
                    });
                    expObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.2 });
        expObs.observe(expCard);
    }

    /* -------- PROJECTS: Rise + flip from bottom, staggered -------- */
    const projectCards = document.querySelectorAll('.project-card');

    const projObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const idx = Array.from(projectCards).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('proj-visible');
                }, idx * 130);
                projObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    projectCards.forEach(c => projObs.observe(c));

    /* -------- CONTACT: Slide in panels + sequential field glow -------- */
    const contactInfo  = document.querySelector('.contact-info');
    const contactForm  = document.querySelector('.contact-form-container');
    const formInputs   = document.querySelectorAll('.form-group input, .form-group textarea');
    const contactItems = document.querySelectorAll('.contact-item');

    function triggerContact() {
        // Panel in
        setTimeout(() => contactInfo?.classList.add('contact-visible'), 0);
        setTimeout(() => contactForm?.classList.add('contact-visible'), 180);

        // Contact items stagger
        contactItems.forEach((item, i) => {
            item.style.animationDelay = `${0.4 + i * 0.15}s`;
        });

        // Fields glow sequentially
        formInputs.forEach((input, i) => {
            setTimeout(() => {
                input.classList.add('field-glow');
                setTimeout(() => input.classList.remove('field-glow'), 900);
            }, 700 + i * 200);
        });
    }

    if (contactInfo) {
        const contactObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    triggerContact();
                    contactObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        contactObs.observe(contactInfo);
    }

    /* ------------------------------------------------
       3D TILT EFFECT
    ------------------------------------------------ */
    document.querySelectorAll('.tilt-element').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            el.style.transform = `perspective(1000px) rotateX(${-(y/18)}deg) rotateY(${x/18}deg) scale3d(1.02,1.02,1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            el.style.transform  = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
        });

        el.addEventListener('mouseenter', () => { el.style.transition = 'none'; });
    });

    /* ------------------------------------------------
       SCROLL-TO-TOP
    ------------------------------------------------ */
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        scrollTopBtn?.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* ------------------------------------------------
       PROJECT FILTERS (with animated transition)
    ------------------------------------------------ */
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const match = filter === 'all' || card.getAttribute('data-category') === filter;
                if (match) {
                    card.style.display = 'flex';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(24px) rotateX(6deg)';
                    requestAnimationFrame(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) rotateX(0deg)';
                    });
                } else {
                    card.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px) scale(0.96)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    /* ------------------------------------------------
       CONTACT FORM SUBMISSION
    ------------------------------------------------ */
    const contactFormEl = document.getElementById('contact-form');
    const formStatus    = document.getElementById('form-status');
    const submitBtn     = document.getElementById('submit-btn');
    const EMAILJS_CONFIG = {
        publicKey: 'gzTC6sCP0odRQDkSi',
        serviceId: 'service_tnr69ng',
        templateId: 'template_tqqvu1b'
    };
    const isEmailJsConfigured = Object.values(EMAILJS_CONFIG).every(
        (value) => !value.startsWith('YOUR_')
    );

    if (window.emailjs && isEmailJsConfigured) {
        window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }

    if (contactFormEl) {
        contactFormEl.addEventListener('submit', async (e) => {
            e.preventDefault();
            const label = submitBtn.querySelector('.btn-label');
            const name = contactFormEl.querySelector('#name')?.value.trim() || '';
            const email = contactFormEl.querySelector('#email')?.value.trim() || '';
            const message = contactFormEl.querySelector('#message')?.value.trim() || '';

            if (!name || !email || !message) {
                formStatus.textContent = 'Please fill in all fields before sending.';
                formStatus.className = 'form-status status-error';
                return;
            }

            if (!window.emailjs || !isEmailJsConfigured) {
                formStatus.textContent = 'EmailJS is not configured yet. Add your public key, service ID, and template ID in script.js.';
                formStatus.className = 'form-status status-error';
                return;
            }

            label.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                await window.emailjs.send(
                    EMAILJS_CONFIG.serviceId,
                    EMAILJS_CONFIG.templateId,
                    {
                        name,
                        email,
                        message,
                        title: `Contact from ${name}`
                    }
                );

                formStatus.innerHTML = '<i class="fa-solid fa-circle-check" style="margin-right:6px;"></i>Thank you! Message sent successfully.';
                formStatus.className = 'form-status status-success';
                contactFormEl.reset();
            } catch (error) {
                const errorMessage = error?.text || error?.message || 'Unknown EmailJS error';
                formStatus.textContent = `Failed to send message. ${errorMessage}`;
                formStatus.className = 'form-status status-error';
            } finally {
                label.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
                submitBtn.disabled = false;
                setTimeout(() => { formStatus.textContent = ''; }, 5000);
            }
        });
    }

    /* ------------------------------------------------
       MAGNETIC BUTTON EFFECT (subtle pull on hover)
    ------------------------------------------------ */
    document.querySelectorAll('.btn-primary, .btn-secondary, .btn-primary-outline').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            btn.style.transform = `translate(${x * 0.16}px, ${y * 0.16}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    /* ------------------------------------------------
       CERTIFICATE MODAL
    ------------------------------------------------ */
    const certModal = document.getElementById('certModal');
    const certTitle = document.getElementById('certTitle');
    const certDesc = document.getElementById('certDescription');
    const certModalClose = document.querySelector('.cert-modal-close');

    const certData = {
        python: {
            title: 'Python Programming',
            desc: 'Mastered Python fundamentals and advanced concepts.\nExpertise in development and data science applications.',
            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
            logoAlt: 'Python logo'
        },
        pinnacle: {
            title: 'Pinnacle Plus',
            desc: 'Outstanding performance recognition for technical excellence.\nAcknowledged professional and technical competencies.',
            logo: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/solid/star.svg',
            logoAlt: 'Pinnacle Plus badge logo'
        },
        blackbelt: {
            title: 'Blackbelt',
            desc: 'Mastery level expertise through rigorous technical training.\nSpecialization in advanced technical domain knowledge.',
            logo: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/solid/award.svg',
            logoAlt: 'Blackbelt award logo'
        },
        webdev: {
            title: 'Web Development',
            desc: 'Comprehensive expertise in modern frameworks and technologies.\nFull-stack architecture and responsive design mastery.',
            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
            logoAlt: 'Web development logo'
        },
        aws: {
            title: 'AWS Cloud Foundations',
            desc: 'Foundational cloud architecture and AWS service knowledge.\nCloud deployment and infrastructure best practices.',
            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
            logoAlt: 'AWS logo'
        },
        hackathon: {
            title: 'Hackathon Awards',
            desc: '10+ hackathon participations with multiple winning projects.\nDemonstrated innovation, rapid prototyping, and problem-solving.',
            logo: 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/solid/trophy.svg',
            logoAlt: 'Hackathon trophy logo'
        }
    };

    document.querySelectorAll('.cert-card').forEach(card => {
        card.addEventListener('click', () => {
            const certType = card.getAttribute('data-cert');
            const cert = certData[certType];
            if (cert) {
                certTitle.textContent = cert.title;
                certDesc.textContent = cert.desc;
                const certModalIcon = certModal.querySelector('.cert-modal-icon');
                certModalIcon.innerHTML = `<img src="${cert.logo}" alt="${cert.logoAlt}" class="cert-logo cert-modal-logo${certType === 'aws' ? ' cert-logo-wide' : ''}">`;
                certModal.classList.add('active');
            }
        });
    });

    certModalClose.addEventListener('click', () => {
        certModal.classList.remove('active');
    });

    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal.classList.contains('active')) {
            certModal.classList.remove('active');
        }
    });

    /* ------------------------------------------------
       EXTERNAL SOCIAL LINK FALLBACK (localhost-safe)
    ------------------------------------------------ */
    const linkedInLink = document.getElementById('linkedin-link');
    linkedInLink?.addEventListener('click', () => {
        // Force a direct open for environments where navigation can be intercepted.
        window.open(linkedInLink.href, '_blank', 'noopener,noreferrer');
    });

});

/* ====================================================
   PAGE LOADER
==================================================== */
function hidePageLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;
    if (loader.dataset.hidden === 'true') return;

    loader.dataset.hidden = 'true';
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    loader.style.pointerEvents = 'none';
}

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(hidePageLoader, 2200);
});

window.addEventListener('load', () => {
    setTimeout(hidePageLoader, 1700);
});

// Safety timeout so localhost never stays blocked by the loader.
setTimeout(hidePageLoader, 4500);
