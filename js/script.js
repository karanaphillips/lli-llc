// Learn-Lead Intelligence Interactive Features
class LearnLeadIntelligence {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupNavbarEffects();
        this.setupAnimationOnScroll();
        this.setupFormValidation();
        this.setupIntelligenceModelAnimation();
        this.setupSuperpowerCardInteractions();
        this.setupLeadershipLawConnections();
    }

    // Smooth scrolling for navigation links
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Navbar scroll effects
    setupNavbarEffects() {
        const header = document.querySelector('header');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove scrolled class for styling
            if (scrollTop > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Hide/show header on scroll
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }

    // Intersection Observer for animations
    setupAnimationOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.pillar, .superpower-card, .law-card, .feature').forEach(el => {
            observer.observe(el);
        });
    }

    // Form validation and submission
    setupFormValidation() {
        const form = document.querySelector('.contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm(form)) {
                this.submitForm(form);
            }
        });

        // Real-time validation
        form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
        });
    }

    validateForm(form) {
        let isValid = true;
        const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        let isValid = true;
        let message = '';

        // Remove existing error styling
        field.classList.remove('error');
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'This field is required';
        }
        // Email validation
        else if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = message;
            errorElement.style.color = '#ef4444';
            errorElement.style.fontSize = '0.875rem';
            errorElement.style.marginTop = '0.25rem';
            field.parentNode.appendChild(errorElement);
        }

        return isValid;
    }

    submitForm(form) {
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual submission logic)
        setTimeout(() => {
            // Show success message
            this.showMessage('Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
            form.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showMessage(text, type = 'info') {
        const message = document.createElement('div');
        message.className = `message message-${type}`;
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(message);

        // Animate in
        setTimeout(() => {
            message.style.opacity = '1';
            message.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            message.style.opacity = '0';
            message.style.transform = 'translateX(100%)';
            setTimeout(() => {
                message.remove();
            }, 300);
        }, 5000);
    }

    // Intelligence model animation
    setupIntelligenceModelAnimation() {
        const model = document.querySelector('.intelligence-model');
        if (!model) return;

        const segments = model.querySelectorAll('.model-segment');
        
        // Add hover effects
        segments.forEach(segment => {
            segment.addEventListener('mouseenter', () => {
                segments.forEach(s => s.style.opacity = '0.5');
                segment.style.opacity = '1';
                segment.style.transform = 'scale(1.1)';
            });

            segment.addEventListener('mouseleave', () => {
                segments.forEach(s => {
                    s.style.opacity = '1';
                    s.style.transform = 'scale(1)';
                });
            });
        });
    }

    // Superpower card interactions
    setupSuperpowerCardInteractions() {
        const cards = document.querySelectorAll('.superpower-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Highlight related connections
                const cardType = card.classList[1]; // brainiac, crusader, etc.
                document.querySelectorAll(`.connection.${cardType}`).forEach(connection => {
                    connection.style.transform = 'scale(1.1)';
                    connection.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
                });
            });

            card.addEventListener('mouseleave', () => {
                document.querySelectorAll('.connection').forEach(connection => {
                    connection.style.transform = 'scale(1)';
                    connection.style.boxShadow = 'none';
                });
            });
        });
    }

    // Leadership law connections
    setupLeadershipLawConnections() {
        const lawCards = document.querySelectorAll('.law-card');
        
        lawCards.forEach(card => {
            const connections = card.querySelectorAll('.connection');
            
            connections.forEach(connection => {
                connection.addEventListener('click', () => {
                    const superpowerType = connection.classList[1];
                    const targetCard = document.querySelector(`.superpower-card.${superpowerType}`);
                    
                    if (targetCard) {
                        // Highlight the target card
                        targetCard.style.transform = 'scale(1.02)';
                        targetCard.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
                        
                        // Scroll to the card
                        targetCard.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center' 
                        });
                        
                        // Reset after 3 seconds
                        setTimeout(() => {
                            targetCard.style.transform = '';
                            targetCard.style.boxShadow = '';
                        }, 3000);
                    }
                });
            });
        });
    }

    // Assessment simulation (placeholder for future integration)
    startAssessment() {
        const assessmentData = {
            questions: [
                {
                    id: 1,
                    question: "When faced with a complex problem, what is your preferred approach?",
                    options: [
                        { text: "Break it down into smaller, logical components", type: "brainiac" },
                        { text: "Brainstorm creative and innovative solutions", type: "crusader" },
                        { text: "Develop a comprehensive strategic plan", type: "mastermind" },
                        { text: "Start with hands-on experimentation", type: "hero" }
                    ]
                },
                {
                    id: 2,
                    question: "In a leadership role, you would prefer to:",
                    options: [
                        { text: "Use data and analysis to guide decisions", type: "brainiac" },
                        { text: "Inspire and motivate through vision", type: "crusader" },
                        { text: "Create systematic processes for success", type: "mastermind" },
                        { text: "Lead by example through action", type: "hero" }
                    ]
                }
            ],
            results: {
                brainiac: 0,
                crusader: 0,
                mastermind: 0,
                hero: 0
            }
        };

        // This would be expanded into a full assessment interface
        console.log('Assessment framework ready', assessmentData);
        this.showMessage('Assessment feature coming soon! Contact us for early access.', 'info');
    }
}

// Utility functions
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Get random color for dynamic elements
    getRandomColor() {
        const colors = [
            'var(--brainiac-color)',
            'var(--crusader-color)',
            'var(--mastermind-color)',
            'var(--hero-color)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
};

// Add CSS for animations
const animationStyles = `
    <style>
        .animate-in {
            animation: slideInUp 0.6s ease-out forwards;
        }

        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .scrolled {
            background-color: rgba(255, 255, 255, 0.98) !important;
            backdrop-filter: blur(20px);
        }

        .error {
            border-color: #ef4444 !important;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }

        .connection {
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .connection:hover {
            transform: scale(1.05);
        }

        header {
            transition: transform 0.3s ease;
        }

        .model-segment {
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .superpower-card {
            cursor: pointer;
        }

        /* Loading animation */
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .loading::after {
            content: '';
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid transparent;
            border-top: 2px solid currentColor;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-left: 8px;
        }

        /* Parallax effect for hero section */
        .hero {
            background-attachment: fixed;
        }

        @media (max-width: 768px) {
            .hero {
                background-attachment: scroll;
            }
        }
    </style>
`;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add animation styles
    document.head.insertAdjacentHTML('beforeend', animationStyles);
    
    // Initialize the application
    const app = new LearnLeadIntelligence();
    
    // Make assessment function globally available
    window.startAssessment = () => app.startAssessment();
    
    // Add click handler for assessment buttons
    document.querySelectorAll('a[href="#assessment"], .btn-primary').forEach(btn => {
        if (btn.textContent.includes('Assessment') || btn.textContent.includes('Take Assessment')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                app.startAssessment();
            });
        }
    });

    // Progressive enhancement for older browsers
    if (!window.IntersectionObserver) {
        // Fallback for browsers without Intersection Observer
        document.querySelectorAll('.pillar, .superpower-card, .law-card, .feature').forEach(el => {
            el.classList.add('animate-in');
        });
    }

    // Performance monitoring
    if (window.performance) {
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        });
    }
});

// Service Worker registration for PWA capabilities (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}