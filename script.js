document.addEventListener("DOMContentLoaded", function () {

    const greeting = document.querySelector("#greeting");
    const currentHour = new Date().getHours();

    let greetingText;

    if (currentHour >= 4 && currentHour < 11) {
        greetingText = "Good Morning, Welcome!";
    } else if (currentHour >= 11 && currentHour < 15) {
        greetingText = "Good Afternoon, Welcome!";
    } else if (currentHour >= 15 && currentHour < 18) {
        greetingText = "Good Evening, Welcome!";
    } else {
        greetingText = "Good Night, Welcome!";
    }

    if (greeting) {
        greeting.textContent = greetingText;
    }

    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Tutup navigasi" : "Buka navigasi"
            );

        });

        const navItems = navLinks.querySelectorAll("a");

        navItems.forEach(function (item) {

            item.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka navigasi");

            });

        });

    }

    const scrollTopButton = document.createElement("button");

    scrollTopButton.id = "scroll-top";
    scrollTopButton.className = "scroll-top";
    scrollTopButton.textContent = "↑";
    scrollTopButton.setAttribute("aria-label", "Kembali ke atas");

    document.body.appendChild(scrollTopButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }

    });

    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    const animatedElements = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .contact-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("fade-show");
                        entry.target.classList.remove("fade-hidden");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        animatedElements.forEach(function (element) {

            element.classList.add("fade-hidden");
            observer.observe(element);

        });

    }

    const footerText = document.querySelector(".footer p");

    if (footerText) {

        const currentYear = new Date().getFullYear();

        footerText.innerHTML =
            `&copy; ${currentYear} Ifa. Created with
            <span>HTML, CSS & JavaScript</span>.`;

    }

});
