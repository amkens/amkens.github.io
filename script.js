// Select popup elements
const popup = document.getElementById("imagePopup");
const popupImg = document.getElementById("popupImg");
const closeBtn = document.querySelector(".close");

// Select all artwork images
const galleryImages = document.querySelectorAll(".art-card img, .category-card img");

// Open popup when an artwork is clicked
galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        popup.style.display = "block";
        popupImg.src = image.src;
        popupImg.alt = image.alt;
    });
});

// Close popup when X is clicked
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
    });
}

// Close popup when clicking outside the image
if (popup) {
    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.style.display = "none";
        }
    });
}

/* ============================= */
/* SCROLL REVEAL ANIMATION */
/* ============================= */

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    const windowHeight = window.innerHeight;

    reveals.forEach(section => {

        const revealTop = section.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

// run once when page loads
revealSections();