const video = document.getElementById("engagementVid");
const muteButton = document.getElementById("muteButton");

video.volume = 0.1;

// Pause/play when clicking the video
video.addEventListener("click", () => {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
});

// Mute/unmute button
muteButton.addEventListener("click", (event) => {
    event.stopPropagation();

    video.muted = !video.muted;

    muteButton.querySelector("img").src = video.muted
        ? "assets/icons/mute.svg"
        : "assets/icons/unmute.svg";
});