// script.js - Refined Portfolio Animations

document.addEventListener('DOMContentLoaded', function() {
    initPortfolioAnimations();
});

function initPortfolioAnimations() {
    // 1. Header entrance animation
    animateHeaderEntrance();
    
    // 2. Team member cards staggered animation
    animateTeamCards();
    
    // 3. Floating background elements
    createFloatingElements();
    
    // 4. Scroll-based animations
    initScrollAnimations();
    
    // 5. Interactive elements
    initInteractions();
}

// Header animation with sequenced elements
function animateHeaderEntrance() {
    const header = document.querySelector('header');
    const title = header.querySelector('h1');
    const description = header.querySelector('p');
    
    // Reset initial states
    title.style.opacity = '0';
    title.style.transform = 'translateY(-30px)';
    description.style.opacity = '0';
    description.style.transform = 'translateY(20px)';
    
    // Animate title
    setTimeout(() => {
        title.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 300);
    
    // Animate description
    setTimeout(() => {
        description.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        description.style.opacity = '1';
        description.style.transform = 'translateY(0)';
    }, 800);
}

// Team cards staggered entrance animation
function animateTeamCards() {
    const cards = document.querySelectorAll('.team-card');
    
    cards.forEach((card, index) => {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px) rotateX(10deg)';
        
        // Animate with delay
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) rotateX(0)';
        }, 150 * index);
    });
}

// Create floating background elements
function createFloatingElements() {
    const header = document.querySelector('header');
    const colors = ['#5C352C', '#956959', '#E9B48A'];
    
    for (let i = 0; i < 12; i++) {
        const element = document.createElement('div');
        element.className = 'floater';
        
        // Random properties
        const size = Math.random() * 15 + 5;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        element.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            opacity: ${Math.random() * 0.3 + 0.1};
        `;
        
        header.appendChild(element);
    }
}

// Scroll-based animations
function initScrollAnimations() {
    // Parallax header effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        const scrolled = window.pageYOffset;
        header.style.transform = `translateY(${scrolled * 0.4}px)`;
    });
    
    // Animate cards on scroll into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('card-visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.team-card').forEach(card => {
        observer.observe(card);
    });
}

// Interactive elements
function initInteractions() {
    // Card hover effects
    const cards = document.querySelectorAll('.team-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
    });
    
    // Contact link animations
    const contactLinks = document.querySelectorAll('.contact-link a');
    contactLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Click animation
        link.addEventListener('click', function(e) {
            e.preventDefault();
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                // In a real scenario, you would navigate to the link here
                console.log('Navigating to:', this.href);
            }, 150);
        });
    });
    
    // Random header color on click (optional)
    const header = document.querySelector('header');
    header.addEventListener('click', function() {
        const gradients = [
            'linear-gradient(135deg, #2A1713, #5C352C)',
            'linear-gradient(135deg, #5C352C, #956959)',
            'linear-gradient(135deg, #956959, #E9B48A)',
            'linear-gradient(135deg, #2A1713, #956959)'
        ];
        const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
        this.style.background = randomGradient;
    });
}

// Inject necessary CSS for animations
const style = document.createElement('style');
style.textContent = `
    .floater {
        position: absolute;
        border-radius: 50%;
        animation: float 15s infinite ease-in-out;
        pointer-events: none;
        z-index: 1;
    }
    
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
        }
        33% {
            transform: translateY(-30px) rotate(120deg);
        }
        66% {
            transform: translateY(15px) rotate(240deg);
        }
    }
    
    .team-card {
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    
    .card-visible {
        animation: gentlePulse 3s infinite;
    }
    
    @keyframes gentlePulse {
        0%, 100% {
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        50% {
            box-shadow: 0 15px 25px rgba(92, 53, 44, 0.15);
        }
    }
    
    .contact-link a {
        transition: all 0.3s ease;
    }
    
    header {
        transition: background 1s ease;
    }
`;
document.head.appendChild(style);
