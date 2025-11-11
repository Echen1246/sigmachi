// Smooth scrolling and animations
document.addEventListener('DOMContentLoaded', function() {
    
    // Parallax scrolling effect for background images
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrolled;
            const elementHeight = element.offsetHeight;
            
            // Only apply parallax when element is in view
            if (scrolled + window.innerHeight > elementTop && scrolled < elementTop + elementHeight) {
                const speed = 0.15; // Reduced parallax intensity
                const yPos = (scrolled - elementTop) * speed;
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in-up class
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));
    
    // Observe section titles and content
    const sectionTitles = document.querySelectorAll('.section-title, .section-title-white');
    sectionTitles.forEach(el => observer.observe(el));
    
    const missionContent = document.querySelector('.mission-content');
    if (missionContent) observer.observe(missionContent);
    
    const classTitle = document.querySelector('.class-title');
    if (classTitle) observer.observe(classTitle);
    
    const execBoardTitle = document.querySelector('.exec-board-title');
    if (execBoardTitle) observer.observe(execBoardTitle);
    
    const execMembers = document.querySelectorAll('.exec-member');
    execMembers.forEach(el => observer.observe(el));
    
    const expTitle = document.querySelector('.exp-title');
    if (expTitle) observer.observe(expTitle);
    
    const aboutTitle = document.querySelector('.about-title');
    if (aboutTitle) observer.observe(aboutTitle);
    
    const aboutBlocks = document.querySelectorAll('.about-block');
    aboutBlocks.forEach(el => observer.observe(el));
    
    const donateBlocks = document.querySelectorAll('.donate-block');
    donateBlocks.forEach(el => observer.observe(el));
    
    const placementsTitle = document.querySelector('.placements-title');
    if (placementsTitle) observer.observe(placementsTitle);
    
    const placementsSubtitle = document.querySelector('.placements-subtitle');
    if (placementsSubtitle) observer.observe(placementsSubtitle);
    
    // Dropdown toggle functionality for Experience page
    const expItems = document.querySelectorAll('.exp-item-header');
    expItems.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.exp-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    const previewContent = document.querySelector('.preview-content');
    if (previewContent) observer.observe(previewContent);
    
    const formContainer = document.querySelector('.form-container');
    if (formContainer) observer.observe(formContainer);
    
    const activitiesList = document.querySelector('.activities-list');
    if (activitiesList) observer.observe(activitiesList);
    
    const photoGallery = document.querySelector('.photo-gallery');
    if (photoGallery) observer.observe(photoGallery);
    
    const donateContent = document.querySelector('.donate-content');
    if (donateContent) observer.observe(donateContent);
    
    const contactContent = document.querySelector('.contact-content');
    if (contactContent) observer.observe(contactContent);
    
    // Navigation links now go to separate pages (no smooth scroll needed)
    
    // Parallax effect for hero section (subtle)
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.opacity = 1 - (scrolled / 700);
        }
    });
    
    // Add stagger effect to team cards
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Add stagger effect to stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.15}s`;
    });
    
    // Contact form submission handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add your form submission logic here
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
});

