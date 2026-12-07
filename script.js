
// ========================================
// KOUSAR.AI - PORTFOLIO JAVASCRIPT
// ========================================

// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        menuToggle.textContent =
            navLinks.classList.contains("open") ? "✕" : "☰";
    });
}

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }
    });
});

// ACTIVE NAVIGATION HIGHLIGHT

const sections = document.querySelectorAll("section[id]");
const navigationItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);

// BACK TO TOP BUTTON

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
    if (backToTop) {
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// FOOTER YEAR

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".glass-card, .section-heading, .timeline-item"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

// CONSOLE MESSAGE

console.log(
    "Welcome to KOUSAR.AI 🚀 Portfolio loaded successfully!"
);
