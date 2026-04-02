const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Heart symbols for digital rain
const hearts = ['❤', '💖', '💕', '💗', '💓', '💘'];
const fontSize = 24; 
let columns = Math.ceil(canvas.width / fontSize);

let drops = [];
// Initialize drops array
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

// Vibrant shades of pink and red
const colors = ['#ff4d85', '#ff2a5f', '#ff7eb3', '#ff004f', '#ffa6c9', '#ff1493'];

let isCelebration = false; 

function drawMatrix() {
    // Semi-transparent black to create the trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + 'px sans-serif';
    
    for (let i = 0; i < drops.length; i++) {
        const text = hearts[Math.floor(Math.random() * hearts.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        ctx.fillStyle = color;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        const randomThreshold = isCelebration ? 0.90 : 0.975;
        if (drops[i] * fontSize > canvas.height && Math.random() > randomThreshold) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

let rainInterval = setInterval(drawMatrix, 50);

// Handle window resize dynamically
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const newColumns = Math.ceil(canvas.width / fontSize);
    while (drops.length < newColumns) {
        drops.push(Math.random() * canvas.height / fontSize);
    }
});

// Initial Lock scrollbar
document.body.style.overflow = 'hidden';

// Countdown Logic
let count = 10;
const countdownEl = document.getElementById('countdown');
const greetingEl = document.getElementById('greeting');
const scrollIndicator = document.querySelector('.scroll-indicator');
const startOverlay = document.getElementById('startOverlay');
const startBtn = document.getElementById('startBtn');
const countdownAudio = document.getElementById('countdownAudio');
const bgmAudio = document.getElementById('bgmAudio');

startBtn.addEventListener('click', () => {
    // Hide overlay
    startOverlay.style.opacity = '0';
    setTimeout(() => {
        startOverlay.style.visibility = 'hidden';
    }, 1000);
    
    // Play countdown audio
    countdownAudio.play();
    
    const timer = setInterval(() => {
        count--;
        
        if (count > 0) {
            countdownEl.innerText = count;
            
            countdownEl.style.animation = 'none';
            countdownEl.offsetHeight; 
            countdownEl.style.animation = null; 
            
        } else {
            clearInterval(timer);
            
            // Play background music
            bgmAudio.play();
            
            countdownEl.style.animation = 'fadeOut 1s forwards';
        
        setTimeout(() => {
            countdownEl.classList.add('hidden');
            greetingEl.classList.remove('hidden');
            
            // Show the gallery and messaging section smoothly
            document.querySelectorAll('.hidden-init').forEach(el => el.classList.remove('hidden-init'));

            setTimeout(() => {
                greetingEl.classList.add('visible');
                
                // Show scroll indicator a bit after
                setTimeout(() => {
                    scrollIndicator.classList.add('visible');
                    // Unlock scrollbar
                    document.body.style.overflowX = 'hidden';
                    document.body.style.overflowY = 'auto';
                }, 1000);
            }, 50);
            
            isCelebration = true;
            clearInterval(rainInterval);
            rainInterval = setInterval(drawMatrix, 35);
            
        }, 1000);
    }
    }, 1000);
});

// Audio Logic for Voice Section
let currentAudio = null;
let currentBtn = null;

function togglePlay(id) {
    const audio = document.getElementById('audio' + id);
    const btn = document.getElementById('btn' + id);

    if (audio.paused) {
        // Pause any currently playing audio so they don't overlap
        if (currentAudio && currentAudio !== audio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            if (currentBtn) currentBtn.innerText = '▶️';
        }
        audio.play();
        btn.innerText = '⏸️';
        currentAudio = audio;
        currentBtn = btn;
    } else {
        audio.pause();
        btn.innerText = '▶️';
        currentAudio = null;
        currentBtn = null;
    }
}

// Reset button icon when audio naturally finishes
function resetBtn(id) {
    const btn = document.getElementById('btn' + id);
    if (btn) btn.innerText = '▶️';
}
