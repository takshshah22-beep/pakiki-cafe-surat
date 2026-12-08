document.addEventListener("DOMContentLoaded", function () {
    // 1. Slower, Smoother Intro Preloader
    const introOverlay = document.getElementById("intro-overlay");
    const skipIntroBtn = document.getElementById("skip-intro");
    const introTitle = document.getElementById("intro-item-title");
    const introImg = document.getElementById("intro-img");
    const introDots = document.querySelectorAll(".intro-dot");

    const introSlides = [
        { title: "Barrel Aged Cold Brew", img: "images/cold-brew.jpg" },
        { title: "Matcha Freddo", img: "images/matcha-freddo.jpg" },
        { title: "Avocado Cream Cheese Toast", img: "images/avocado-toast.jpg" },
        { title: "Japanese Katsu Curry", img: "images/katsu-curry.jpg" }
    ];

    let introStep = 0;

    if (introOverlay && introTitle && introImg) {
        const introTimer = setInterval(function () {
            introStep = (introStep + 1) % introSlides.length;
            introTitle.textContent = introSlides[introStep].title;
            introImg.setAttribute("src", introSlides[introStep].img);

            for (let i = 0; i < introDots.length; i++) {
                introDots[i].classList.remove("active");
            }
            if (introDots[introStep]) {
                introDots[introStep].classList.add("active");
            }
        }, 1000);

        function closeIntro() {
            clearInterval(introTimer);
            introOverlay.classList.add("hidden-intro");
        }

        setTimeout(closeIntro, 3800);

        if (skipIntroBtn) {
            skipIntroBtn.addEventListener("click", closeIntro);
        }
    }

    // 2. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }

    // 3. Gentle, Slow Smooth Scroll to Sections (Modules 6-8)
    const scrollButtons = document.querySelectorAll("[data-scroll-target]");
    let activeScrollTimer = null;

    function stopGentleScroll() {
        if (activeScrollTimer !== null) {
            clearInterval(activeScrollTimer);
            activeScrollTimer = null;
        }
    }

    function gentleScrollTo(targetId) {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) {
            return;
        }

        stopGentleScroll();

        if (mainNav && mainNav.classList.contains("open")) {
            mainNav.classList.remove("open");
        }

        const startY = window.scrollY;
        const headerOffset = targetId === "top" ? 0 : 96;
        const rawTargetY = targetId === "top" ? 0 : targetEl.getBoundingClientRect().top + startY - headerOffset;
        const targetY = Math.max(0, rawTargetY);
        const distance = targetY - startY;
        const duration = 1550;
        const stepMs = 16;
        let elapsed = 0;

        activeScrollTimer = setInterval(function () {
            elapsed = elapsed + stepMs;
            const progress = Math.min(1, elapsed / duration);
            const eased = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(0, startY + distance * eased);

            if (progress >= 1) {
                stopGentleScroll();
            }
        }, stepMs);
    }

    for (let i = 0; i < scrollButtons.length; i++) {
        scrollButtons[i].addEventListener("click", function () {
            const targetId = this.getAttribute("data-scroll-target");
            if (targetId) {
                gentleScrollTo(targetId);
            }
        });
    }

    window.addEventListener("wheel", stopGentleScroll);
    window.addEventListener("touchstart", stopGentleScroll);

    // 4. Smooth Scroll Reveal Animations (Module 7 scroll event)
    const revealElements = document.querySelectorAll(".reveal-up");

    function checkReveal() {
        for (let i = 0; i < revealElements.length; i++) {
            const top = revealElements[i].getBoundingClientRect().top;
            if (top < window.innerHeight - 50) {
                revealElements[i].classList.add("is-visible");
            }
        }
    }

    window.addEventListener("scroll", checkReveal);
    checkReveal();
});
