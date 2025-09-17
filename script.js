// Mantém o escopo seguro até o DOM carregar
document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle (com checagem)
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Função para rolagem suave (exposta globalmente para uso onClick inline)
    window.scrollToSection = function (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Adiciona eventos de clique aos links de âncora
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
            // Fecha menu mobile se estiver aberto
            if (mobileMenu) mobileMenu.classList.add('hidden');
        });
    });

    // Form submission handler (exposto globalmente para o onsubmit inline)
    window.handleSubmit = function (event) {
        event.preventDefault();
        alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
        if (event.target && typeof event.target.reset === 'function') event.target.reset();
    };

    // Typing animation
    const texts = ['Programação e Tecnologia', 'Soluções Inovadoras', 'Desenvolvimento Web', 'Aplicativos Mobile'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');

    function typeText() {
        if (!typingElement) return; // segurança
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, Math.max(0, charIndex - 1));
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(typeText, typeSpeed);
    }

    // Inicia animação de digitação após um pequeno delay
    setTimeout(typeText, 1000);

    // Fade in animation on scroll usando IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Aplica atraso e adiciona classe que dispara a animação (definida no CSS)
                entry.target.style.animationDelay = '0.2s';
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observa os <div> diretos dentro de cada section (mantendo comportamento original)
    document.querySelectorAll('section > div').forEach(section => {
        observer.observe(section);
    });
});
