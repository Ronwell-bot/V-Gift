// ================================================
// LOFI LOVE OS - GAMES APP (Playable)
// ================================================

function loadGamesApp(container) {
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">🎮 Games</div>
            <div class="app-subtitle">Play together, love 💕</div>
        </div>
        <div id="gamesMenu">
            <div class="grid-2">
                <div class="card" style="text-align:center; padding:30px; cursor:pointer;" onclick="startMemoryGame()">
                    <div style="font-size:48px; margin-bottom:12px;">💖</div>
                    <div style="font-weight:700; font-size:16px; margin-bottom:4px;">Memory Match</div>
                    <div style="font-size:12px; color:var(--text-secondary);">Match the love pairs</div>
                </div>
                <div class="card" style="text-align:center; padding:30px; cursor:pointer;" onclick="startTicTacToe()">
                    <div style="font-size:48px; margin-bottom:12px;">⭕</div>
                    <div style="font-weight:700; font-size:16px; margin-bottom:4px;">Tic Tac Love</div>
                    <div style="font-size:12px; color:var(--text-secondary);">X's and O's, but cute</div>
                </div>
                <div class="card" style="text-align:center; padding:30px; cursor:pointer;" onclick="startLoveQuiz()">
                    <div style="font-size:48px; margin-bottom:12px;">💬</div>
                    <div style="font-weight:700; font-size:16px; margin-bottom:4px;">Love Quiz</div>
                    <div style="font-size:12px; color:var(--text-secondary);">How well do you know us?</div>
                </div>
                <div class="card" style="text-align:center; padding:30px; cursor:pointer;" onclick="startCatchMe()">
                    <div style="font-size:48px; margin-bottom:12px;">💕</div>
                    <div style="font-weight:700; font-size:16px; margin-bottom:4px;">Catch Me!</div>
                    <div style="font-size:12px; color:var(--text-secondary);">Catch my falling photos! 📸</div>
                </div>
            </div>
        </div>
        <div id="gameArea" style="display:none;"></div>
    `;
}

function backToGamesMenu() {
    document.getElementById('gamesMenu').style.display = 'block';
    document.getElementById('gameArea').style.display = 'none';
}

// ============================
// MEMORY MATCH GAME
// ============================
function startMemoryGame() {
    document.getElementById('gamesMenu').style.display = 'none';
    const area = document.getElementById('gameArea');
    area.style.display = 'block';
    
    const emojis = ['💕', '💖', '💗', '💘', '💝', '🌹', '🦋', '✨'];
    let cards = [...emojis, ...emojis];
    cards.sort(() => Math.random() - 0.5);
    
    let flipped = [];
    let matched = 0;
    let moves = 0;
    
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <button class="btn-secondary" onclick="backToGamesMenu()" style="padding:8px 14px; font-size:13px; border-radius:8px; border:1.5px solid var(--border-color); background:white; cursor:pointer;">← Back</button>
            <div style="font-weight:700; font-size:16px;">💖 Memory Match</div>
            <div id="memMoves" style="font-size:13px; color:var(--text-secondary);">Moves: 0</div>
        </div>
        <div id="memBoard" style="display:grid; grid-template-columns:repeat(4,1fr); gap:8px; max-width:340px; margin:0 auto;">
            ${cards.map((emoji, i) => `
                <div onclick="flipMemCard(this,${i})" data-index="${i}" data-emoji="${emoji}" 
                     style="aspect-ratio:1; background:linear-gradient(135deg, var(--lavender), var(--soft-purple)); 
                            border-radius:12px; display:flex; align-items:center; justify-content:center; 
                            font-size:28px; cursor:pointer; user-select:none; transition:all 0.3s ease;">
                    <span style="opacity:0;">${emoji}</span>
                </div>
            `).join('')}
        </div>
        <div id="memResult" style="text-align:center; margin-top:16px; font-size:16px; min-height:24px;"></div>
    `;
    
    window._memFlipped = flipped;
    window._memMatched = { count: 0 };
    window._memMoves = { count: 0 };
    window._memLocked = false;
}

function flipMemCard(el, index) {
    if (window._memLocked) return;
    if (el.dataset.flipped === 'true') return;
    
    el.querySelector('span').style.opacity = '1';
    el.style.background = 'rgba(233,213,255,0.3)';
    el.style.border = '2px solid var(--text-secondary)';
    el.dataset.flipped = 'true';
    window._memFlipped.push(el);
    
    if (window._memFlipped.length === 2) {
        window._memMoves.count++;
        document.getElementById('memMoves').textContent = 'Moves: ' + window._memMoves.count;
        
        const [a, b] = window._memFlipped;
        if (a.dataset.emoji === b.dataset.emoji) {
            a.style.background = '#dcfce7';
            a.style.border = '2px solid #86efac';
            b.style.background = '#dcfce7';
            b.style.border = '2px solid #86efac';
            window._memFlipped = [];
            window._memMatched.count++;
            if (window._memMatched.count === 8) {
                document.getElementById('memResult').innerHTML = `🎉 You won in ${window._memMoves.count} moves! You're amazing, love! 💕`;
            }
        } else {
            window._memLocked = true;
            setTimeout(() => {
                a.querySelector('span').style.opacity = '0';
                b.querySelector('span').style.opacity = '0';
                a.style.background = 'linear-gradient(135deg, var(--lavender), var(--soft-purple))';
                b.style.background = 'linear-gradient(135deg, var(--lavender), var(--soft-purple))';
                a.style.border = 'none';
                b.style.border = 'none';
                a.dataset.flipped = 'false';
                b.dataset.flipped = 'false';
                window._memFlipped = [];
                window._memLocked = false;
            }, 700);
        }
    }
}

// ============================
// TIC TAC LOVE
// ============================
function startTicTacToe() {
    document.getElementById('gamesMenu').style.display = 'none';
    const area = document.getElementById('gameArea');
    area.style.display = 'block';
    
    window._tttBoard = Array(9).fill('');
    window._tttTurn = '💖';
    window._tttDone = false;
    
    renderTTT();
}

function renderTTT() {
    const area = document.getElementById('gameArea');
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <button class="btn-secondary" onclick="backToGamesMenu()" style="padding:8px 14px; font-size:13px; border-radius:8px; border:1.5px solid var(--border-color); background:white; cursor:pointer;">← Back</button>
            <div style="font-weight:700; font-size:16px;">⭕ Tic Tac Love</div>
            <div style="width:60px;"></div>
        </div>
        <div style="text-align:center; margin-bottom:12px; font-size:15px; color:var(--text-primary);" id="tttStatus">
            ${window._tttDone ? '' : `Turn: ${window._tttTurn}`}
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; max-width:280px; margin:0 auto;">
            ${window._tttBoard.map((cell, i) => `
                <div onclick="tttPlay(${i})" 
                     style="aspect-ratio:1; background:${cell ? 'rgba(233,213,255,0.15)' : 'linear-gradient(135deg, var(--lavender), var(--soft-purple))'};
                            border-radius:12px; display:flex; align-items:center; justify-content:center;
                            font-size:36px; cursor:${cell || window._tttDone ? 'default' : 'pointer'};
                            transition:all 0.15s ease; user-select:none;">
                    ${cell}
                </div>
            `).join('')}
        </div>
        ${window._tttDone ? `<div style="text-align:center; margin-top:16px;"><button class="btn" onclick="startTicTacToe()" style="padding:10px 24px; border-radius:10px; border:none; cursor:pointer;">Play Again 💕</button></div>` : ''}
    `;
}

function tttPlay(i) {
    if (window._tttBoard[i] || window._tttDone) return;
    window._tttBoard[i] = window._tttTurn;
    
    const winner = checkTTTWinner();
    if (winner) {
        window._tttDone = true;
        renderTTT();
        document.getElementById('tttStatus').innerHTML = `${winner} wins! 🎉💕`;
        return;
    }
    if (window._tttBoard.every(c => c)) {
        window._tttDone = true;
        renderTTT();
        document.getElementById('tttStatus').innerHTML = `It's a tie! You're both winners in love 💕`;
        return;
    }
    
    window._tttTurn = window._tttTurn === '💖' ? '💜' : '💖';
    renderTTT();
}

function checkTTTWinner() {
    const b = window._tttBoard;
    const lines = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for (const [a,c,d] of lines) {
        if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return null;
}

// ============================
// LOVE QUIZ
// ============================
function startLoveQuiz() {
    document.getElementById('gamesMenu').style.display = 'none';
    const area = document.getElementById('gameArea');
    area.style.display = 'block';
    
    const questions = [
        { q: "What's the most important thing in a relationship?", opts: ["Trust & Communication 💬", "Money 💰", "Looking good 💅", "Having the same hobbies 🎮"], correct: 0 },
        { q: "What should you do when your partner is sad?", opts: ["Ignore them 🙄", "Listen and be there for them 💕", "Tell them to get over it 😤", "Buy them stuff 🛍️"], correct: 1 },
        { q: "How do you show someone you love them?", opts: ["Only say it once a year 📅", "Through actions every single day 💖", "Never say it, they should just know 🤷", "Only on special occasions 🎁"], correct: 1 },
        { q: "What makes our love special?", opts: ["It's not 😂", "Everything about us 💕✨", "I forgot 🤔", "The WiFi password 📶"], correct: 1 },
        { q: "What's the best love language?", opts: ["All of them, depending on the person 💝", "Only gifts 🎁", "Only words 💬", "None, love is overrated 💀"], correct: 0 },
        { q: "Forever means...", opts: ["A very long time ⏰", "You and me, always 💕", "Until the WiFi goes out 📶", "404: Definition not found 🤖"], correct: 1 },
    ];
    
    window._quizQ = questions;
    window._quizI = 0;
    window._quizScore = 0;
    
    renderQuiz();
}

function renderQuiz() {
    const area = document.getElementById('gameArea');
    const q = window._quizQ;
    const i = window._quizI;
    
    if (i >= q.length) {
        const pct = Math.round((window._quizScore / q.length) * 100);
        let msg = pct === 100 ? "Perfect score! You really are my soulmate! 💕✨" :
                  pct >= 66 ? "You know love so well! I'm proud of us 💖" :
                  pct >= 33 ? "We're learning together, and that's beautiful 🌸" :
                  "Hmm... let's take this quiz together next time 😘";
        area.innerHTML = `
            <div style="text-align:center; padding:40px 20px;">
                <div style="font-size:60px; margin-bottom:16px;">💕</div>
                <div style="font-size:24px; font-weight:700; margin-bottom:8px;">Quiz Complete!</div>
                <div style="font-size:18px; color:var(--text-secondary); margin-bottom:8px;">${window._quizScore}/${q.length} correct (${pct}%)</div>
                <div style="font-size:15px; color:var(--text-primary); margin-bottom:24px;">${msg}</div>
                <button class="btn" onclick="startLoveQuiz()" style="padding:10px 24px; border-radius:10px; border:none; cursor:pointer; margin-right:8px;">Play Again</button>
                <button class="btn-secondary" onclick="backToGamesMenu()" style="padding:10px 24px; border-radius:10px; border:1.5px solid var(--border-color); background:white; cursor:pointer;">Back</button>
            </div>
        `;
        return;
    }
    
    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <button class="btn-secondary" onclick="backToGamesMenu()" style="padding:8px 14px; font-size:13px; border-radius:8px; border:1.5px solid var(--border-color); background:white; cursor:pointer;">← Back</button>
            <div style="font-weight:700; font-size:14px; color:var(--text-secondary);">Question ${i+1}/${q.length}</div>
            <div style="font-size:13px; color:var(--text-secondary);">Score: ${window._quizScore}</div>
        </div>
        <div style="background:linear-gradient(135deg, var(--lavender), var(--soft-purple)); border-radius:14px; padding:24px; margin-bottom:16px; text-align:center;">
            <div style="font-size:17px; font-weight:700; color:var(--text-primary);">${q[i].q}</div>
        </div>
        <div>
            ${q[i].opts.map((opt, idx) => `
                <div onclick="quizAnswer(${idx})" class="card" 
                     style="cursor:pointer; padding:14px 18px; font-size:14px; font-weight:500;">
                    ${opt}
                </div>
            `).join('')}
        </div>
    `;
}

function quizAnswer(idx) {
    const correct = window._quizQ[window._quizI].correct;
    if (idx === correct) window._quizScore++;
    window._quizI++;
    renderQuiz();
}

// ============================
// CATCH ME! (Paddle Game)
// ============================
function startCatchMe() {
    document.getElementById('gamesMenu').style.display = 'none';
    const area = document.getElementById('gameArea');
    area.style.display = 'block';

    window._cmScore = 0;
    window._cmMissed = 0;
    window._cmActive = true;
    window._cmTimers = [];
    window._cmPaddleX = 50; // percentage
    const FIELD_H = 380;
    const PADDLE_W = 100;
    const IMG_SIZE = 50;
    const MAX_MISS = 5;
    const MY_IMG = 'assets/images/77a732e8-a96f-4e8a-83dc-cec671a3d0b7.jpg';

    area.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <button class="btn-secondary" onclick="stopCatchMe(); backToGamesMenu()" style="padding:8px 14px; font-size:13px; border-radius:8px; border:1.5px solid var(--border-color); background:white; cursor:pointer;">← Back</button>
            <div style="font-weight:700; font-size:16px;">💕 Catch Me!</div>
            <div id="cmScore" style="font-size:13px; color:var(--text-secondary);">Score: 0</div>
        </div>
        <div id="cmField" style="position:relative; width:100%; height:${FIELD_H}px; background:linear-gradient(180deg, #fef5ff 0%, #f3e8ff 60%, #e9d5ff 100%); border-radius:14px; overflow:hidden; cursor:none; touch-action:none;">
            <div id="cmPaddle" style="position:absolute; bottom:10px; left:50%; transform:translateX(-50%); width:${PADDLE_W}px; height:16px; background:linear-gradient(135deg, #fb7185, #f472b6); border-radius:10px; box-shadow:0 2px 10px rgba(251,113,133,0.4); transition:left 0.04s linear; z-index:10;"></div>
            <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font-size:13px; color:var(--text-secondary); pointer-events:none; text-align:center; opacity:0.7;">Move your mouse to catch the photos! 📸</div>
        </div>
        <div id="cmStatus" style="text-align:center; margin-top:8px; font-size:13px; color:var(--text-secondary);">💔 Missed: 0 / ${MAX_MISS}</div>
    `;

    const field = document.getElementById('cmField');
    const paddle = document.getElementById('cmPaddle');
    if (!field || !paddle) return;

    // Mouse control
    field.addEventListener('mousemove', (e) => {
        if (!window._cmActive) return;
        const rect = field.getBoundingClientRect();
        let x = e.clientX - rect.left - PADDLE_W / 2;
        x = Math.max(0, Math.min(rect.width - PADDLE_W, x));
        paddle.style.left = x + 'px';
        paddle.style.transform = 'none';
        window._cmPaddleX = x;
    });

    // Touch control
    field.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (!window._cmActive) return;
        const rect = field.getBoundingClientRect();
        let x = e.touches[0].clientX - rect.left - PADDLE_W / 2;
        x = Math.max(0, Math.min(rect.width - PADDLE_W, x));
        paddle.style.left = x + 'px';
        paddle.style.transform = 'none';
        window._cmPaddleX = x;
    }, { passive: false });

    function spawnPhoto() {
        if (!window._cmActive) return;
        const f = document.getElementById('cmField');
        if (!f) return;

        const photo = document.createElement('div');
        const fW = f.offsetWidth;
        const x = Math.random() * (fW - IMG_SIZE);
        photo.style.cssText = `position:absolute; left:${x}px; top:-${IMG_SIZE}px; width:${IMG_SIZE}px; height:${IMG_SIZE}px; border-radius:50%; overflow:hidden; box-shadow:0 4px 15px rgba(251,113,133,0.3); border:3px solid white; z-index:5; pointer-events:none;`;
        photo.innerHTML = `<img src="${MY_IMG}" style="width:100%; height:100%; object-fit:cover;" onerror="this.onerror=null; this.parentElement.innerHTML='💕';">`;
        f.appendChild(photo);

        let y = -IMG_SIZE;
        const speed = 1.8 + Math.random() * 1.5 + Math.min(window._cmScore * 0.05, 2); // gets faster

        function fall() {
            if (!window._cmActive) { photo.remove(); return; }
            y += speed;
            photo.style.top = y + 'px';

            // Check collision with paddle
            const photoLeft = parseFloat(photo.style.left);
            const photoBottom = y + IMG_SIZE;
            const paddleTop = FIELD_H - 26; // paddle is at bottom:10px, 16px tall
            const pX = window._cmPaddleX;

            if (photoBottom >= paddleTop && photoBottom <= paddleTop + 22) {
                if (photoLeft + IMG_SIZE > pX && photoLeft < pX + PADDLE_W) {
                    // Caught!
                    window._cmScore++;
                    const scoreEl = document.getElementById('cmScore');
                    if (scoreEl) scoreEl.textContent = 'Score: ' + window._cmScore;
                    photo.style.transition = 'all 0.2s ease';
                    photo.style.transform = 'scale(1.4)';
                    photo.style.opacity = '0';
                    setTimeout(() => photo.remove(), 200);

                    // Sparkle effect
                    const sparkle = document.createElement('div');
                    sparkle.textContent = '✨';
                    sparkle.style.cssText = `position:absolute; left:${photoLeft + IMG_SIZE/2 - 10}px; top:${paddleTop - 20}px; font-size:24px; pointer-events:none; z-index:20; animation:cmSparkle 0.5s ease forwards;`;
                    f.appendChild(sparkle);
                    setTimeout(() => sparkle.remove(), 500);
                    return;
                }
            }

            if (y > FIELD_H) {
                photo.remove();
                window._cmMissed++;
                const status = document.getElementById('cmStatus');
                if (status) status.textContent = `💔 Missed: ${window._cmMissed} / ${MAX_MISS}`;
                if (window._cmMissed >= MAX_MISS) {
                    window._cmActive = false;
                    const f2 = document.getElementById('cmField');
                    if (f2) f2.innerHTML = `
                        <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); text-align:center;">
                            <img src="${MY_IMG}" style="width:80px; height:80px; border-radius:50%; border:4px solid white; box-shadow:0 4px 20px rgba(251,113,133,0.3); margin-bottom:16px; object-fit:cover;">
                            <div style="font-size:20px; font-weight:700; color:var(--text-primary);">Game Over!</div>
                            <div style="font-size:15px; color:var(--text-secondary); margin-top:6px;">You caught me ${window._cmScore} times! 💕</div>
                            <button class="btn" onclick="startCatchMe()" style="margin-top:16px; padding:10px 24px; border-radius:10px; border:none; cursor:pointer;">Play Again 💖</button>
                        </div>
                    `;
                    return;
                }
            } else {
                requestAnimationFrame(fall);
            }
        }

        requestAnimationFrame(fall);
        const nextDelay = Math.max(400, 900 - window._cmScore * 15);
        if (window._cmActive) {
            window._cmTimers.push(setTimeout(spawnPhoto, nextDelay));
        }
    }

    // Add sparkle keyframe
    if (!document.getElementById('cmSparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'cmSparkleStyle';
        style.textContent = `@keyframes cmSparkle { 0% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(-30px) scale(1.5); } }`;
        document.head.appendChild(style);
    }

    spawnPhoto();
}

function stopCatchMe() {
    window._cmActive = false;
    if (window._cmTimers) {
        window._cmTimers.forEach(t => clearTimeout(t));
    }
}

// Expose functions
window.startMemoryGame = startMemoryGame;
window.flipMemCard = flipMemCard;
window.startTicTacToe = startTicTacToe;
window.tttPlay = tttPlay;
window.startLoveQuiz = startLoveQuiz;
window.quizAnswer = quizAnswer;
window.startCatchMe = startCatchMe;
window.stopCatchMe = stopCatchMe;
window.backToGamesMenu = backToGamesMenu;
