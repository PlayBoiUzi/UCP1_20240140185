const video = document.querySelector('video');
const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const stopButton = document.getElementById('stop-button');

playButton.addEventListener('click', () => {
    video.play();
});
pauseButton.addEventListener('click', () => {
    video.pause();
});

stopButton.addEventListener('click', () => {
    video.pause();
    video.currentTime = 0;
}
);

