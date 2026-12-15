
function openEnvelope() {

    const envelope = document.querySelector(".envelope");

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    setTimeout(() => {
        document.getElementById("welcome").style.display = "none";

        const page = document.getElementById("birthdayPage");
        page.classList.remove("hidden");
        observePhotos();

        window.scrollTo(0, 0);
    }, 1200);

}

function showLetter() {
    document.getElementById("birthdayPage").classList.add("hidden");

    document.getElementById("messagePage").classList.remove("hidden");

    window.scrollTo(0, 0);
}

function backToGallery() {
    document.getElementById("messagePage").classList.add("hidden");

    document.getElementById("birthdayPage").classList.remove("hidden");

    window.scrollTo(0, 0);
}

function showYears() {
    document.getElementById("messagePage").classList.add("hidden");

    document.getElementById("yearsPage").classList.remove("hidden");

    window.scrollTo(0, 0);
}

function backToLetter() {
    document.getElementById("yearsPage").classList.add("hidden");

    document.getElementById("messagePage").classList.remove("hidden");

    window.scrollTo(0, 0);
}

const snowContainer = document.getElementById("snow-container");

function createSnowflake() {

    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        (Math.random() * 10 + 8) + "px";

    snow.style.animationDuration =
        (Math.random() * 5 + 6) + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 11000);
}

setInterval(createSnowflake, 450);

const photoObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            photoObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

function observePhotos() {

    document.querySelectorAll(".memory-card").forEach((card) => {
        photoObserver.observe(card);
    });

}

observePhotos();

const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {

    if (music.paused) {

        music.play().then(() => {
            musicButton.innerHTML = "♫ Pause Music";
            musicButton.classList.add("playing");
        }).catch(() => {
            musicButton.innerHTML = "Couldn't play music";
        });

    } else {

        music.pause();

        musicButton.innerHTML = "♫ Play Music";
        musicButton.classList.remove("playing");

    }

}
window.addEventListener("load", function () {

    const music = document.getElementById("birthdayMusic");

    music.volume = 0.5;

    music.play().catch(() => {
        console.log("Waiting for user interaction");
    });

});
window.addEventListener("load", async () => {
    const music = document.getElementById("birthdayMusic");

    music.volume = 0.5;

    try {
        await music.play();
        musicButton.innerHTML = "♫ Pause Music";
        musicButton.classList.add("playing");
    } catch (error) {
        console.log("Browser blocked autoplay.");
    }
});