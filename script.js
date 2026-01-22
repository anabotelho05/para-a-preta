// Scroll suave para seções
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Animações ao fazer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animações aos elementos quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    // Elementos para animar
    const animatedElements = document.querySelectorAll('.message-card, .gallery-grid, .final-content');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Adicionar efeito de hover nos placeholders de foto
    const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
    photoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', () => {
            alert('Aqui você pode adicionar suas fotos especiais! 📸💕');
        });
    });

    // Efeito de partículas nos corações flutuantes
    createFloatingParticles();
});

// Criar partículas flutuantes adicionais
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    const particles = ['💖', '✨', '🌸', '💕', '🎈'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.position = 'absolute';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.fontSize = '1.5rem';
        particle.style.pointerEvents = 'none';
        particle.style.animation = 'floatUp 4s ease-out forwards';
        particle.style.opacity = '0.6';
        
        hero.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 4000);
    }, 3000);
}

// CSS para animação das partículas (adicionado via JavaScript)
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efeito de digitação para a mensagem especial
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Aplicar efeito de digitação quando a seção da mensagem aparecer
const messageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const messageElement = entry.target.querySelector('.special-message');
            const originalText = messageElement.textContent;
            setTimeout(() => {
                typeWriter(messageElement, originalText, 30);
            }, 500);
            messageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const messageSection = document.querySelector('.message-section');
    if (messageSection) {
        messageObserver.observe(messageSection);
    }
});