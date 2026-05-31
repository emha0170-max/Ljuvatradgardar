
const container = document.getElementById("reviews");

let scrollAmount = 0;
let isHovering = false;

if (container) {
    container.addEventListener("mouseenter", () => {
        isHovering = true;
    });

    container.addEventListener("mouseleave", () => {
        isHovering = false;
    });

    function slideReviews() {
        if (isHovering) return;

        scrollAmount += 1;
        container.scrollLeft = scrollAmount;

        if (scrollAmount >= container.scrollWidth - container.clientWidth) {
            scrollAmount = 0;
        }
    }

    setInterval(slideReviews, 20);
}

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

let slideIndex = 0;
showSlides();

function showSlides() {

    let slides = document.querySelectorAll(".slide");

    slides.forEach(slide => {
        slide.style.display = "none";
    });

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}