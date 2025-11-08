// script.js - Funcionalidades para Movimiento Representativo Estudiantil

document.addEventListener('DOMContentLoaded', function() {
    // ========== MENÚ MÓVIL ==========
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            // Cambiar icono del botón
            const icon = mobileMenuBtn.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // ========== SCROLL SUAVE ==========
    document.querySelectorAll('nav a, .btn').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menú móvil después de hacer clic
                    if (mainNav && mainNav.classList.contains('active')) {
                        mainNav.classList.remove('active');
                        const icon = mobileMenuBtn.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
        });
    });

    // ========== EFECTO DE PARTICULAS ==========
    function createParticles() {
        const container = document.getElementById('particles-js');
        if (!container) return;
        
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = Math.random() * 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.5 + 0.1})`;
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.top = Math.random() * 100 + 'vh';
            particle.style.boxShadow = '0 0 10px currentColor';
            particle.style.zIndex = '-1';
            
            // Animación
            const duration = Math.random() * 20 + 10;
            particle.style.animation = `float ${duration}s linear infinite`;
            
            container.appendChild(particle);
        }
    }

    // ========== ANIMACIÓN AL SCROLL ==========
    function animateOnScroll() {
        const elements = document.querySelectorAll('.proposal-card, .value-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }

    // ========== EFECTO DE TYPING EN EL HERO ==========
    function typeWriterEffect() {
        const heroTitle = document.querySelector('.hero h1');
        if (!heroTitle) return;
        
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Iniciar efecto después de un pequeño retraso
        setTimeout(typeWriter, 500);
    }

    // ========== CONTADOR DE PROPUESTAS ==========
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }

    // ========== CAMBIO DE COLOR DEL HEADER AL SCROLL ==========
    function headerScrollEffect() {
        const header = document.querySelector('header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
                header.style.boxShadow = '0 4px 20px rgba(0, 247, 255, 0.3)';
            } else {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
                header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
            }
        });
    }

    // ========== GALERÍA DE IMÁGENES (si se añade en el futuro) ==========
    function initGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                // Aquí se puede implementar un lightbox
                console.log('Abrir imagen: ', item.getAttribute('data-src'));
            });
        });
    }

    // ========== FORMULARIO DE CONTACTO (si se añade en el futuro) ==========
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validación básica
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                if (!name || !email || !message) {
                    alert('Por favor, completa todos los campos.');
                    return;
                }
                
                // Simular envío
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('¡Mensaje enviado con éxito! Te contactaremos pronto.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
    }

    // ========== BOTÓN "VOLVER ARRIBA" ==========
    function createBackToTopButton() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        backToTopBtn.id = 'backToTop';
        backToTopBtn.style.position = 'fixed';
        backToTopBtn.style.bottom = '20px';
        backToTopBtn.style.right = '20px';
        backToTopBtn.style.width = '50px';
        backToTopBtn.style.height = '50px';
        backToTopBtn.style.borderRadius = '50%';
        backToTopBtn.style.background = 'linear-gradient(45deg, var(--bright-blue), var(--neon-blue))';
        backToTopBtn.style.color = 'var(--text-light)';
        backToTopBtn.style.border = 'none';
        backToTopBtn.style.cursor = 'pointer';
        backToTopBtn.style.boxShadow = '0 0 15px rgba(0, 247, 255, 0.5)';
        backToTopBtn.style.zIndex = '99';
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.transition = 'opacity 0.3s, transform 0.3s';
        backToTopBtn.style.fontSize = '1.2rem';
        
        document.body.appendChild(backToTopBtn);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.transform = 'translateY(0)';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.transform = 'translateY(20px)';
            }
        });
    }

    // ========== EFECTO DE MAQUINA DE ESCRIBIR PARA TEXTOS DESTACADOS ==========
    function initTypewriterForHighlights() {
        const highlights = document.querySelectorAll('.highlight-text');
        
        highlights.forEach(highlight => {
            const text = highlight.textContent;
            highlight.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    highlight.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            
            // Iniciar cuando el elemento sea visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(highlight);
        });
    }

    // ========== INICIALIZAR TODAS LAS FUNCIONALIDADES ==========
    function init() {
        createParticles();
        animateOnScroll();
        typeWriterEffect();
        headerScrollEffect();
        createBackToTopButton();
        
        // Inicializar cuando se añadan estos elementos
        // initGallery();
        // initContactForm();
        // initTypewriterForHighlights();
        
        // Inicializar contadores si existen
        const counters = document.querySelectorAll('.counter');
        if (counters.length > 0) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            counters.forEach(counter => {
                observer.observe(counter);
            });
        }
    }

    // Ejecutar inicialización
    init();
});

// ========== ANIMACIONES CSS ADICIONALES ==========
// Añadir estas animaciones al CSS existente
const additionalStyles = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes slideInFromLeft {
        0% { transform: translateX(-100px); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideInFromRight {
        0% { transform: translateX(100px); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    .pulse {
        animation: pulse 2s infinite;
    }
    
    .slide-in-left {
        animation: slideInFromLeft 0.8s ease-out;
    }
    
    .slide-in-right {
        animation: slideInFromRight 0.8s ease-out;
    }
`;

// Añadir estilos adicionales al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);