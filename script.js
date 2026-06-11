// ========================
// Theme Toggle
// ========================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light-mode';
if (currentTheme === 'dark-mode') {
    document.body.classList.add('dark-mode');
    updateThemeIcon();
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    updateThemeIcon();
    
    // Save preference
    const theme = document.body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', theme);
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========================
// Mobile Navigation
// ========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========================
// Smooth Scrolling for Navigation Links
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================
// Typing Animation
// ========================
function typeWriter() {
    const phrases = [
        'Full Stack Developer',
        'UI/UX Designer',
        'Problem Solver',
        'Tech Enthusiast',
        'Web Developer'
    ];
    
    const typingElement = document.getElementById('typing');
    const cursor = document.querySelector('.cursor');
    let phraseIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const delayBetweenPhrases = 2000;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            letterIndex--;
        } else {
            letterIndex++;
        }

        typingElement.textContent = currentPhrase.substring(0, letterIndex);

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && letterIndex === currentPhrase.length) {
            speed = delayBetweenPhrases;
            isDeleting = true;
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = typingSpeed;
        }

        setTimeout(type, speed);
    }

    type();
}

// Start typing animation when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', typeWriter);
} else {
    typeWriter();
}

// ========================
// Counter Animation
// ========================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                const target = parseInt(entry.target.dataset.target);
                let current = 0;
                const increment = target / 30;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 30);
                entry.target.dataset.counted = true;
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    counters.forEach(counter => observer.observe(counter));
}

document.addEventListener('DOMContentLoaded', animateCounters);

// ========================
// Back to Top Button
// ========================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================
// Toast Notifications
// ========================
function showToast(message, type = 'success', duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ========================
// Contact Form with Enhanced Validation
// ========================
const contactForm = document.getElementById('contactForm');

// Enhanced form validation with real-time feedback
function validateContactForm(form) {
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const messageInput = form.querySelector('textarea');
    
    let isValid = true;
    
    // Name validation
    if (!nameInput.value.trim()) {
        showFieldError(nameInput, 'Name is required');
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        showFieldError(nameInput, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearFieldError(nameInput);
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        showFieldError(emailInput, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        showFieldError(emailInput, 'Please enter a valid email');
        isValid = false;
    } else {
        clearFieldError(emailInput);
    }
    
    // Message validation
    if (!messageInput.value.trim()) {
        showFieldError(messageInput, 'Message is required');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        showFieldError(messageInput, 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearFieldError(messageInput);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    let errorDiv = field.parentElement.querySelector('.field-error');
    if (!errorDiv) {
        errorDiv = document.createElement('small');
        errorDiv.className = 'field-error';
        field.parentElement.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    field.style.borderColor = '#ef4444';
}

function clearFieldError(field) {
    const errorDiv = field.parentElement.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
    field.style.borderColor = '';
}

// Real-time validation on input
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.type === 'text') {
                if (this.value.trim().length > 0) clearFieldError(this);
            } else if (this.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value.trim().length > 0 && emailRegex.test(this.value)) clearFieldError(this);
            } else if (this.tagName === 'TEXTAREA') {
                if (this.value.trim().length > 0) clearFieldError(this);
            }
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateContactForm(contactForm)) {
            showToast('Message sent successfully!', 'success');
            contactForm.reset();
            inputs.forEach(clearFieldError);
        } else {
            showToast('Please fix the errors above', 'error');
        }
    });
}

// ========================
// Newsletter Form (Enhanced)
// ========================
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    const newsLetterInput = newsletterForm.querySelector('input[type="email"]');
    
    function validateNewsletterEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const email = newsLetterInput.value.trim();
        
        if (!email) {
            showFieldError(newsLetterInput, 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            showFieldError(newsLetterInput, 'Please enter a valid email');
            return false;
        } else {
            clearFieldError(newsLetterInput);
            return true;
        }
    }
    
    newsLetterInput.addEventListener('blur', validateNewsletterEmail);
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateNewsletterEmail()) {
            showToast('Subscribed successfully!', 'success');
            newsletterForm.reset();
        } else {
            showToast('Please fix the errors above', 'error');
        }
    });
}

// ========================
// Resume Download
// ========================
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Create a fake resume for demonstration
        const resumeContent = `
Mohammed Shazan
Full Stack Developer | Designer | Problem Solver

PROFESSIONAL SUMMARY
Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications.

SKILLS
- Frontend: HTML/CSS, JavaScript, React, Vue.js, TypeScript
- Backend: Node.js, Python, Express, MongoDB, PostgreSQL
- Tools: Git, Docker, AWS, Figma, Agile

EXPERIENCE
Senior Full Stack Developer (2022 - Present)
- Led development of large-scale applications
- Managed team of developers
- Optimized application performance

Full Stack Developer (2020 - 2022)
- Developed multiple web applications and APIs
- Collaborated with cross-functional teams

EDUCATION
Bachelor of Computer Science (2019 - 2020)
University of Technology

CONTACT
Email: mohammedshazan888@gmail.com
Phone: 7795074171
Location: Bangalore, India
        `;
        
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
        element.setAttribute('download', 'Mohammed_Shazan_Resume.txt');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        
        showToast('Resume downloaded!', 'success');
    });
}

// ========================
// Project Filter
// ========================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.dataset.filter;
        
        projectCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hidden');
            } else {
                const categories = card.dataset.category.split(' ');
                if (categories.includes(filterValue)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// ========================
// Project Modal
// ========================
const projectModal = document.getElementById('projectModal');
const projectViewBtns = document.querySelectorAll('.project-view-btn');
const modalClose = document.querySelector('.modal-close');

const projectData = {
    1: {
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.',
        image: 'images/project1.jpg',
        tags: ['React', 'Node.js', 'MongoDB']
    },
    2: {
        title: 'Task Management App',
        description: 'Collaborative task management tool with real-time updates, team collaboration, and progress tracking.',
        image: 'images/project2.jpg',
        tags: ['Vue.js', 'Firebase', 'CSS3']
    },
    3: {
        title: 'Analytics Dashboard',
        description: 'Data visualization dashboard with real-time analytics, interactive charts, and comprehensive reporting.',
        image: 'images/project3.jpg',
        tags: ['React', 'D3.js', 'TypeScript']
    }
};

projectViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.dataset.project;
        const project = projectData[projectId];
        
        if (project) {
            document.getElementById('modalImage').src = project.image;
            document.getElementById('modalTitle').textContent = project.title;
            document.getElementById('modalDescription').textContent = project.description;
            
            const tagsContainer = document.getElementById('modalTags');
            tagsContainer.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');
            
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

modalClose.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ========================
// Testimonials Carousel
// ========================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialCards[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
});

// Auto-rotate testimonials every 5 seconds
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ========================
// Utility: Debounce Function for Performance
// ========================
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// ========================
// Active Navigation Link (Optimized with Debounce)
// ========================
const sections = document.querySelectorAll('section[id]');

const updateActiveNav = debounce(() => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 300) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        link.setAttribute('aria-current', 'false');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });
}, 100);

window.addEventListener('scroll', updateActiveNav);

// ========================
// Parallax Scrolling (Optimized with Debounce)
// ========================
function parallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
        const scrollPosition = window.scrollY;
        const parallaxValue = element.dataset.parallax;
        element.style.backgroundPosition = `center ${scrollPosition * parallaxValue}px`;
    });
}

const optimizedParallax = debounce(parallax, 16);
window.addEventListener('scroll', optimizedParallax);

// ========================
// Scroll Animations (Enhanced)
// ========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.project-card, .skill-category, .gallery-item, .timeline-item, .testimonial-card').forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(element);
});

// ========================
// Navbar Shadow on Scroll (Optimized)
// ========================
const navbar = document.querySelector('.navbar');
let lastScrollY = 0;

const updateNavbarShadow = debounce(() => {
    if (window.scrollY > 0 && lastScrollY === 0) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else if (window.scrollY === 0) {
        navbar.style.boxShadow = 'none';
    }
    lastScrollY = window.scrollY;
}, 50);

window.addEventListener('scroll', updateNavbarShadow);

// ========================
// Lazy Loading (Advanced)
// ========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.removeAttribute('aria-busy');
                }
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================
// Tooltip Effect for Skills (Enhanced)
// ========================
const skillBadges = document.querySelectorAll('.skill-badge');

skillBadges.forEach(badge => {
    badge.style.cursor = 'pointer';
    badge.setAttribute('role', 'button');
    badge.setAttribute('tabindex', '0');
    
    function activateBadge() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
    }
    
    function deactivateBadge() {
        this.style.transform = 'scale(1) translateY(0)';
    }
    
    badge.addEventListener('mouseenter', activateBadge);
    badge.addEventListener('mouseleave', deactivateBadge);
    badge.addEventListener('focus', activateBadge);
    badge.addEventListener('blur', deactivateBadge);
    badge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            activateBadge.call(badge);
            setTimeout(() => deactivateBadge.call(badge), 300);
        }
    });
});

// ========================
// Hover effect for project cards (Enhanced for Accessibility)
// ========================
document.querySelectorAll('.project-card').forEach(card => {
    card.setAttribute('role', 'article');
    
    function elevateCard() {
        this.style.transform = 'translateY(-10px)';
    }
    
    function resetCard() {
        this.style.transform = 'translateY(0)';
    }
    
    card.addEventListener('mouseenter', elevateCard);
    card.addEventListener('mouseleave', resetCard);
    card.addEventListener('focus-within', elevateCard);
    card.addEventListener('focusout', resetCard);
});

// ========================
// Initialize on Page Load
// ========================
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Handle image loading with better error handling
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('error', function() {
                this.classList.add('image-failed');
                // If image fails to load, show the fallback placeholder
                if (this.classList.contains('avatar-img') && this.parentElement) {
                    const fallback = this.parentElement.querySelector('.avatar-fallback');
                    if (fallback) fallback.style.display = 'flex';
                } else if (this.classList.contains('project-img') && this.nextElementSibling) {
                    this.nextElementSibling.style.display = 'flex';
                }
            });
            
            img.addEventListener('load', function() {
                this.classList.remove('image-failed');
                this.style.display = 'block';
                this.setAttribute('aria-label', this.alt || 'Image');
            });
            
            // Add loading state
            img.setAttribute('aria-busy', 'true');
        });
        
        // Add ARIA labels to interactive elements
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            if (!btn.getAttribute('aria-label') && btn.textContent) {
                btn.setAttribute('aria-label', btn.textContent.trim());
            }
        });
        
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            if (!link.getAttribute('aria-label') && link.textContent) {
                link.setAttribute('aria-label', link.textContent.trim());
            }
        });
        
    } catch (error) {
        console.error('Error during initialization:', error);
    }
});

// ========================
// Responsive Utilities (Enhanced for Touch Devices)
// ========================
function isMobileDevice() {
    return window.innerWidth <= 768;
}

function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// Add touch device indicators
if (isTouchDevice()) {
    document.documentElement.classList.add('touch-device');
}

if (isMobileDevice()) {
    document.documentElement.classList.add('mobile-device');
}

// Handle window resize with debounce
const handleResize = debounce(() => {
    if (!isMobileDevice()) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}, 250);

window.addEventListener('resize', handleResize);

// ========================
// Enhanced Keyboard Navigation
// ========================
document.addEventListener('keydown', (e) => {
    // ESC key to close modal
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Tab key focus management in modal
    if (e.key === 'Tab' && projectModal.classList.contains('active')) {
        const focusableElements = projectModal.querySelectorAll('button, a, input, textarea');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
    
    // Smooth scroll with keyboard
    if (e.key === 'Home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        e.preventDefault();
    }
    if (e.key === 'End') {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        e.preventDefault();
    }
});
});

// ========================
// Chatbot Functionality
// ========================
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotBadge = document.getElementById('chatbotBadge');

let chatbotOpen = false;

// Chatbot responses database
const chatbotResponses = {
    'hello': 'Hi there! 👋 How can I help you today?',
    'hi': 'Hello! 👋 What would you like to know?',
    'hey': 'Hey! 😊 Feel free to ask me anything!',
    
    'projects': 'Mohammed has completed 50+ projects! Check the Projects section to see featured work including:\n• E-Commerce Platform\n• Task Management App\n• Analytics Dashboard',
    'project': 'Mohammed has completed 50+ projects! Check the Projects section to see featured work including:\n• E-Commerce Platform\n• Task Management App\n• Analytics Dashboard',
    
    'skills': 'Mohammed is skilled in:\n• Frontend: React, Vue.js, JavaScript, TypeScript\n• Backend: Node.js, Python, Express\n• Tools: Docker, AWS, Git, Figma',
    'skill': 'Mohammed is skilled in:\n• Frontend: React, Vue.js, JavaScript, TypeScript\n• Backend: Node.js, Python, Express\n• Tools: Docker, AWS, Git, Figma',
    
    'experience': 'Mohammed has 5+ years of development experience:\n• Senior Full Stack Developer (2022-Present)\n• Full Stack Developer (2020-2022)\n• Bachelor in Computer Science',
    'work': 'Mohammed has 5+ years of development experience:\n• Senior Full Stack Developer (2022-Present)\n• Full Stack Developer (2020-2022)\n• Bachelor in Computer Science',
    
    'contact': 'You can reach Mohammed at:\n📧 mohammedshazan888@gmail.com\n📞 7795074171\n📍 Bangalore, India',
    'email': 'Contact: mohammedshazan888@gmail.com',
    'phone': 'Contact: 7795074171',
    
    'react': 'Mohammed is proficient in React! He has built several React-based projects including e-commerce platforms and analytics dashboards.',
    'vue': 'Mohammed has experience with Vue.js! He has developed task management apps and other interactive applications using Vue.',
    'python': 'Mohammed is experienced with Python for backend development!',
    'node': 'Mohammed is skilled in Node.js for building scalable backend applications!',
    
    'testimonials': 'Check the Testimonials section to see what clients say about working with Mohammed!',
    'certification': 'Mohammed has several certifications:\n🏆 React Pro\n🏆 AWS Developer\n🏆 JavaScript Expert',
    
    'help': 'I can help you with:\n• Projects\n• Skills\n• Experience\n• Contact info\n• Technologies\n• Ask anything!',
    'what can you do': 'I can help you with:\n• Projects\n• Skills\n• Experience\n• Contact info\n• Technologies\n• Ask anything!',
    
    'thank you': 'You\'re welcome! 😊',
    'thanks': 'Happy to help! 😊',
    'bye': 'Goodbye! Feel free to chat again! 👋',
    'goodbye': 'See you later! 👋'
};

function toggleChatbot() {
    chatbotOpen = !chatbotOpen;
    if (chatbotOpen) {
        chatbotContainer.classList.add('open');
        chatbotInput.focus();
        chatbotBadge.style.display = 'none';
    } else {
        chatbotContainer.classList.remove('open');
    }
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    if (isUser) {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    }
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getBotResponse(userInput) {
    const input = userInput.toLowerCase().trim();
    
    // Check for exact matches first
    if (chatbotResponses[input]) {
        return chatbotResponses[input];
    }
    
    // Check for partial matches
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (input.includes(key)) {
            return response;
        }
    }
    
    // Default responses
    const defaultResponses = [
        'That\'s interesting! 🤔 You might want to check the projects or skills section for more details.',
        'Great question! 💡 Feel free to explore different sections or ask me about projects, skills, or contact info.',
        'I\'m here to help! 😊 Try asking about projects, skills, experience, or how to contact Mohammed.',
        'That\'s a good point! You can also reach out to Mohammed directly through the contact form.',
        'Interesting! 🎯 Want to know more about Mohammed\'s work or skills?'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function sendMessage() {
    const message = chatbotInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    chatbotInput.value = '';
    
    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p><span class="typing-dots">
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite;"></span>
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite 0.2s;"></span>
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite 0.4s;"></span>
            </span></p>
        </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    
    // Simulate bot response delay
    setTimeout(() => {
        chatbotMessages.removeChild(typingDiv);
        const response = getBotResponse(message);
        addMessage(response, false);
    }, 600);
}

// Event listeners
chatbotToggle.addEventListener('click', toggleChatbot);
chatbotClose.addEventListener('click', toggleChatbot);

chatbotSend.addEventListener('click', sendMessage);
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    // Chatbot is already initialized in HTML
});
