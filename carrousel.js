function autoplayCarousel() {
    const carouselEl = document.getElementById("carousel");
    const slideContainerEl = carouselEl.querySelector("#slide-container");
    const slides = Array.from(carouselEl.querySelectorAll(".slide"));
    const indicators = Array.from(carouselEl.querySelectorAll(".slide-indicator"));
    const backButtonEl = document.querySelector("#back-button");
    const forwardButtonEl = document.querySelector("#forward-button");

    let currentPage = 0;
    let autoplay = null;

    const getMetrics = () => {
        const slideWidth = slides[0].offsetWidth;
        const cardsPerView = Math.max(1, Math.round(slideContainerEl.clientWidth / slideWidth));
        const totalPages = Math.ceil(slides.length / cardsPerView);
        return { cardsPerView, totalPages };
    };

    const updateIndicators = () => {
        const activeEl = carouselEl.querySelector(".slide-indicator.active");
        if (activeEl) {
            activeEl.classList.remove("active");
        }
        if (indicators[currentPage]) {
            indicators[currentPage].classList.add("active");
        }
    };

    const goToPage = (page) => {
        const { cardsPerView, totalPages } = getMetrics();
        if (page >= totalPages) {
            currentPage = 0;
        } else if (page < 0) {
            currentPage = totalPages - 1;
        } else {
            currentPage = page;
        }
        const targetIndex = Math.min(currentPage * cardsPerView, slides.length - 1);
        const targetSlide = slides[targetIndex];
        const offset = targetSlide.offsetLeft - slideContainerEl.offsetLeft;
        slides.forEach((slide) => {
            slide.style.transform = `translate(-${offset}px, 0)`;
        });
        updateIndicators();
    };

    const stopAutoplay = () => {
        if (autoplay !== null) {
            clearInterval(autoplay);
            autoplay = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        autoplay = setInterval(() => goToPage(currentPage + 1), 3000);
    };

    backButtonEl.addEventListener("click", (e) => {
        e.preventDefault();
        goToPage(currentPage - 1);
        startAutoplay();
    });

    forwardButtonEl.addEventListener("click", (e) => {
        e.preventDefault();
        goToPage(currentPage + 1);
        startAutoplay();
    });

    indicators.forEach((dot, index) => {
        dot.addEventListener("click", (e) => {
            e.preventDefault();
            goToPage(index);
            startAutoplay();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.code === "ArrowLeft") {
            goToPage(currentPage - 1);
            startAutoplay();
        } else if (e.code === "ArrowRight") {
            goToPage(currentPage + 1);
            startAutoplay();
        }
    });

    window.addEventListener("resize", () => {
        const { totalPages } = getMetrics();
        if (currentPage >= totalPages) {
            currentPage = totalPages - 1;
        }
        goToPage(currentPage);
    });

    carouselEl.addEventListener("mouseenter", stopAutoplay);
    carouselEl.addEventListener("mouseleave", startAutoplay);

    goToPage(0);
    startAutoplay();
}

autoplayCarousel();
