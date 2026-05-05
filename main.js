document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lenis
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const elementsToAnimate = document.querySelectorAll(`
        .pill-badge, h1, .hero-desc, .hero-actions, .glass-card,
        .about-title, .about-image, .about-text,
        .stats-left, .impact-card,
        .features-grid,
        .services-left, .services-header-content, .service-mini-card,
        .why-header-left, .why-header-right, .values-col, .image-col, .info-col,
        .blog-header, .blog-card, .testimonial-inner, .footer-container,
        .contact-info, .contact-form-container
    `);

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elementsToAnimate.forEach(el => observer.observe(el));

    // Why Choose Us Hover Interaction
    const valueItems = document.querySelectorAll('.value-item');
    const floatingImg = document.querySelector('.floating-doc-card img');
    const valuesCount = document.querySelector('.values-count');

    if (valueItems.length && floatingImg) {
        valueItems.forEach((item, index) => {
            item.addEventListener('mouseenter', () => {
                // Update Active Class
                valueItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                // Update Image with Smooth Transition
                floatingImg.style.transition = 'opacity 0.3s ease';
                floatingImg.style.opacity = '0';
                
                setTimeout(() => {
                    floatingImg.src = item.dataset.img;
                    floatingImg.style.opacity = '1';
                }, 300);

                // Update Progress Count
                valuesCount.textContent = `0${index + 1}/05`;
            });
        });
    }
});
