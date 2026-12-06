const text = "First Year AIML Student";
let index = 0;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (typingElement && index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

// Back to Top Button

const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const canvas = document.getElementById("data-flow-bg");
const ctx = canvas.getContext("2d");

let particles = [];
let animationId;
const mouse = {
    x: null,
    y: null,
    radius: 150
};

window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
}

function createParticles() {
    particles = [];

    const count = Math.min(
        90,
        Math.floor(window.innerWidth / 12)
    );

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 2 + 1,
            speedX: Math.random() * 0.7 + 0.2,
            speedY: (Math.random() - 0.5) * 0.4
        });
    }
}

function animate() {
    ctx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    // Draw glowing particles
    particles.forEach((p, i) => {

        p.x += p.speedX;
        p.y += p.speedY;
        // Mouse interaction
if (mouse.x !== null && mouse.y !== null) {

    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < mouse.radius && distance > 0) {

        const force = (mouse.radius - distance) / mouse.radius;

        p.x += (dx / distance) * force * 3;
        p.y += (dy / distance) * force * 3;
    }
}

        if (p.x > window.innerWidth) p.x = 0;

        if (p.y < 0 || p.y > window.innerHeight) {
            p.speedY *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#00e5ff";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#00e5ff";
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
            const other = particles[j];

            const dx = p.x - other.x;
            const dy = p.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 130) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(other.x, other.y);

                ctx.strokeStyle =
                    `rgba(0, 229, 255, ${0.18 * (1 - distance / 130)})`;

                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    });

    ctx.shadowBlur = 0;

    // Digital data streams
    for (let i = 0; i < 12; i++) {
        const x = (i * 120 + Date.now() * 0.025) %
                  window.innerWidth;

        const y = (i * 95 + Date.now() * 0.04) %
                  window.innerHeight;

        ctx.fillStyle = "rgba(0, 229, 255, 0.25)";
        ctx.font = "12px monospace";
        ctx.fillText("01 10 11 00", x, y);
    }

    animationId = requestAnimationFrame(animate);
}

resizeCanvas();
animate();

window.addEventListener("resize", resizeCanvas);
