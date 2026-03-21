document.addEventListener("DOMContentLoaded", (event) => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Add intro animations
    const tl = gsap.timeline();
    
    tl.from(".logo-title", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
    })
    .from(".logo-subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.6")
    .from(".catchphrase", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power2.out"
    }, "-=0.4")
    .from(".scroll-indicator", {
        opacity: 0,
        duration: 1
    }, "-=0.5");

    // Reveal elements as they scroll into view vertically
    const elements = gsap.utils.toArray(".about-title h2, .about-text p, .section-title, .stage-item, .icon-item, .gallery-item, .contact-header h2, .contact-title, .contact-desc, .email-link, .social-links a");
    
    elements.forEach(el => {
        gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });
});
