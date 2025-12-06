// Counter Program Script
const countLabel = document.getElementById("countLabel");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const clickSound = document.getElementById("clickSound");
const resetSound = document.getElementById("resetSound");
let count = 0;

function updateCountLabel() {
    countLabel.textContent = count;
}

incrementBtn.onclick=('click', () => {
    count++;
    updateCountLabel();
    playSound();
});

decrementBtn.addEventListener('click', () => {
    count--;
    updateCountLabel();
    playSound();
});
resetBtn.addEventListener('click', () => {
    if (count !== 0) {
        count = 0;
        updateCountLabel();
        playResetSound();
    }
    else
        {
            return; // No reset sound if count is already 0
        }
});

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function playResetSound() {
    resetSound.currentTime = 0;
    resetSound.play();
}
updateCountLabel();
