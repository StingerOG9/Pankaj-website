const hero = document.querySelector(".hero");
const text = document.querySelector(".hero-text");
const model = document.querySelector(".model");

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    // Fade entire hero

    hero.style.opacity = 1 - scroll / 300;

    // Move text upward

    text.style.transform =
    `translateY(${-scroll * 0.25}px)`;

    // Smooth zoom out model

    const scale =
    Math.max(0.75, 1 - scroll * 0.0004);

    model.style.transform =
    `scale(${scale})`;

});

/*first slide ends*/

const track = document.querySelector(".image-track");

window.addEventListener("scroll", () => {

    const section =
    document.querySelector(".about-section");

    const rect =
    section.getBoundingClientRect();

    const progress =
    Math.max(
        0,
        Math.min(
            1,
            -rect.top /
            (section.offsetHeight - window.innerHeight)
        )
    );

    track.style.transform =
    `translateY(${-progress * 250}px)`;

});

/* 3rd slide*/

const gallery = document.querySelector(".gallery");
const galleryGrid = document.querySelector(".gallery-grid");

window.addEventListener("scroll", () => {

    const rect = gallery.getBoundingClientRect();

    const scrollableDistance =
    gallery.offsetHeight - window.innerHeight;

    let progress =
    -rect.top / scrollableDistance;

    progress =
    Math.max(
        0,
        Math.min(
            1,
            progress
        )
    );

    galleryGrid.style.setProperty(
        "--gallery-progress",
        progress
    );

});

/* reviews and contact */

const reviewsSection = document.querySelector(".reviews-section");
const reviewImageTrack = document.querySelector(".review-image-track");
const clientReviews = document.querySelectorAll(".client-review");
const contactSection = document.querySelector(".contact-section");

const clampProgress = (value) =>
Math.max(
    0,
    Math.min(
        1,
        value
    )
);

const setSectionProgress = (section, property) => {

    if (!section) {
        return;
    }

    const rect =
    section.getBoundingClientRect();

    const distance =
    section.offsetHeight - window.innerHeight;

    const progress =
    clampProgress(
        -rect.top /
        Math.max(
            1,
            distance
        )
    );

    section.style.setProperty(
        property,
        progress
    );

    return progress;

};

let smoothTicking = false;

const updateSmoothSections = () => {

    const reviewProgress =
    setSectionProgress(
        reviewsSection,
        "--review-progress"
    );

    if (
        reviewImageTrack &&
        Number.isFinite(reviewProgress)
    ) {
        reviewImageTrack.style.transform =
        `translateY(${-reviewProgress * 420}px)`;
    }

    if (clientReviews.length) {
        const activeReview =
        Math.min(
            clientReviews.length - 1,
            Math.floor(
                reviewProgress *
                clientReviews.length
            )
        );

        clientReviews.forEach((review, index) => {
            review.classList.toggle(
                "active",
                index === activeReview
            );
        });
    }

    setSectionProgress(
        contactSection,
        "--contact-progress"
    );

    smoothTicking = false;

};

window.addEventListener("scroll", () => {

    if (smoothTicking) {
        return;
    }

    smoothTicking = true;

    requestAnimationFrame(updateSmoothSections);

});

updateSmoothSections();

/* contact form */

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const submitButton =
        contactForm.querySelector(".send-btn");

        if (formStatus) {
            formStatus.textContent =
            "Sending your request...";
        }

        if (submitButton) {
            submitButton.disabled = true;
        }

        try {
            const response =
            await fetch(
                contactForm.action,
                {
                    method:"POST",
                    body:new FormData(contactForm),
                    headers:{
                        Accept:"application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            contactForm.reset();

            if (formStatus) {
                formStatus.textContent =
                "Request sent. I will get back to you soon.";
            }
        } catch (error) {
            if (formStatus) {
                formStatus.textContent =
                "Could not send right now. Please try again in a moment.";
            }
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }

    });
}
