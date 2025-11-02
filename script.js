// Smooth scrolling para los enlaces de navegación
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Header transparente al hacer scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        });

        // Animación de fade-in para las secciones
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.service-card, .menu-item, .testimonial-card, .gallery-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        // Manejo del formulario - Envía por email o WhatsApp
        document.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Obtener datos del formulario
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const telefono = document.getElementById('telefono').value;
            const fecha = document.getElementById('fecha').value;
            const personas = document.getElementById('personas').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Crear mensaje para WhatsApp
            const textoWhatsApp = `*NUEVA RESERVA - 70/30 RESTOBAR*%0A%0A` +
                `*Nombre:* ${nombre}%0A` +
                `*Email:* ${email}%0A` +
                `*Teléfono:* ${telefono}%0A` +
                `*Fecha:* ${fecha}%0A` +
                `*Personas:* ${personas}%0A` +
                `*Mensaje:* ${mensaje || 'Sin mensaje adicional'}`;
            
            // Abrir WhatsApp con los datos
            window.open(`https://wa.me/34623421609?text=${textoWhatsApp}`, '_blank');
            
            // Limpiar formulario
            e.target.reset();
            
            // Mensaje de confirmación
            showNotification('¡Gracias! Abriendo WhatsApp para confirmar tu reserva.');
        });

        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.add('show');
        
            setTimeout(() => {
                notification.classList.remove('show');
            }, 4000); // Hide after 4 seconds
        }
