document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#contact-form');
    const heroTitle = document.querySelector('#hero-title');
    const heroContent = document.querySelector('.hero-content');

    // Handle Form Submission
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Sending Form Data:', data);
            
            // Simulate API Call
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            
            setTimeout(() => {
                // Success State
                form.innerHTML = `
                    <div style="text-align: center; padding: 20px;">
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                        <h3 style="margin-top: 15px; color: white;">¡Gracias, ${data.name}!</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Hemos recibido tus datos correctamente. Nos pondremos en contacto contigo pronto.</p>
                    </div>
                `;
            }, 1500);
        });
    }

    // Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target); // Optional: only animate once
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% is visible
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('active'));
    }

    console.log('Musashi Lead Magnet Initialized 🚀');
});
