// ==================== GLOBAL VARIABLES ====================
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const scrollTopBtn = document.getElementById('scrollTop');
const preloader = document.getElementById('preloader');

// ==================== PRELOADER ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 1500);
});

// ==================== CUSTOM CURSOR ====================
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: 'forwards' });
});

// Cursor hover effects
document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'scale(1.5)';
        cursorOutline.style.transform = 'scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'scale(1)';
        cursorOutline.style.transform = 'scale(1)';
    });
});

// ==================== NAVIGATION ====================
// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Scroll to top button
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll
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

// ==================== TYPING EFFECT ====================
const typedTextSpan = document.querySelector('.typed-text');
const texts = [
    'Electrical Engineer',
    'EV Enthusiast',
    'IoT Developer',
    'MATLAB Expert',
    'Renewable Energy Advocate'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 200;
let erasingDelay = 100;
let newTextDelay = 2000;

function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typedTextSpan.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = erasingDelay;
    } else {
        typedTextSpan.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 200;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingDelay = newTextDelay;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingDelay = 500;
    }
    
    setTimeout(type, typingDelay);
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, newTextDelay);
});

// ==================== PARTICLES ANIMATION ====================
const particlesContainer = document.getElementById('particles');
const particleCount = 50;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 3 + 1 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2})`;
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 5 + 's';
    particlesContainer.appendChild(particle);
}

// ==================== COUNTER ANIMATION ====================
const counters = document.querySelectorAll('.counter');
let hasAnimated = false;

function animateCounters() {
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = current.toFixed(1);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toFixed(1);
            }
        };
        
        updateCounter();
    });
}

// ==================== SCROLL ANIMATIONS ====================
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate counters when about section is visible
            if (entry.target.closest('.about-stats') && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
            }
            
            // Animate skill bars
            if (entry.target.classList.contains('skill-category')) {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress + '%';
                });
            }
        }
    });
}, {
    threshold: 0.1
});

animateElements.forEach(el => observer.observe(el));

// ==================== PROJECT FILTERING ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            const categories = card.getAttribute('data-category').split(' ');
            
            if (filterValue === 'all' || categories.includes(filterValue)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ==================== PROJECT MODAL ====================
const projectModal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

const projectDetails = {
    microgrid: {
        title: '100 kW Microgrid Simulation',
        description: 'Comprehensive microgrid system design and simulation using MATLAB/Simulink, integrating renewable energy sources with advanced power management and grid stability analysis.',
        features: [
            'Renewable energy integration (Solar PV + Wind)',
            'Battery energy storage system (BESS)',
            'Real-time power flow analysis',
            'Grid stability and frequency control',
            'Load forecasting and demand response',
            'MPPT algorithms for optimal power extraction'
        ],
        tech: ['MATLAB', 'Simulink', 'Power Systems Toolbox', 'SimPowerSystems'],
        challenges: 'Managing intermittent renewable sources, ensuring grid stability, optimizing battery charging/discharging cycles.',
        outcome: 'Successfully simulated 100kW microgrid with 95% renewable penetration and improved grid stability by 30%.'
    },
    sensor: {
        title: 'Smart Bathroom Lighting System',
        description: 'IoT-based automated lighting solution using IR sensors for motion detection, reducing energy consumption by 70%.',
        features: [
            'IR motion detection',
            'Automatic on/off control',
            'Ambient light sensing',
            'Energy consumption monitoring',
            'Mobile app control (optional)',
            'Low power consumption'
        ],
        tech: ['Arduino Uno', 'IR Sensor', 'Relay Module', 'LED Lighting', 'C++'],
        challenges: 'False trigger prevention, optimal sensor placement, power management.',
        outcome: 'Reduced energy wastage by 70%, installed in 5+ locations with 99% uptime.'
    },
    car: {
        title: 'Autonomous Obstacle Avoiding Car',
        description: 'Self-navigating robotic car using ultrasonic sensors and real-time path planning algorithms.',
        features: [
            'Ultrasonic distance sensing',
            'Real-time obstacle detection',
            'Autonomous navigation',
            'Motor speed control',
            'Multiple sensor array',
            'Emergency stop mechanism'
        ],
        tech: ['Arduino', 'HC-SR04 Ultrasonic', 'L298N Motor Driver', 'DC Motors'],
        challenges: 'Sensor accuracy, turning angle calculations, multi-obstacle scenarios.',
        outcome: 'Successfully navigated complex paths with 95% obstacle avoidance rate.'
    },
    fan: {
        title: 'Temperature-Based Fan Controller',
        description: 'Smart climate control system with PWM-based fan speed regulation based on ambient temperature.',
        features: [
            'Temperature sensing',
            'PWM speed control',
            'LCD display',
            'Multiple fan modes',
            'Energy efficient operation',
            'Over-temperature protection'
        ],
        tech: ['Arduino', 'LM35 Temperature Sensor', 'PWM', 'LCD Display', '12V DC Fan'],
        challenges: 'Smooth speed transitions, temperature hysteresis, noise reduction.',
        outcome: 'Achieved 40% energy savings with precise temperature control ±1°C.'
    },
    transformer: {
        title: 'Step-Down Transformer Design',
        description: 'Custom transformer design with comprehensive testing and efficiency analysis.',
        features: [
            'Core design calculation',
            'Winding design',
            'Efficiency testing',
            'Load analysis',
            'Thermal performance',
            'Voltage regulation study'
        ],
        tech: ['Power Electronics', 'Magnetic Design', 'Testing Equipment'],
        challenges: 'Core saturation prevention, minimizing losses, thermal management.',
        outcome: 'Achieved 92% efficiency with proper voltage regulation under varying loads.'
    },
    edubaean: {
        title: 'Edubaean - Interactive Learning Platform',
        description: 'Educational platform integrating IoT devices for hands-on learning experiences in electronics and programming.',
        features: [
            'Interactive tutorials',
            'IoT lab simulations',
            'Real-time sensor data',
            'Project sharing platform',
            'Video lessons',
            'Progress tracking'
        ],
        tech: ['Web Development', 'IoT Integration', 'Arduino', 'JavaScript', 'Node.js'],
        challenges: 'Real-time data synchronization, platform scalability, user engagement.',
        outcome: 'Platform used by 100+ students for electronics projects and learning.'
    }
};

function openProjectModal(projectId) {
    const project = projectDetails[projectId];
    
    modalBody.innerHTML = `
        <h2 style="font-size: 2rem; margin-bottom: 1.5rem; background: var(--gradient-1); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            ${project.title}
        </h2>
        <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
            ${project.description}
        </p>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            <i class="fas fa-star" style="color: var(--primary-color); margin-right: 0.5rem;"></i>
            Key Features
        </h3>
        <ul style="margin-bottom: 2rem; color: var(--text-secondary); line-height: 2;">
            ${project.features.map(f => `<li style="margin-left: 1.5rem;">• ${f}</li>`).join('')}
        </ul>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            <i class="fas fa-tools" style="color: var(--primary-color); margin-right: 0.5rem;"></i>
            Technologies Used
        </h3>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem;">
            ${project.tech.map(t => `
                <span style="background: rgba(99, 102, 241, 0.1); color: var(--primary-color); 
                padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; border: 1px solid rgba(99, 102, 241, 0.3);">
                    ${t}
                </span>
            `).join('')}
        </div>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            <i class="fas fa-exclamation-triangle" style="color: var(--accent-color); margin-right: 0.5rem;"></i>
            Challenges
        </h3>
        <p style="color: var(--text-secondary); margin-bottom: 2rem; line-height: 1.8;">
            ${project.challenges}
        </p>
        
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
            <i class="fas fa-trophy" style="color: var(--accent-color); margin-right: 0.5rem;"></i>
            Outcome
        </h3>
        <p style="color: var(--text-secondary); line-height: 1.8;">
            ${project.outcome}
        </p>
    `;
    
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Show success message (in real implementation, this would send to a server)
    alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`);
    
    contactForm.reset();
});

// ==================== SCROLL TO TOP ====================
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== PROFILE IMAGE LOADER ====================
// Since we're creating this portfolio from scratch, we'll handle the image gracefully
const heroImage = document.getElementById('heroImage');
if (heroImage) {
    // Try to load the uploaded image
    fetch('/mnt/user-data/uploads/WhatsApp_Image_2026-02-21_at_23_03_45.jpeg')
        .then(() => {
            heroImage.src = '/mnt/user-data/uploads/WhatsApp_Image_2026-02-21_at_23_03_45.jpeg';
        })
        .catch(() => {
            // If image not found, create a stylish placeholder
            heroImage.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%; height: 100%; border-radius: 50%;
                background: var(--gradient-1);
                display: flex; align-items: center; justify-content: center;
                font-size: 8rem; color: white; font-weight: 700;
            `;
            placeholder.textContent = 'MS';
            heroImage.parentElement.appendChild(placeholder);
        });
}

// ==================== FORM INPUT ANIMATIONS ====================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.setAttribute('placeholder', ' ');
});

// ==================== INITIALIZE ====================
console.log('%c Portfolio Loaded Successfully! ', 'background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 10px 20px; border-radius: 5px; font-size: 16px; font-weight: bold;');
console.log('%c Designed & Built by Muskan Singh ', 'color: #667eea; font-size: 14px;');
