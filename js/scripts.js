const hero = document.querySelector(".hero");
const heroBackground = document.querySelector(".hero-background");
const header = document.querySelector(".site-header");

window.addEventListener("load", () => {
    hero.classList.add("is-loaded");
});

window.addEventListener(
    "scroll",
    () => {
        const scrollY = window.scrollY;

        if (heroBackground && scrollY < window.innerHeight) {
            heroBackground.style.transform =
                `translate3d(0, ${scrollY * 0.16}px, 0) scale(1.05)`;
        }

        if (header) {
            header.classList.toggle("is-scrolled", scrollY > 50);
        }
    },
    { passive: true }
);
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    const duration = Number(counter.dataset.duration) || 1500;

    let startTime = null;

    const updateCounter = (currentTime) => {
        if (!startTime) {
            startTime = currentTime;
        }

        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);

        /*
         * Ease-out:
         * на початку цифра змінюється швидше,
         * а наприкінці плавно пригальмовує.
         */
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(target * easedProgress);

        counter.textContent = currentValue.toLocaleString("en-US");

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
            return;
        }

        counter.textContent = target.toLocaleString("en-US");
        counter.closest(".stat-card")?.classList.add("is-counted");
    };

    requestAnimationFrame(updateCounter);
};

const counterObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            animateCounter(entry.target);
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.65
    }
);

counters.forEach((counter) => {
    counterObserver.observe(counter);
});

const craftsmanshipSection = document.querySelector(".craftsmanship");
const craftsmanshipImage = document.querySelector(
    ".craftsmanship-image img"
);

const updateCraftsmanshipParallax = () => {
    if (!craftsmanshipSection || !craftsmanshipImage) {
        return;
    }

    const sectionRect = craftsmanshipSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    /*
     * progress:
     * 0 — секція тільки входить у нижню частину екрана;
     * 1 — секція майже вийшла через верх.
     */
    const progress =
        (windowHeight - sectionRect.top) /
        (windowHeight + sectionRect.height);

    const limitedProgress = Math.max(0, Math.min(progress, 1));

    const translateY = (limitedProgress - 0.5) * 34;
    const scale = 1.04 + limitedProgress * 0.025;

    craftsmanshipImage.style.transform =
        `translateY(${translateY}px) scale(${scale})`;
};

let craftsmanshipAnimationFrame = null;

const handleCraftsmanshipScroll = () => {
    if (craftsmanshipAnimationFrame) {
        return;
    }

    craftsmanshipAnimationFrame = requestAnimationFrame(() => {
        updateCraftsmanshipParallax();
        craftsmanshipAnimationFrame = null;
    });
};

window.addEventListener("scroll", handleCraftsmanshipScroll, {
    passive: true
});

window.addEventListener("resize", updateCraftsmanshipParallax);

updateCraftsmanshipParallax();

const signatureCards = document.querySelectorAll(".signature-card");

signatureCards.forEach((card) => {
    const image = card.querySelector(".signature-image img");

    if (!image) {
        return;
    }

    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const offsetX = (mouseX / rect.width - 0.5) * 10;
        const offsetY = (mouseY / rect.height - 0.5) * 10;

        image.style.transform =
            `translate(${offsetX}px, ${offsetY}px) scale(1.055)`;
    });

    card.addEventListener("mouseleave", () => {
        image.style.transform = "";
    });
});

const customCursor = document.querySelector(".custom-cursor");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

const supportsCustomCursor = window.matchMedia(
    "(pointer: fine)"
).matches;

if (
    supportsCustomCursor &&
    customCursor &&
    cursorDot &&
    cursorRing
) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.transform =
            `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

        customCursor.classList.add("is-visible");
    });

    const animateCursorRing = () => {
        /*
         * Кільце навмисно трохи відстає від курсора.
         * Через це рух виглядає м'яким і дорогим.
         */
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;

        cursorRing.style.transform =
            `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

        requestAnimationFrame(animateCursorRing);
    };

    animateCursorRing();

    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea, select"
    );

    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            customCursor.classList.add("is-hovering");
        });

        element.addEventListener("mouseleave", () => {
            customCursor.classList.remove("is-hovering");
        });
    });

    const visualElements = document.querySelectorAll(
        ".signature-card, .collection-card, .craftsmanship-visual"
    );

    visualElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            customCursor.classList.add("is-viewing");
        });

        element.addEventListener("mouseleave", () => {
            customCursor.classList.remove("is-viewing");
        });
    });

    document.addEventListener("mousedown", () => {
        customCursor.classList.add("is-clicking");
    });

    document.addEventListener("mouseup", () => {
        customCursor.classList.remove("is-clicking");
    });

    document.addEventListener("mouseleave", () => {
        customCursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", () => {
        customCursor.classList.add("is-visible");
    });
}
const pageLoader = document.querySelector(".page-loader");
const loaderWasShown = sessionStorage.getItem("auroraLoaderShown");

if (loaderWasShown) {
    pageLoader?.remove();
} else {
    document.body.classList.add("is-loading");

    window.addEventListener("load", () => {
        window.setTimeout(() => {
            pageLoader?.classList.add("is-hidden");
            document.body.classList.remove("is-loading");

            sessionStorage.setItem("auroraLoaderShown", "true");
        }, 1700);
    });
}

const currentYearElement = document.querySelector("#current-year");

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

