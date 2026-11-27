document.addEventListener("DOMContentLoaded", () => {
    // 1. Set Current Year in Footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Menu Toggle
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // 3. Dark / Light Mode Toggle
    const themeToggle = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector("i");

    // Check saved user theme preference
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme) {
        htmlElement.setAttribute("data-theme", savedTheme);
        updateThemeIcon(savedTheme);
    }

    themeToggle.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("portfolio-theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === "light") {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        } else {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        }
    }

    // 4. Typing Text Animation in Hero Section
    const typingText = document.getElementById("typing-text");
    const roles = [
        "Computer Science Student",
        "Frontend Web Developer",
        "Python Programmer",
        "AI & Tech Enthusiast"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    // Respect user reduced motion setting
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function typeEffect() {
        if (prefersReducedMotion) {
            typingText.textContent = roles[0];
            return;
        }

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 1800; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    // 5. Scroll Fade-In & Skill Progress Bar Animations
    const fadeElements = document.querySelectorAll(".fade-in");
    const progressBars = document.querySelectorAll(".progress-fill");

    const observerOptions = {
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Animate progress bar if inside this element
                const bar = entry.target.querySelector(".progress-fill");
                if (bar) {
                    const targetWidth = bar.getAttribute("data-width");
                    bar.style.width = targetWidth;
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => scrollObserver.observe(el));

    // 6. Active Navigation Link Highlight on Scroll
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // 7. Contact Form Validation (Frontend Demo)
    const contactForm = document.getElementById("contact-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formFeedback = document.getElementById("form-feedback");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formFeedback.style.display = "none";

        // Validate Name
        if (nameInput.value.trim().length < 2) {
            nameError.textContent = "Please enter your name (at least 2 characters).";
            isValid = false;
        }

        // Validate Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Validate Message
        if (messageInput.value.trim().length < 10) {
            messageError.textContent = "Please enter a message of at least 10 characters.";
            isValid = false;
        }

        // If valid, show frontend demo confirmation
        if (isValid) {
            formFeedback.className = "form-feedback success";
            formFeedback.innerHTML = `<i class="fas fa-check-circle"></i> Thank you, ${nameInput.value.trim()}! Your demo message has been validated.`;
            formFeedback.style.display = "block";
            contactForm.reset();
        }
    });

    // 8. Back to Top Button
    const backToTopBtn = document.getElementById("back-to-top");
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });
});