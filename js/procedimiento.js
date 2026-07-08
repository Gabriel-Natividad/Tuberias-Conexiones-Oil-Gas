// ========================================
// PROCEDIMIENTO - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 800, once: true });

    // ===== ANIMACIÓN DE CONTADORES =====
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            let current = 0;
            const increment = Math.ceil(target / 40);
            const duration = 2000;
            const stepTime = duration / 40;
            
            const updateCounter = () => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + (target === 100 ? '%' : target === 24 ? '/7' : '+');
                    counter.classList.add('animated');
                    return;
                }
                counter.textContent = current + (target === 100 ? '%' : target === 24 ? '/7' : '+');
                setTimeout(updateCounter, stepTime);
            };
            
            // Usar IntersectionObserver para activar solo cuando sea visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(counter);
        });
    }

    animateCounters();
});

// ===== SCROLL PARA EL NAVBAR =====
window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});