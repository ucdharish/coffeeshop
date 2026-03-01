// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Mobile Navigation Toggle
       ========================================= */
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');

            // Optional: Animate hamburger icon into an X
            const bars = mobileToggle.querySelectorAll('.bar');
            if (nav.classList.contains('active')) {
                bars[0].style.transform = 'translateY(8px) rotate(45deg)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
                // Prevent scrolling on body
                document.body.style.overflow = 'hidden';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
                // Allow scrolling
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');

                // Reset hamburger
                const bars = mobileToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });

    /* =========================================
       2. Header Background on Scroll
       ========================================= */
    const header = document.getElementById('header');

    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // Check on load
    checkScroll();

    // Check on scroll
    window.addEventListener('scroll', checkScroll);


    /* =========================================
       3. Intersection Observer for Scroll Animations
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class to trigger CSS animation
                entry.target.classList.add('visible');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial trigger for hero section elements immediately
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .fade-up');
        heroElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Observe all elements with fade-up or fade-in class outside of hero
    const animElements = document.querySelectorAll('.fade-up:not(.hero .fade-up), .fade-in');
    animElements.forEach(el => observer.observe(el));

    /* =========================================
       4. FAQ Accordion Logic
       ========================================= */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Optional: Close all other accordions when one is opened
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* =========================================
       5. Form Submission Handling (Prevent Default)
       ========================================= */
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = subscribeForm.querySelector('input[type="email"]');
            const button = subscribeForm.querySelector('button');
            const originalText = button.textContent;

            if (input.value) {
                button.textContent = 'Subscribed!';
                button.style.backgroundColor = '#4CAF50'; // Success green
                button.style.color = '#ffffff';
                input.value = '';

                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.backgroundColor = '';
                    button.style.color = '';
                }, 3000);
            }
        });
    }

});
