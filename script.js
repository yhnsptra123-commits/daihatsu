document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission to WhatsApp
    const promoForm = document.getElementById('promoForm');
    if (promoForm) {
        promoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const carModel = document.getElementById('carModel').value;
            const message = document.getElementById('message').value;
            
            // Format WhatsApp message
            const whatsappMessage = `Halo, saya ${name}%0A%0A` +
                                  `Saya tertarik dengan promo Daihatsu ${carModel}%0A` +
                                  `Nomor HP saya: ${phone}%0A` +
                                  `Pesan tambahan: ${message || '-'}%0A%0A` +
                                  `Mohon info lebih lanjut tentang promo ini. Terima kasih.`;
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/628985256177?text=${whatsappMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Reset form
            promoForm.reset();
            
            // Optional: Show confirmation
            alert('Terima kasih! Anda akan diarahkan ke WhatsApp untuk melanjutkan.');
        });
    }
    
    // Sticky header on scroll
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });
    }
});

// Update your existing script.js or add this to it
document.addEventListener('DOMContentLoaded', function() {
    // ... (keep your existing code)
    
    // Scroll animations
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add specific animation classes based on data attributes
                if (entry.target.dataset.animation === 'fadeInUp') {
                    entry.target.classList.add('fade-in-up');
                } else if (entry.target.dataset.animation === 'slideInLeft') {
                    entry.target.classList.add('slide-in-left');
                } else if (entry.target.dataset.animation === 'slideInRight') {
                    entry.target.classList.add('slide-in-right');
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add pulse animation to promo prices
    const promoPrices = document.querySelectorAll('.new-price');
    promoPrices.forEach(price => {
        price.classList.add('pulse');
    });
});