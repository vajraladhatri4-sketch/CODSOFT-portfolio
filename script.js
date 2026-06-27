document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // STICKY HEADER & SCROLL STATE
    // ==========================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // MOBILE NAVIGATION DRAWER
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            menuIcon.className = 'fa-solid fa-xmark';
        } else {
            menuIcon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu on link click or outside click
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            menuIcon.className = 'fa-solid fa-bars';
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.className = 'fa-solid fa-bars';
        });
    });

    // ==========================================
    // TYPEWRITER EFFECT
    // ==========================================
    const typewriterEl = document.getElementById('typewriter');
    const roles = ["Frontend Developer", "ML Enthusiast", "Creative Builder"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up deleting
        } else {
            typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typewriter loop
    setTimeout(type, 1000);

    // ==========================================
    // SKILL BAR PROGRESS ANIMATION (INTERSECTION OBSERVER)
    // ==========================================
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-inner');
    
    // Set width to 0 first to prepare for scroll animation
    skillBars.forEach(bar => {
        bar.style.width = '0%';
    });

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Populate progress bars to their designated width attributes
                skillBars.forEach(bar => {
                    // Read target percentage from parent element styling or dataset inline style
                    // We extract width from the stylesheet placeholder inline style
                    const styleStr = bar.getAttribute('style');
                    const widthVal = styleStr.match(/width:\s*(\d+)%/);
                    if (widthVal && widthVal[1]) {
                        bar.style.width = widthVal[1] + '%';
                    }
                });
                // Once triggered, stop observing
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (skillSection) {
        skillObserver.observe(skillSection);
    }

    // ==========================================
    // CONTACT FORM CLIENT-SIDE INTERACTIVITY
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactName = document.getElementById('contact-name');
    const contactEmail = document.getElementById('contact-email');
    const contactMessage = document.getElementById('contact-message');
    const contactFeedback = document.getElementById('contact-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = contactName.value.trim();
        const emailVal = contactEmail.value.trim();
        const msgVal = contactMessage.value.trim();

        if (nameVal && validateEmail(emailVal) && msgVal) {
            // Simulate successful form dispatch
            contactFeedback.className = 'form-feedback success';
            contactFeedback.innerHTML = '🚀 Message sent successfully! I will contact you shortly.';
            contactForm.reset();
        } else {
            contactFeedback.className = 'form-feedback error';
            contactFeedback.innerHTML = '❌ Please fill out all fields with valid information.';
        }

        setTimeout(() => {
            contactFeedback.innerHTML = '';
        }, 5000);
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    }
});
