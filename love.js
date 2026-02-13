const text = "You are the most beautiful part of my life. Every smile of yours makes my world brighter. I am so lucky to have you. Will you be mine forever? 💖";

let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

window.onload = typeWriter;

function yesClicked() {
    window.location.href = "valentine.html";
}

// 🔥 Super Smart Escaping NO Button
const noBtn = document.getElementById("noBtn");

document.addEventListener("mousemove", function (e) {

    const rect = noBtn.getBoundingClientRect();

    const distanceX = Math.abs(e.clientX - (rect.left + rect.width / 2));
    const distanceY = Math.abs(e.clientY - (rect.top + rect.height / 2));

    // If cursor gets within 80px range
    if (distanceX < 80 && distanceY < 80) {
        moveButton();
    }
});

function moveButton() {

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}
