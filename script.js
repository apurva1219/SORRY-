const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const surprise = document.getElementById("surprise");
const buttonSection = document.getElementById("button-section");
const container = document.querySelector(".container");
const music = document.getElementById("bg-music");

// Enable music after first click (browser policy)
document.body.addEventListener("click", () => {
    music.play().catch(() => {});
}, { once: true });

// YES CLICK EFFECT
yesBtn.addEventListener("click", () => {
    buttonSection.style.display = "none";
    surprise.classList.remove("hidden");

    // Confetti burst
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });
});

// NO BUTTON RUNAWAY
noBtn.addEventListener("mouseenter", () => {
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = containerRect.width - btnRect.width - 20;
    const maxY = containerRect.height - btnRect.height - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
