
/* ==========================================
   JOSRAM // CYBER INTELLIGENCE
   INTERACTIVE JAVASCRIPT SYSTEM
   ========================================== */


/* 1. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 2. FUTURISTIC TYPING ANIMATION */

const typingElement = document.getElementById("typing-text");

const professionalTitles = [
    "CYBERSECURITY STUDENT",
    "DIGITAL FORENSICS ENTHUSIAST",
    "CREATIVE TECHNOLOGIST",
    "SOFTWARE DEVELOPER",
    "TECHNOLOGY INNOVATOR"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeProfessionalTitle() {

    if (!typingElement) return;

    const currentTitle = professionalTitles[titleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {

            deleting = true;

            setTimeout(typeProfessionalTitle, 1800);
            return;
        }

    } else {

        typingElement.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            titleIndex =
                (titleIndex + 1) % professionalTitles.length;
        }
    }

    const speed = deleting ? 35 : 75;

    setTimeout(typeProfessionalTitle, speed);
}

typeProfessionalTitle();


/* 3. MOBILE NAVIGATION */

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navbar");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("show");

        const icon = menuButton.querySelector("i");

        if (navigation.classList.contains("show")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

    // Close menu after selecting a navigation link

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navigation.classList.remove("show");

            const icon = menuButton.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}


/* 4. DIGITAL PARTICLE NETWORK */

const canvas = document.createElement("canvas");

canvas.id = "cyber-canvas";

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "0";
canvas.style.opacity = "0.55";

document.body.prepend(canvas);

const context = canvas.getContext("2d");

let particles = [];

let mouse = {
    x: null,
    y: null
};

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* 5. CANVAS SIZE */

function resizeCanvas() {

    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * pixelRatio;
    canvas.height = window.innerHeight * pixelRatio;

    context.setTransform(
        pixelRatio, 0, 0, pixelRatio, 0, 0
    );

    createParticles();
}


/* 6. CREATE PARTICLES */

function createParticles() {

    particles = [];

    const particleCount = Math.min(
        70,
        Math.floor(window.innerWidth / 18)
    );

    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x: Math.random() * window.innerWidth,

            y: Math.random() * window.innerHeight,

            size: Math.random() * 2 + 1,

            speedX: (Math.random() - 0.5) * 0.5,

            speedY: (Math.random() - 0.5) * 0.5

        });

    }

}


/* 7. MOUSE MOVEMENT */

window.addEventListener("mousemove", function(event) {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

window.addEventListener("mouseout", function(event) {

    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }

});


/* 8. DRAW PARTICLES */

function drawParticles() {

    context.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(function(particle, index) {

        // Move particles

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        // Keep particles inside screen

        if (particle.x < 0 ||
            particle.x > window.innerWidth) {

            particle.speedX *= -1;

        }

        if (particle.y < 0 ||
            particle.y > window.innerHeight) {

            particle.speedY *= -1;

        }

        // Draw particle

        context.beginPath();

        context.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        context.fillStyle = "#00ff9d";
        context.fill();


        // Connect nearby particles

        for (let j = index + 1; j < particles.length; j++) {

            const other = particles[j];

            const distance = Math.hypot(
                particle.x - other.x,
                particle.y - other.y
            );

            if (distance < 130) {

                context.beginPath();

                context.moveTo(particle.x, particle.y);

                context.lineTo(other.x, other.y);

                context.strokeStyle =
                    `rgba(0, 183, 255, ${1 - distance / 130})`;

                context.lineWidth = 0.6;

                context.stroke();
            }

        }


        // Mouse interaction

        if (mouse.x !== null && mouse.y !== null) {

            const mouseDistance = Math.hypot(
                particle.x - mouse.x,
                particle.y - mouse.y
            );

            if (mouseDistance < 150) {

                context.beginPath();

                context.moveTo(particle.x, particle.y);

                context.lineTo(mouse.x, mouse.y);

                context.strokeStyle =
                    "rgba(0, 255, 157, 0.45)";

                context.lineWidth = 0.8;

                context.stroke();

            }

        }

    });

}


/* 9. ANIMATION LOOP */

function animateParticles() {

    if (document.hidden) {
        return;
    }

    drawParticles();

    if (!reducedMotion) {
        requestAnimationFrame(animateParticles);
    }

}

document.addEventListener("visibilitychange", function() {

    if (!document.hidden && !reducedMotion) {
        animateParticles();
    }

});

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

if (reducedMotion) {

    drawParticles();

} else {

    animateParticles();

}


/* 10. SECURITY: EXTERNAL LINKS */

const externalLinks = document.querySelectorAll(
    'a[target="_blank"]'
);

externalLinks.forEach(function(link) {

    link.setAttribute("rel", "noopener noreferrer");

});


console.log(
    "%c JOSRAM // CYBER INTELLIGENCE ",
    "background:#050914;color:#00ff9d;font-size:18px;padding:12px;"
);

console.log(
    "Digital identity initialized successfully."
);
