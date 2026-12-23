document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================================================
       1. EDITABLE TYPING EFFECT PHRASES
       // EDIT YOUR ROLES / TITLES IN THE ARRAY BELOW
    ========================================================================== */
    const typingPhrases = [
        "Data Analyst",
        "SQL & Python Developer",
        "Power BI & Tableau Specialist",
        "Business Intelligence Storyteller"
    ];

    const typingElement = document.getElementById("typing-text");
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typingElement) return;
        const currentPhrase = typingPhrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 45 : 95;

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1800; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % typingPhrases.length;
            typingSpeed = 400;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    /* ==========================================================================
       2. MOBILE NAVIGATION & STICKY NAVBAR
    ========================================================================== */
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        highlightActiveNav();
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu) {
                navMenu.classList.remove("active");
            }
        });
    });

    // Highlight active section in navbar on scroll
    const sections = document.querySelectorAll("section[id]");
    function highlightActiveNav() {
        const scrollPosition = window.scrollY + 140;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);

            if (activeLink) {
                if (scrollPosition >= top && scrollPosition < top + height) {
                    navLinks.forEach(l => l.classList.remove("active"));
                    activeLink.classList.add("active");
                }
            }
        });
    }

    /* ==========================================================================
       3. PROJECT CATEGORY FILTERING
    ========================================================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const cardTools = card.getAttribute("data-tools") || "";
                if (filterValue === "all" || cardTools.includes(filterValue)) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });

    /* ==========================================================================
       4. PROJECT SCREENSHOT LIGHTBOX PREVIEW
    ========================================================================== */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");
    const zoomButtons = document.querySelectorAll(".zoom-btn");

    zoomButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const imgSrc = btn.getAttribute("data-img");
            if (lightbox && lightboxImg && imgSrc) {
                lightboxImg.src = imgSrc;
                lightbox.classList.add("open");
            }
        });
    });

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener("click", () => {
            lightbox.classList.remove("open");
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove("open");
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
            lightbox.classList.remove("open");
        }
    });

    /* ==========================================================================
       5. COPY EMAIL & CONTACT FORM HANDLER
    ========================================================================== */
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const emailText = document.getElementById("email-text");

    if (copyEmailBtn && emailText) {
        copyEmailBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
                const originalHTML = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                setTimeout(() => {
                    copyEmailBtn.innerHTML = originalHTML;
                }, 2000);
            });
        });
    }

    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("sender-name").value.trim();
            const email = document.getElementById("sender-email").value.trim();
            const message = document.getElementById("sender-message").value.trim();

            // EDIT YOUR DESTINATION EMAIL ADDRESS HERE
            const recipientEmail = emailText ? emailText.textContent.trim() : "your.email@example.com";

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

            window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

            if (formStatus) {
                formStatus.textContent = "Opening your email client with your pre-filled message...";
            }
            contactForm.reset();
        });
    }

    /* ==========================================================================
       6. SCROLL REVEAL ANIMATION & FOOTER YEAR
    ========================================================================== */
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Auto-update footer year (EDIT FALLBACK YEAR IN index.html IF NEEDED)
    const yearElement = document.getElementById("current-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});