
console.log("✅ site.js loaded!");
console.log("Document ready state:", document.readyState);
console.log("DOM content:", document.body ? "✓ Body exists" : "❌ Body NOT found");

// Check if form exists IMMEDIATELY
const formCheck = document.getElementById("contactForm");
console.log("Form element on page load:", formCheck ? "✓ FOUND" : "❌ NOT FOUND");

// Initialize Lucide Icons
lucide.createIcons();

// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate(
        {
            left: `${posX}px`,
            top: `${posY}px`,
        },
        { duration: 500, fill: "forwards" }
    );
});

// Hover effect for cursor
const interactiveElements = document.querySelectorAll(
    "a, button, .skill-card, .project-card"
);
interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () =>
        cursorOutline.classList.add("hover")
    );
    el.addEventListener("mouseleave", () =>
        cursorOutline.classList.remove("hover")
    );
});

// Particle System
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const particleCount = Math.min(window.innerWidth / 10, 100);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();

        // Connect particles
        for (let j = index + 1; j < particles.length; j++) {
            const dx = particles[j].x - particle.x;
            const dy = particles[j].y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 100)
                    })`;
                ctx.lineWidth = 1;
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animateParticles);
}
animateParticles();

// Typing Effect
const typingText = document.getElementById("typingText");
const phrases = [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "JS Expert",
    "BackEnd Developer",
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}
typeEffect();

// Scroll Reveal
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");

                // Animate progress bars
                const progressBars =
                    entry.target.querySelectorAll(".progress-bar");
                progressBars.forEach((bar) => {
                    setTimeout(() => {
                        bar.style.width = bar.dataset.width;
                    }, 200);
                });

                // Animate counters
                const counters = entry.target.querySelectorAll("[data-count]");
                counters.forEach((counter) => {
                    const target = parseInt(counter.dataset.count);
                    const duration = 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + (target >= 1000 ? "+" : "+");
                        }
                    };
                    updateCounter();
                });
            }
        });
    },
    { threshold: 0.1 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Mobile Menu
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
});

mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    });
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

if (contactForm) {
    console.log("✓ Contact form found");
    
    contactForm.addEventListener("submit", (e) => {
        console.log("🔴 FORM SUBMIT EVENT TRIGGERED!");
        console.log("Form data:", new FormData(contactForm));
        
        // Get form values
        const nameInput = contactForm.querySelector('input[name="NewApplication.Name"]');
        const emailInput = contactForm.querySelector('input[name="NewApplication.Email"]');
        const messageInput = contactForm.querySelector('textarea[name="NewApplication.Message"]');
        
        console.log("Name value:", nameInput?.value);
        console.log("Email value:", emailInput?.value);
        console.log("Message value:", messageInput?.value);
        
        // Show toast
        toast.classList.remove("translate-y-20", "opacity-0");
        console.log("Toast shown");
    });
} else {
    console.error("❌ Contact form NOT found");
}

// 3D Card Effect
const cards3d = document.querySelectorAll(".skill-card");
cards3d.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
});

// Parallax Effect
window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll(".float");

    parallaxElements.forEach((el) => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
