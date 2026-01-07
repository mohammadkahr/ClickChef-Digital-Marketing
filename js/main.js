// Menuyar - Custom JavaScript

// Auto-Fading Testimonial Slider Logic
document.addEventListener('DOMContentLoaded', function() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    let currentIndex = 0;
    const intervalTime = 5000; // 5 seconds

    function showNextTestimonial() {
        // Hide current testimonial
        testimonials[currentIndex].classList.remove('active');

        // Calculate next index
        currentIndex = (currentIndex + 1) % testimonials.length;

        // Show next testimonial
        testimonials[currentIndex].classList.add('active');
    }

    // Start the automatic slider
    if (testimonials.length > 1) {
        setInterval(showNextTestimonial, intervalTime);
    }
});

// Active Navigation Link on Scroll and Click
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar .nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Function to set active link
    function setActiveLink(targetId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });
    }

    // Add click event to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1);
            setActiveLink(targetId);
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        if (current) {
            setActiveLink(current);
        }
    });
});