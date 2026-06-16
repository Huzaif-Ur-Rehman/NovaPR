// =========================
// DARK / LIGHT MODE
// =========================

const toggleBtn = document.getElementById("themeToggle");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

function animateCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;

        const update = () => {
            const increment = target / 100;

            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target + "+";
            }
        };

        update();
    });
}

// Trigger counter when visible
const statsSection = document.querySelector(".stats-section");

if (statsSection) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        });
    });

    observer.observe(statsSection);
}

// =========================
// TESTIMONIAL SLIDER
// =========================

const testimonials = document.querySelectorAll(".testimonial");
let currentIndex = 0;

function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove("active"));
    testimonials[index].classList.add("active");
}

if (testimonials.length > 0) {
    setInterval(() => {
        currentIndex++;
        if (currentIndex >= testimonials.length) {
            currentIndex = 0;
        }
        showTestimonial(currentIndex);
    }, 4000);
}

// =========================
// PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    const progressBar = document.getElementById("progressBar");

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }
});

// =========================
// SCROLL TO TOP
// =========================

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
    if (!scrollBtn) return;

    if (window.scrollY > 500) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// =========================
// CONTACT FORM HANDLING
// =========================

const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector("button");

        submitBtn.innerText = "Sending...";

        setTimeout(() => {
            alert("Thank you! Your message has been sent successfully.");
            form.reset();
            submitBtn.innerText = "Send Message";
        }, 1200);
    });
}

// =========================
// SMOOTH SCROLL LINKS
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// =========================
// NAVBAR EFFECT ON SCROLL
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(8,17,31,0.85)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.borderRadius = "20px";
        navbar.style.padding = "15px 20px";
        navbar.style.transition = "0.3s";
    } else {
        navbar.style.background = "transparent";
        navbar.style.padding = "25px 0";
    }
});

// =========================
// INITIAL LOG
// =========================

console.log("NovaPR Website Loaded Successfully 🚀");