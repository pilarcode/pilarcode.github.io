// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all sections and cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('.timeline-item, .education-card, .portfolio-item');
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    cards.forEach(card => {
        observer.observe(card);
    });
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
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

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const neuralNetwork = document.querySelector('.neural-network');
    
    if (hero && neuralNetwork) {
        const rate = scrolled * -0.5;
        neuralNetwork.style.transform = `translateY(${rate}px)`;
    }
});

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Add active class styles to CSS
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--text-primary) !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    .fade-in-up {
        animation: fadeInUp 0.6s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Portfolio item hover effects
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Skill tags animation
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Timeline item hover effects
document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        const marker = this.querySelector('.timeline-marker');
        if (marker) {
            marker.style.transform = 'scale(1.2)';
            marker.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.5)';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        const marker = this.querySelector('.timeline-marker');
        if (marker) {
            marker.style.transform = 'scale(1)';
            marker.style.boxShadow = 'none';
        }
    });
});

// Education card hover effects
document.querySelectorAll('.education-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.education-icon');
        if (icon) {
            icon.style.transform = 'rotate(5deg) scale(1.1)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.education-icon');
        if (icon) {
            icon.style.transform = 'rotate(0deg) scale(1)';
        }
    });
});

// Smooth reveal animation for sections
function revealOnScroll() {
    const reveals = document.querySelectorAll('.section-header, .about-content, .timeline, .education-grid, .portfolio-grid');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('fade-in-up');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero elements sequentially
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    .hero-title, .hero-subtitle, .hero-buttons {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    body.loaded .hero-title,
    body.loaded .hero-subtitle,
    body.loaded .hero-buttons {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(loadingStyle);

// Particle effect for hero section (optional enhancement)
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = 'rgba(99, 102, 241, 0.5)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '100%';
    particle.style.animation = 'float-up 3s linear infinite';
    
    document.querySelector('.hero').appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// Add particle animation styles
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float-up {
        0% {
            transform: translateY(0) scale(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Create particles periodically
setInterval(createParticle, 2000);

// Console welcome message
console.log(`
🚀 AI Engineer Portfolio Loaded Successfully!

Welcome to the future of AI engineering portfolios.
Built with passion, creativity, and cutting-edge web technologies.

Features:
✨ Modern minimalist design
🎨 Smooth animations and interactions
📱 Fully responsive layout
⚡ Optimized performance
🎯 Professional presentation

Connect with me to discuss AI projects and opportunities!
`);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    updateActiveNavLink();
    revealOnScroll();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// AI Chatbot Functionality
class AIChatbot {
    constructor() {
        this.isOpen = false;
        this.isTyping = false;
        this.knowledgeBase = {
            experience: {
                keywords: ['experience', 'work', 'job', 'career', 'employment', 'position', 'role'],
                response: `I have extensive experience in AI and machine learning:

• **Senior AI Engineer at TechCorp AI (2022-Present)**
  Leading ML initiatives and developing AI solutions for enterprise clients. Specializing in computer vision and NLP applications.

• **Machine Learning Engineer at DataFlow Systems (2020-2022)**
  Developed and deployed ML models for predictive analytics and recommendation systems. Implemented MLOps practices.

• **AI Research Assistant at University AI Lab (2018-2020)**
  Conducted research in deep learning and neural networks. Published papers on novel architectures for computer vision.

I've worked with technologies like Python, TensorFlow, PyTorch, Docker, AWS, and Kubernetes.`
            },
            skills: {
                keywords: ['skills', 'technologies', 'languages', 'tools', 'expertise', 'proficient', 'know'],
                response: `My core technical skills include:

**Programming Languages:**
• Python (primary language for ML/AI)
• JavaScript, SQL, R

**Machine Learning & AI:**
• TensorFlow, PyTorch, Scikit-learn
• Computer Vision (OpenCV, YOLO)
• Natural Language Processing
• Deep Learning & Neural Networks
• Reinforcement Learning

**Cloud & DevOps:**
• AWS, Google Cloud Platform
• Docker, Kubernetes
• MLOps, MLflow

**Data Science:**
• Pandas, NumPy, Matplotlib
• Jupyter Notebooks
• Statistical Analysis

**Other Tools:**
• Git, LaTeX, CUDA
• FastAPI, Streamlit

I'm constantly learning and staying updated with the latest AI technologies and research.`
            },
            projects: {
                keywords: ['projects', 'portfolio', 'work', 'applications', 'systems', 'built', 'developed'],
                response: `Here are some of my key projects:

**🤖 Computer Vision System**
Advanced object detection and recognition using YOLO and custom neural networks. Technologies: Python, OpenCV, PyTorch

**💬 NLP Chatbot**
Intelligent conversational AI using transformer models and natural language processing. Technologies: Python, Transformers, FastAPI

**📊 Predictive Analytics Platform**
End-to-end ML platform for business intelligence and forecasting. Technologies: Python, Scikit-learn, Streamlit

**🎮 Reinforcement Learning Agent**
Autonomous agent trained using deep reinforcement learning for complex decision making. Technologies: Python, Gym, TensorFlow

Each project demonstrates different aspects of AI/ML, from computer vision to natural language processing and reinforcement learning. I focus on creating practical, scalable solutions that solve real-world problems.`
            },
            education: {
                keywords: ['education', 'degree', 'university', 'college', 'school', 'academic', 'background', 'study'],
                response: `My educational background:

**🎓 Master of Science in Computer Science**
Stanford University (2018-2020)
• Specialized in Artificial Intelligence and Machine Learning
• Thesis: "Advanced Neural Network Architectures for Computer Vision"
• GPA: 3.9/4.0

**🎓 Bachelor of Science in Computer Science**
MIT (2014-2018)
• Major in Computer Science with minor in Mathematics
• Graduated with honors
• Completed research in algorithms and data structures

**📜 Certifications:**
• AWS Machine Learning Specialty
• Google Cloud AI Engineer
• Deep Learning Specialization by Andrew Ng
• Various other ML/AI certifications

My academic foundation provides me with strong theoretical knowledge that I apply to practical AI solutions.`
            },
            contact: {
                keywords: ['contact', 'email', 'linkedin', 'github', 'social', 'reach', 'connect', 'message'],
                response: `I'd love to connect! Here are my contact details:

**📧 Email:** ai.engineer@example.com
**💼 LinkedIn:** linkedin.com/in/ai-engineer
**🐙 GitHub:** github.com/ai-engineer
**🐦 Twitter:** @ai_engineer

Feel free to reach out for:
• Collaboration opportunities
• AI/ML project discussions
• Career opportunities
• Technical consultations
• Research partnerships

I'm always interested in connecting with fellow AI enthusiasts and professionals!`
            },
            general: {
                keywords: ['hello', 'hi', 'hey', 'how are you', 'what can you do', 'help'],
                response: `Hello! I'm your AI assistant, here to help you learn more about my background and expertise. 

I can tell you about:
• My work experience and career journey
• Technical skills and technologies I use
• Projects I've built and developed
• My educational background
• How to get in touch with me

Just ask me anything about my professional background, or use the quick question buttons above!`
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.showWelcomeMessage();
    }
    
    bindEvents() {
        // Toggle chatbot
        document.getElementById('chatbotToggle').addEventListener('click', () => {
            this.toggleChatbot();
        });
        
        // Close chatbot
        document.getElementById('chatbotClose').addEventListener('click', () => {
            this.closeChatbot();
        });
        
        // Send message
        document.getElementById('chatbotSend').addEventListener('click', () => {
            this.sendMessage();
        });
        
        // Enter key to send
        document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
        
        // Quick questions
        document.querySelectorAll('.quick-question').forEach(button => {
            button.addEventListener('click', (e) => {
                const question = e.target.dataset.question;
                this.addUserMessage(question);
                this.processMessage(question);
            });
        });
    }
    
    toggleChatbot() {
        this.isOpen = !this.isOpen;
        const container = document.getElementById('chatbotContainer');
        
        if (this.isOpen) {
            container.classList.add('active');
            document.getElementById('chatbotInput').focus();
        } else {
            container.classList.remove('active');
        }
    }
    
    closeChatbot() {
        this.isOpen = false;
        document.getElementById('chatbotContainer').classList.remove('active');
    }
    
    addUserMessage(message) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="message-content">
                <p>${this.escapeHtml(message)}</p>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    addBotMessage(message, showTyping = true) {
        if (showTyping) {
            this.showTypingIndicator();
        }
        
        setTimeout(() => {
            if (showTyping) {
                this.hideTypingIndicator();
            }
            
            const messagesContainer = document.getElementById('chatbotMessages');
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message bot-message';
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                </div>
            `;
            messagesContainer.appendChild(messageDiv);
            this.scrollToBottom();
        }, showTyping ? 1000 : 0);
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('chatbotMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    processMessage(message) {
        const lowerMessage = message.toLowerCase();
        let response = null;
        
        // Check each knowledge category
        for (const [category, data] of Object.entries(this.knowledgeBase)) {
            if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
                response = data.response;
                break;
            }
        }
        
        // If no specific match, provide general response
        if (!response) {
            response = `I understand you're asking about "${message}". Let me help you with that!

I can provide information about:
• My work experience and career
• Technical skills and technologies
• Projects I've developed
• Educational background
• Contact information

Could you please be more specific about what you'd like to know? You can also use the quick question buttons for common topics.`;
        }
        
        this.addBotMessage(response);
    }
    
    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (message && !this.isTyping) {
            this.addUserMessage(message);
            this.processMessage(message);
            input.value = '';
        }
    }
    
    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showWelcomeMessage() {
        // Welcome message is already in HTML
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AIChatbot();
});
