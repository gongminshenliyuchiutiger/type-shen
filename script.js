const textDisplay = document.getElementById('text-display');
const typingInput = document.getElementById('typing-input');
const wpmDisplay = document.getElementById('wpm');
const bestWpmDisplay = document.getElementById('best-wpm');
const accuracyDisplay = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart-btn');
const mascot = document.getElementById('mascot-container');
const mascotBubble = document.getElementById('mascot-bubble');
const modeBtns = document.querySelectorAll('.mode-btn');
const timerDisplay = document.getElementById('timer-display');
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
const langToggle = document.getElementById('lang-toggle');
const translationDisplay = document.getElementById('translation-text');
const caret = document.getElementById('caret');
const resultModal = document.getElementById('result-modal');
const modalTitle = document.getElementById('modal-title');
const modalWpm = document.getElementById('modal-wpm');
const modalAccuracy = document.getElementById('modal-accuracy');
const modalClose = document.getElementById('modal-close');
const speakBtn = document.getElementById('speak-btn');
const customArea = document.getElementById('custom-area');
const customTextInput = document.getElementById('custom-text-input');
const startCustomBtn = document.getElementById('start-custom-btn');
const typingWrapper = document.getElementById('typing-wrapper');

// Audio Context for sound effects
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTypeSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    // Default high-quality mechanical sound (Clicky/Blue feel)
    osc.type = 'square';
    osc.frequency.setValueAtTime(450 + Math.random() * 50, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

// Extended Sentence Pool
const quotesPool = [
    { en: "Talk is cheap. Show me the code.", zh: "空談無益，給我看代碼。" },
    { en: "Programs must be written for people to read, and only incidentally for machines to execute.", zh: "程式必須是寫給人看的，只是順便讓機器執行。" },
    { en: "The only way to go fast, is to go well.", zh: "走得快的唯一方法，就是走得好。" },
    { en: "Software is a great combination between artistry and engineering.", zh: "軟體是藝術與工程的偉大結合。" },
    { en: "Code is like humor. When you have to explain it, it’s bad.", zh: "代碼就像幽默，當你需要解釋它時，它就很失敗。" },
    { en: "First, solve the problem. Then, write the code.", zh: "首先解決問題，然後再寫代碼。" },
    { en: "Simplicity is the soul of efficiency.", zh: "簡潔是效率的靈魂。" },
    { en: "Experience is the name everyone gives to their mistakes.", zh: "經驗是每個人給自己錯誤所取的名稱。" },
    { en: "Truth can only be found in one place: the code.", zh: "真理只能在一個地方找到：代碼。" },
    { en: "Knowledge is power.", zh: "知識就是力量。" },
    { en: "The best way to predict the future is to create it.", zh: "預測未來的最好方式就是去創造它。" },
    { en: "Efficiency is doing things right; effectiveness is doing the right things.", zh: "效率是正確地做事；效能是做正確的事。" },
    { en: "Success is the sum of small efforts, repeated day in and day out.", zh: "成功是每天重複的小努力之和。" },
    { en: "Your time is limited, so don't waste it living someone else's life.", zh: "你的時間有限，所以不要浪費時間去過別人的生活。" },
    { en: "Everything is possible. The impossible just takes longer.", zh: "一切皆有可能，不可能的事只是需要更長的時間。" },
    { en: "The only limit to our realization of tomorrow will be our doubts of today.", zh: "實現明天的唯一障礙是我們今天的疑慮。" },
    { en: "Action is the foundational key to all success.", zh: "行動是所有成功的基石。" },
    { en: "It always seems impossible until it's done.", zh: "在完成之前，這似乎總是不可能的。" },
    { en: "Don't watch the clock; do what it does. Keep going.", zh: "不要看時鐘，要做它正在做的事：繼續前行。" },
    { en: "The quick brown fox jumps over the lazy dog.", zh: "敏捷的棕色狐狸跳過了那隻懶狗。" },
    { en: "Stay hungry, stay foolish.", zh: "求知若渴，虛懷若谷。" },
    { en: "Imagination is the beginning of creation.", zh: "想像力是創造的開始。" },
    { en: "Nature does not hurry, yet everything is accomplished.", zh: "大自然不急不躁，但一切都能完成。" },
    { en: "Focus is a matter of deciding what things you're not going to do.", zh: "專注就是決定哪些事情你不打算去做。" },
    { en: "Do one thing every day that scares you.", zh: "每天做一件讓你害怕的事。" },
    { en: "Life is what happens when you're busy making other plans.", zh: "生活就是當你忙於制定其他計劃時所發生的事情。" },
    { en: "Dream big and dare to fail.", zh: "懷抱夢想，勇於失敗。" },
    { en: "The journey of a thousand miles begins with one step.", zh: "千里之行，始於足下。" },
    { en: "Happiness is not by chance, but by choice.", zh: "幸福不是巧合，而是選擇。" },
    { en: "The only way to do great work is to love what you do.", zh: "成就偉大事業的唯一途徑是熱愛你的工作。" }
];

// Speech Logic
function speakSentence() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(currentSentence);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    }
}

speakBtn.addEventListener('click', speakSentence);

// Language Support
const i18n = {
    en: {
        'best-wpm': 'Best WPM',
        'wpm': 'WPM',
        'accuracy': 'Accuracy',
        'mode-practice': 'Practice',
        'mode-custom': 'Custom',
        'start': 'Start'
    },
    zh: {
        'best-wpm': '最高速度',
        'wpm': '當前速度',
        'accuracy': '準確率',
        'mode-practice': '練習模式',
        'mode-timed': '60秒挑戰',
        'restart': '重新開始 (Esc)',
        'mascot-init': "來打字吧！",
        'modal-timeout': "時間到！",
        'modal-perfect': "完美！",
        'modal-good': "做得好！",
        quotes: {
            idle: ["來打字吧！", "準備好了嗎？", "保持冷靜。"],
            slow: ["有點慢喔，朋友？", "慢慢來。", "穩定最重要！"],
            fast: ["神速！", "無影手！", "太強了！", "你是傳奇！"],
            error: ["哎呀！深呼吸。", "出錯了，沒關係。", "專注點！"]
        },
        'mode-custom': '自訂內容',
        'start': '開始'
    }
};

let currentLang = localStorage.getItem('typeShenLang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('typeShenLang', lang);
    
    // Update static elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) {
            el.innerText = i18n[lang][key];
        }
    });

    // Refresh game content
    initGame();
}

langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'zh' : 'en');
});

let currentSentence = "";
let characterIndex = 0;
let mistakes = 0;
let correctCharsCount = 0;
let isTyping = false;
let startTime;
let gameMode = 'practice'; // 'practice', 'timed', or 'custom'
let timeLeft = 60;
let timerInterval;
let customText = "";
let wpmHistory = []; // Track WPM every second
let bestWpm = localStorage.getItem('bestWpm') || 0;
let ghostCursorIndex = 0;
let ghostInterval;
let customSegments = [];
let currentSegmentIndex = 0;
bestWpmDisplay.innerText = bestWpm;

// Getters for i18n
function getQuotes() { return i18n[currentLang].quotes; }

function initGame() {
    clearInterval(timerInterval);
    clearInterval(ghostInterval);
    
    if (gameMode === 'custom' && !customText) {
        customArea.classList.remove('custom-hidden');
        typingWrapper.classList.add('custom-hidden');
        return;
    } else if (gameMode === 'custom') {
        if (customSegments.length === 0) {
            // Split into segments of max 200 chars, but at word boundaries
            customSegments = customText.match(/.{1,200}(?:\s|$)/g) || [customText];
            currentSegmentIndex = 0;
        }
        currentSentence = customSegments[currentSegmentIndex];
        customArea.classList.add('custom-hidden');
        typingWrapper.classList.remove('custom-hidden');
    } else {
        const randomIndex = Math.floor(Math.random() * quotesPool.length);
        const selectedQuote = quotesPool[randomIndex];
        currentSentence = selectedQuote.en;
        customSegments = []; // Reset segments in other modes

        // Show translation if in Chinese mode
        if (currentLang === 'zh') {
            translationDisplay.innerText = selectedQuote.zh;
            translationDisplay.style.opacity = "1";
        } else {
            translationDisplay.innerText = "";
            translationDisplay.style.opacity = "0";
        }
        customArea.classList.add('custom-hidden');
        typingWrapper.classList.remove('custom-hidden');
    }

    textDisplay.innerHTML = "";
    currentSentence.split("").forEach(char => {
        let span = document.createElement("span");
        span.classList.add("char");
        span.innerText = char;
        textDisplay.appendChild(span);
    });

    characterIndex = 0;
    mistakes = 0;
    correctCharsCount = 0;
    isTyping = false;
    typingInput.value = "";
    wpmDisplay.innerText = "00";
    accuracyDisplay.innerText = "0%";
    wpmHistory = [];

    if (gameMode === 'timed') {
        timeLeft = 60;
        timerDisplay.innerText = `${timeLeft}s`;
        timerDisplay.classList.remove('timer-hidden');
    } else {
        timerDisplay.classList.add('timer-hidden');
    }

    const chars = textDisplay.querySelectorAll('.char');
    if (chars.length > 0) {
        chars[0].classList.add('current');
        updateCaret();
    }
    
    resultModal.classList.remove('active');
    typingInput.focus();
    updateMascotMessage('idle');
    updateKeyboardHighlight(currentSentence[0]);
    ghostCursorIndex = 0;
    document.getElementById('caret-ghost').style.display = 'none';
}

function updateCaret() {
    const chars = textDisplay.querySelectorAll('.char');
    if (characterIndex < chars.length) {
        const char = chars[characterIndex];
        
        caret.style.left = `${char.offsetLeft}px`;
        caret.style.top = `${char.offsetTop}px`;
        caret.style.height = `${char.offsetHeight}px`;
        caret.style.display = "block";
    } else {
        caret.style.display = "none";
    }
}

function updateGhostCaret() {
    if (bestWpm <= 0) return;
    const ghostCaret = document.getElementById('caret-ghost');
    ghostCaret.style.display = 'block';

    const characters = textDisplay.querySelectorAll('.char');
    const totalChars = currentSentence.length;
    // bestWpm * 5 (chars per word) / 60 (seconds) = chars per second
    const charsPerSecond = (bestWpm * 5) / 60;
    const timeElapsed = (new Date() - startTime) / 1000;
    ghostCursorIndex = Math.min(Math.floor(timeElapsed * charsPerSecond), totalChars);

    if (ghostCursorIndex < totalChars) {
        const char = characters[ghostCursorIndex];
        ghostCaret.style.left = `${char.offsetLeft}px`;
        ghostCaret.style.top = `${char.offsetTop}px`;
        ghostCaret.style.height = `${char.offsetHeight}px`;
    } else {
        ghostCaret.style.display = 'none';
    }
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timerDisplay.innerText = `${timeLeft}s`;
        const stats = calculateStats();
        wpmHistory.push(stats.wpm);
    } else {
        finishGame(true);
    }
}

function handleTyping() {
    const characters = textDisplay.querySelectorAll('.char');
    let typedChars = typingInput.value.split("");
    let typedChar = typedChars[characterIndex];

    if (!isTyping && typedChar != null) {
        isTyping = true;
        startTime = new Date();
        if (gameMode === 'timed') {
            timerInterval = setInterval(updateTimer, 1000);
        } else {
            // In practice/custom, track WPM every second manually
            timerInterval = setInterval(() => {
                const stats = calculateStats();
                wpmHistory.push(stats.wpm);
            }, 1000);
        }
        if (bestWpm > 0) {
            ghostInterval = setInterval(updateGhostCaret, 100);
        }
    }

    if (characterIndex < characters.length) {
        if (typedChar == null) {
            if (characterIndex > 0) {
                characterIndex--;
                if (characters[characterIndex].classList.contains("correct")) {
                    correctCharsCount--;
                }
                characters[characterIndex].classList.remove("correct", "incorrect", "current");
                characters[characterIndex].classList.add("current");
                if (characterIndex + 1 < characters.length) {
                    characters[characterIndex + 1].classList.remove("current");
                }
                updateKeyboardHighlight(currentSentence[characterIndex]);
            }
        } else {
            playTypeSound();
            
            if (characters[characterIndex].innerText === typedChar) {
                characters[characterIndex].classList.add("correct");
                correctCharsCount++;
            } else {
                mistakes++;
                characters[characterIndex].classList.add("incorrect");
                updateMascotMessage('error');
                showWrongKeyHint(characters[characterIndex].innerText);
            }

            characters[characterIndex].classList.remove("current");
            characterIndex++;

            if (characterIndex < characters.length) {
                characters[characterIndex].classList.add("current");
                updateKeyboardHighlight(currentSentence[characterIndex]);
            } else {
                if (gameMode === 'practice' || gameMode === 'custom') {
                    if (gameMode === 'custom' && currentSegmentIndex < customSegments.length - 1) {
                        currentSegmentIndex++;
                        setTimeout(initGame, 0); // Next segment
                    } else {
                        createParticles();
                        finishGame();
                    }
                } else {
                    const stats = calculateStats();
                    if (stats.wpm > 60) updateMascotMessage('fast');

                    setTimeout(() => {
                        const randomIndex = Math.floor(Math.random() * quotesPool.length);
                        const selectedQuote = quotesPool[randomIndex];
                        currentSentence = selectedQuote.en;
                        
                        if (currentLang === 'zh') {
                            translationDisplay.innerText = selectedQuote.zh;
                            translationDisplay.style.opacity = "1";
                        } else {
                            translationDisplay.innerText = "";
                            translationDisplay.style.opacity = "0";
                        }

                        textDisplay.innerHTML = "";
                        currentSentence.split("").forEach(char => {
                            let span = document.createElement("span");
                            span.classList.add("char");
                            span.innerText = char;
                            textDisplay.appendChild(span);
                        });
                        characterIndex = 0;
                        typingInput.value = "";
                        textDisplay.querySelectorAll('.char')[0].classList.add('current');
                        updateKeyboardHighlight(currentSentence[0]);
                    }, 0);
                }
            }
        }
        calculateStats();
        updateCaret();
    }
}

function calculateStats() {
    if (!startTime) return { wpm: 0, accuracy: 100 };
    const timeElapsed = (new Date() - startTime) / 60000;
    const wpm = Math.round((correctCharsCount / 5) / timeElapsed) || 0;
    const accuracy = characterIndex > 0 ? Math.round((correctCharsCount / characterIndex) * 100) : 100;

    wpmDisplay.innerText = wpm >= 10 ? wpm : "0" + wpm;
    accuracyDisplay.innerText = `${accuracy}%`;

    if (wpm > 80) updateMascotMessage('fast');
    else if (wpm > 0 && wpm < 30) updateMascotMessage('slow');

    return { wpm, accuracy };
}

function finishGame(isTimedOut = false) {
    clearInterval(timerInterval);
    clearInterval(ghostInterval);
    isTyping = false;
    const stats = calculateStats();
    const finalWpm = stats.wpm;

    if (finalWpm > bestWpm) {
        bestWpm = finalWpm;
        bestWpmDisplay.innerText = bestWpm;
        localStorage.setItem('bestWpm', bestWpm);
    }

    setTimeout(() => {
        showResultModal(isTimedOut, finalWpm, stats.accuracy);
    }, 400);
}

function showResultModal(isTimedOut, wpm, accuracy) {
    let title = "";
    if (isTimedOut) {
        title = i18n[currentLang]['modal-timeout'];
    } else {
        title = accuracy === 100 ? i18n[currentLang]['modal-perfect'] : i18n[currentLang]['modal-good'];
    }
    modalTitle.innerText = title;
    modalWpm.innerText = wpm;
    modalAccuracy.innerText = `${accuracy}%`;
    resultModal.classList.add('active');
    drawWpmChart();
}

function drawWpmChart() {
    const chartContainer = document.getElementById('wpm-chart');
    if (!chartContainer || wpmHistory.length < 2) return;

    chartContainer.innerHTML = '';
    const width = 400;
    const height = 100;
    const maxWpm = Math.max(...wpmHistory, 40);
    const points = wpmHistory.map((wpm, i) => {
        const x = (i / (wpmHistory.length - 1)) * width;
        const y = height - (wpm / maxWpm) * height;
        return `${x},${y}`;
    }).join(' ');

    const svg = `
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: 100px;">
            <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--primary-color)" stop-opacity="0.3"></stop>
                    <stop offset="100%" stop-color="var(--primary-color)" stop-opacity="0"></stop>
                </linearGradient>
            </defs>
            <path d="M 0 ${height} L ${points} L ${width} ${height} Z" fill="url(#chartGradient)"></path>
            <polyline fill="none" stroke="var(--primary-color)" stroke-width="3" points="${points}" stroke-linejoin="round" stroke-linecap="round"></polyline>
        </svg>
    `;
    chartContainer.innerHTML = svg;
}

modalClose.addEventListener('click', initGame);

// Particle System
let particles = [];
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * 6 - 3;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.size > 0.2) this.size -= 0.1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function createParticles() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(canvas.width / 2, canvas.height / 2));
    }
    animateParticles();
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].size <= 0.2) {
            particles.splice(i, 1);
            i--;
        }
    }
    if (particles.length > 0) requestAnimationFrame(animateParticles);
}

// Mascot Logic
function updateMascotMessage(type) {
    const list = getQuotes()[type];
    const msg = list[Math.floor(Math.random() * list.length)];
    if (mascotBubble.innerText !== msg) {
        mascotBubble.innerText = msg;
        mascotBubble.classList.add('show');
        setTimeout(() => mascotBubble.classList.remove('show'), 2000);
    }
}

// Drag Logic 
let isDragging = false;
let offsetX, offsetY;

mascot.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = mascot.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    mascot.style.bottom = 'auto';
    mascot.style.transition = 'none';
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    mascot.style.left = `${e.clientX - offsetX}px`;
    mascot.style.top = `${e.clientY - offsetY}px`;
});

window.addEventListener('mouseup', () => {
    isDragging = false;
    mascot.style.transition = '';
});

// Mode Switching
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameMode = btn.dataset.mode;
        if (gameMode === 'custom') {
            customText = ""; // Reset custom text when switching to custom mode to show input
            customSegments = [];
            currentSegmentIndex = 0;
        }
        initGame();
    });
});

startCustomBtn.addEventListener('click', () => {
    const text = customTextInput.value.trim();
    if (text) {
        customText = text;
        initGame();
    }
});

// Event Listeners
typingInput.addEventListener("input", handleTyping);
restartBtn.addEventListener("click", initGame);

document.querySelector('.game-area').addEventListener('click', () => {
    typingInput.focus();
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        initGame();
    }
    if (!isDragging && document.activeElement !== typingInput) {
        typingInput.focus();
    }
});

// Keyboard Layout & Finger Mapping
const keyboardLayout = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
    ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
    ["space"]
];

const fingerMap = {
    'q': 'l-pinky', 'a': 'l-pinky', 'z': 'l-pinky', '1': 'l-pinky',
    'w': 'l-ring', 's': 'l-ring', 'x': 'l-ring', '2': 'l-ring',
    'e': 'l-middle', 'd': 'l-middle', 'c': 'l-middle', '3': 'l-middle',
    'r': 'l-index', 'f': 'l-index', 'v': 'l-index', '4': 'l-index',
    't': 'l-index', 'g': 'l-index', 'b': 'l-index', '5': 'l-index',
    'y': 'r-index', 'h': 'r-index', 'n': 'r-index', '6': 'r-index',
    'u': 'r-index', 'j': 'r-index', 'm': 'r-index', '7': 'r-index',
    'i': 'r-middle', 'k': 'r-middle', ',': 'r-middle', '8': 'r-middle',
    'o': 'r-ring', 'l': 'r-ring', '.': 'r-ring', '9': 'r-ring',
    'p': 'r-pinky', ';': 'r-pinky', '/': 'r-pinky', '0': 'r-pinky', '-': 'r-pinky', '=': 'r-pinky',
    'space': 'l-thumb'
};

function generateKeyboard() {
    const keyboardGrid = document.getElementById('virtual-keyboard');
    keyboardGrid.innerHTML = '';
    keyboardLayout.forEach(row => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'key-row';
        row.forEach(key => {
            const keyDiv = document.createElement('div');
            keyDiv.className = `key ${key}`;
            keyDiv.innerText = key === 'space' ? '' : key;
            keyDiv.setAttribute('data-key', key);
            rowDiv.appendChild(keyDiv);
        });
        keyboardGrid.appendChild(rowDiv);
    });
}

function updateKeyboardHighlight(char) {
    document.querySelectorAll('.key').forEach(k => k.classList.remove('highlight'));
    document.querySelectorAll('.finger').forEach(f => f.classList.remove('active'));

    if (!char) return;
    const key = char.toLowerCase() === ' ' ? 'space' : char.toLowerCase();
    const targetKey = document.querySelector(`.key[data-key="${key}"]`);
    if (targetKey) targetKey.classList.add('highlight');

    const finger = fingerMap[key];
    if (finger) {
        const targetFinger = document.querySelector(`.finger[data-finger="${finger}"]`);
        if (targetFinger) targetFinger.classList.add('active');
    }
}

// Keyboard Hints
function showWrongKeyHint(correctChar) {
    const key = correctChar.toLowerCase() === ' ' ? 'space' : correctChar.toLowerCase();
    const targetKey = document.querySelector(`.key[data-key="${key}"]`);
    if (targetKey) {
        targetKey.classList.add('key-wrong');
        setTimeout(() => targetKey.classList.remove('key-wrong'), 500);
    }
}



// Initial Focus and Game Load
document.addEventListener("DOMContentLoaded", () => {
    generateKeyboard();
    setLanguage(currentLang);
    typingInput.focus();
});