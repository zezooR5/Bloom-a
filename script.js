// ── Elite Preloader ───────────────────────────────────────────
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000); // Wait for opacity transition
        }, 1500); // Allow the pulse and drawLine to play
    }
});

document.addEventListener("DOMContentLoaded", () => {

    // ── Hamburger Menu ──────────────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Create overlay element
    const overlay = document.createElement('div');
    overlay.classList.add('nav-overlay');
    document.body.appendChild(overlay);

    function openMenu() {
        hamburger.classList.add('open');
        navMenu.classList.add('open');
        overlay.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        overlay.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when overlay is clicked
    overlay.addEventListener('click', closeMenu);

    // Close menu on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });


    // ── 3D Tilt Effect on Hero Bottle (desktop only) ─────────────────
    const heroImage = document.querySelector('.hero-image-container img');
    const heroContainer = document.querySelector('.hero-image-container');

    if (heroContainer && heroImage && window.matchMedia('(hover: hover)').matches) {
        heroContainer.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
            heroImage.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1.05)`;
        });

        heroContainer.addEventListener('mouseleave', () => {
            heroImage.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
        });
    }


    // ── Scroll Reveal Animation ───────────────────────────────────────
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 80;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll, { passive: true });
    revealOnScroll(); // Trigger once on load


    // ── Sleek Navbar Scroll Behavior ─────────────────────────────────
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }, { passive: true });

    // ── Custom Luxury Cursor & Dust Trail ────────────────────────────
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    
    if (window.matchMedia('(pointer: fine)').matches && cursor && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            
            // Create gold dust trail randomly
            if (Math.random() > 0.85) {
                const dust = document.createElement('div');
                dust.style.position = 'fixed';
                dust.style.width = '3px';
                dust.style.height = '3px';
                dust.style.backgroundColor = 'var(--primary-gold)';
                dust.style.borderRadius = '50%';
                dust.style.left = e.clientX + 'px';
                dust.style.top = e.clientY + 'px';
                dust.style.pointerEvents = 'none';
                dust.style.zIndex = '9998';
                dust.style.opacity = '0.8';
                dust.style.boxShadow = '0 0 5px var(--primary-gold)';
                dust.style.transition = 'transform 1.5s ease-out, opacity 1.5s ease-out';
                document.body.appendChild(dust);
                
                // Animate dust falling/drifting
                setTimeout(() => {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = 15 + Math.random() * 40;
                    dust.style.transform = `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance + 30}px) scale(0)`;
                    dust.style.opacity = '0';
                }, 10);
                
                setTimeout(() => dust.remove(), 1500);
            }
        });

        // Hover effect for interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .bottle-showcase, .card, input, select');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
        });
    }

    // ── FAQ Accordion Logic ─────────────────────────────────────────
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    if(otherItem.querySelector('.faq-answer')) {
                        otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    }
                });
                
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        }
    });

    // ── Glare / Spotlight Hover Effect ───────────────────────────────
    const glareElements = document.querySelectorAll('.bottle-showcase, .card');
    
    glareElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            el.style.setProperty('--mouse-x', `${x}px`);
            el.style.setProperty('--mouse-y', `${y}px`);
        });
        // Reset on leave to center
        el.addEventListener('mouseleave', () => {
            el.style.setProperty('--mouse-x', `-100px`);
            el.style.setProperty('--mouse-y', `-100px`);
        });
    });

});
