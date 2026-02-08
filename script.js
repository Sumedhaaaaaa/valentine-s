const sections = document.querySelectorAll('.section');
const bgMusic = document.getElementById('bgMusic');

function showSection(id) {
  sections.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* BACKGROUND MUSIC – mobile safe */
let musicStarted = false;
document.body.addEventListener('click', () => {
  if (!musicStarted) {
    bgMusic.volume = 0.4;
    bgMusic.play();
    musicStarted = true;
  }
}, { once: true });

/* Navigation */
document.getElementById('startBtn').onclick = () => showSection('timeline');

document.querySelectorAll('.nextBtn').forEach(btn => {
  btn.onclick = () => {
    if (btn.closest('#timeline')) showSection('compare');
    else showSection('readingIntro');
  };
});

/* Reading test */
document.getElementById('startReading').onclick = () => {
  showSection('readingTest');
  autoScrollReading();
};

document.getElementById('finishReading').onclick = () => {
  showSection('question');
};

/* Auto-scroll */
function autoScrollReading() {
  const box = document.getElementById('readingBox');
  let scroll = 0;

  const interval = setInterval(() => {
    scroll += 0.3;
    box.scrollTop = scroll;

    if (box.scrollTop + box.clientHeight >= box.scrollHeight) {
      clearInterval(interval);
    }
  }, 20);
}

/* No button runs */
const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseover', () => {
  noBtn.style.position = 'absolute';
  noBtn.style.top = Math.random() * 80 + '%';
  noBtn.style.left = Math.random() * 80 + '%';
});

/* Yes button */
document.getElementById('yesBtn').onclick = () => {
  showSection('loading');
  startFakeLogs();
};

/* Fake logs */
const log = document.getElementById('log');
const messages = [
  "Initializing Love.exe...",
  "Validating emotions...",
  "Loading future...",
  "SIKEEEE PANT",
  "You've been fooled",
  "Marriage contract detected...",
  "You are now married 💍❤️",
  "CONGRATULATIONS!!!"

];

function startFakeLogs() {
  log.textContent = "";
  let i = 0;

  const interval = setInterval(() => {
    log.textContent += messages[i] + "\n";
    i++;

    if (i === messages.length) {
      clearInterval(interval);
      setTimeout(() => {
        showSection('celebration');
        startHearts();
      }, 1200);
    }
  }, 800);
}

/* Reasons (SEQUENTIAL) */
const reasons = [
  "STILL LOOKING FOR RESONS??",
  "FUCK YOUUU",
  "YOU'VE NOT OTHER OPTION",
  "WE'RE MARRIED, REMEMBER?",
  "You are stuck with me forever 😌",
  "I LOVE YOU."
];
let reasonIndex = 0;

document.getElementById('reasonBtn').onclick = () => {
  if (reasonIndex < reasons.length) {
    document.getElementById('reasonText').textContent = reasons[reasonIndex++];
  }
};

/* Video tap audio */
const video = document.getElementById('withMeVideo');
const tapHint = document.getElementById('tapHint');

video.addEventListener('click', () => {
  video.muted = false;
  video.play();
  tapHint.style.display = 'none';
});

/* Floating hearts */
const heartsContainer = document.getElementById('hearts-container');
let heartsStarted = false;

function startHearts() {
  if (heartsStarted) return;
  heartsStarted = true;

  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '💖';

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 18 + 'px';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }, 300);
}
