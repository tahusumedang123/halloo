let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    currentSlide++;
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    showSlide(currentSlide);
}

/* ===== LOVE EFFECT FIX ===== */

document.addEventListener("DOMContentLoaded", function() {

    const yesButton = document.querySelector(".yes");

    yesButton.addEventListener("click", function () {

        for (let i = 0; i < 50; i++) {

            let heart = document.createElement("div");
            heart.innerHTML = "💖";
            heart.style.position = "fixed";
            heart.style.top = "-20px";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = (Math.random() * 20 + 20) + "px";
            heart.style.animation = "fall " + (Math.random() * 3 + 2) + "s linear forwards";
            heart.style.zIndex = "9999";

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 5000);
        }

        // kasih delay biar love sempet jatuh dulu
        setTimeout(() => {
            currentSlide = 4;
            showSlide(currentSlide);
        }, 1500);

    });

});
