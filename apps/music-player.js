// ================================================
// LOFI LOVE OS - MUSIC PLAYER APP (Enhanced)
// ================================================

let currentTrack = 0;
let audio = new Audio();
let isPlaying = false;

function loadMusicPlayerApp(container) {
    const playlist = LOFI_CONFIG.musicPlaylist;
    
    container.innerHTML = `
        <style>
            .mp-container { font-family: var(--font-primary); }
            .mp-now-playing {
                background: linear-gradient(145deg, #2d1b4e, #1a1040, #2d1b4e);
                border-radius: 18px;
                padding: 30px 20px 24px;
                margin-bottom: 18px;
                text-align: center;
                position: relative;
                overflow: hidden;
            }
            .mp-now-playing::before {
                content: '';
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: radial-gradient(circle at 30% 50%, rgba(168,85,247,0.15), transparent 60%),
                            radial-gradient(circle at 70% 60%, rgba(236,72,153,0.1), transparent 50%);
                pointer-events: none;
            }
            .mp-vinyl-wrap {
                position: relative;
                width: 180px;
                height: 180px;
                margin: 0 auto 20px;
            }
            .mp-vinyl {
                width: 180px;
                height: 180px;
                border-radius: 50%;
                background: radial-gradient(circle at center,
                    #111 0%, #111 22%,
                    #333 23%, #222 24%,
                    #333 38%, #222 39%,
                    #333 52%, #222 53%,
                    #333 66%, #222 67%,
                    #333 80%, #1a1a1a 81%
                );
                position: relative;
                box-shadow: 0 4px 30px rgba(0,0,0,0.5);
            }
            .mp-vinyl.spinning {
                animation: vinylSpin 3s linear infinite;
            }
            .mp-vinyl-cover {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 70px;
                height: 70px;
                border-radius: 50%;
                object-fit: cover;
                border: 3px solid #222;
                box-shadow: 0 0 10px rgba(0,0,0,0.6);
            }
            .mp-vinyl-hole {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #1a1040;
                z-index: 2;
            }
            @keyframes vinylSpin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            .mp-track-title {
                font-size: 20px;
                font-weight: 700;
                color: #f3e8ff;
                margin-bottom: 4px;
                position: relative;
            }
            .mp-track-artist {
                font-size: 14px;
                color: #c4b5fd;
                position: relative;
            }
            .mp-progress-section {
                padding: 0 4px;
                margin-bottom: 12px;
            }
            .mp-times {
                display: flex;
                justify-content: space-between;
                font-size: 11px;
                color: var(--text-secondary);
                margin-bottom: 6px;
            }
            .mp-progress-track {
                width: 100%;
                height: 5px;
                background: rgba(233, 213, 255, 0.2);
                border-radius: 3px;
                cursor: pointer;
                position: relative;
                overflow: hidden;
            }
            .mp-progress-fill {
                height: 100%;
                background: linear-gradient(90deg, var(--lavender), var(--text-secondary));
                border-radius: 3px;
                width: 0%;
                transition: width 0.3s linear;
            }
            .mp-controls {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 18px;
                margin-bottom: 16px;
            }
            .mp-btn {
                background: none;
                border: none;
                cursor: pointer;
                font-size: 22px;
                padding: 8px;
                border-radius: 50%;
                transition: all 0.15s ease;
                color: var(--text-primary);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .mp-btn:hover { background: rgba(233,213,255,0.2); transform: scale(1.1); }
            .mp-btn-play {
                width: 52px;
                height: 52px;
                background: linear-gradient(135deg, var(--lavender), var(--soft-purple));
                border-radius: 50%;
                font-size: 22px;
                box-shadow: 0 4px 15px rgba(139,92,246,0.3);
            }
            .mp-btn-play:hover {
                box-shadow: 0 6px 20px rgba(139,92,246,0.45);
                transform: scale(1.08);
            }
            .mp-volume {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 0 4px;
                margin-bottom: 20px;
            }
            .mp-volume input[type="range"] {
                flex: 1;
                height: 4px;
                -webkit-appearance: none;
                appearance: none;
                background: rgba(233,213,255,0.3);
                border-radius: 2px;
                outline: none;
            }
            .mp-volume input[type="range"]::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 14px;
                height: 14px;
                border-radius: 50%;
                background: var(--text-secondary);
                cursor: pointer;
            }
            .mp-playlist-item {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 10px 12px;
                border-radius: 10px;
                cursor: pointer;
                transition: background 0.15s ease;
                margin-bottom: 4px;
            }
            .mp-playlist-item:hover { background: rgba(233,213,255,0.15); }
            .mp-playlist-item.active { background: rgba(233,213,255,0.25); }
            .mp-playlist-cover {
                width: 46px;
                height: 46px;
                border-radius: 8px;
                object-fit: cover;
                flex-shrink: 0;
            }
            .mp-playlist-info { flex: 1; min-width: 0; }
            .mp-playlist-title {
                font-weight: 600;
                font-size: 13px;
                color: var(--text-primary);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .mp-playlist-artist {
                font-size: 12px;
                color: var(--text-secondary);
            }
            .mp-playlist-indicator {
                font-size: 16px;
                flex-shrink: 0;
            }
        </style>
        
        <div class="mp-container">
            <!-- Now Playing -->
            <div class="mp-now-playing">
                <div class="mp-vinyl-wrap">
                    <div class="mp-vinyl" id="mpVinyl">
                        <img id="mpVinylCover" class="mp-vinyl-cover" src="${playlist[0].cover}" 
                             onerror="this.onerror=null; this.src='https://via.placeholder.com/70/e9d5ff/ffffff?text=♫'">
                        <div class="mp-vinyl-hole"></div>
                    </div>
                </div>
                <div class="mp-track-title" id="mpTrackTitle">${playlist[0].title}</div>
                <div class="mp-track-artist" id="mpTrackArtist">${playlist[0].artist}</div>
            </div>
            
            <!-- Progress -->
            <div class="mp-progress-section">
                <div class="mp-times">
                    <span id="mpCurrentTime">0:00</span>
                    <span id="mpDuration">0:00</span>
                </div>
                <div class="mp-progress-track" id="mpProgressBar">
                    <div class="mp-progress-fill" id="mpProgress"></div>
                </div>
            </div>
            
            <!-- Controls -->
            <div class="mp-controls">
                <button class="mp-btn" onclick="previousTrack()">⏮</button>
                <button class="mp-btn mp-btn-play" id="mpPlayBtn" onclick="togglePlay()">▶</button>
                <button class="mp-btn" onclick="nextTrack()">⏭</button>
            </div>
            
            <!-- Volume -->
            <div class="mp-volume">
                <span style="font-size:14px;">🔈</span>
                <input type="range" id="mpVolume" min="0" max="100" value="70" onchange="setVolume(this.value)">
                <span style="font-size:14px;">🔊</span>
            </div>
            
            <!-- Playlist -->
            <div style="font-weight: 700; font-size: 15px; color: var(--text-primary); margin-bottom: 10px;">
                Playlist · ${playlist.length} songs
            </div>
            <div id="mpPlaylist">
                ${playlist.map((track, i) => `
                    <div class="mp-playlist-item ${i === 0 ? 'active' : ''}" onclick="playTrackAt(${i})" data-track="${i}">
                        <img class="mp-playlist-cover" src="${track.cover}" 
                             onerror="this.onerror=null; this.src='https://via.placeholder.com/46/e9d5ff/ffffff?text=♫'">
                        <div class="mp-playlist-info">
                            <div class="mp-playlist-title">${track.title}</div>
                            <div class="mp-playlist-artist">${track.artist}</div>
                        </div>
                        <div class="mp-playlist-indicator">${i === 0 ? '💜' : ''}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    loadTrack(0);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    document.getElementById('mpProgressBar').addEventListener('click', seek);
}

function loadTrack(index) {
    const playlist = LOFI_CONFIG.musicPlaylist;
    const track = playlist[index];
    currentTrack = index;
    audio.src = track.src;
    audio.volume = 0.7;
    
    const cover = document.getElementById('mpVinylCover');
    const title = document.getElementById('mpTrackTitle');
    const artist = document.getElementById('mpTrackArtist');
    if (cover) cover.src = track.cover;
    if (title) title.textContent = track.title;
    if (artist) artist.textContent = track.artist;
    
    // Update playlist highlighting
    document.querySelectorAll('.mp-playlist-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
        item.querySelector('.mp-playlist-indicator').textContent = i === index ? '💜' : '';
    });
}

function togglePlay() {
    const btn = document.getElementById('mpPlayBtn');
    const vinyl = document.getElementById('mpVinyl');
    if (isPlaying) {
        audio.pause();
        if (btn) btn.textContent = '▶';
        if (vinyl) vinyl.classList.remove('spinning');
    } else {
        audio.play();
        if (btn) btn.textContent = '⏸';
        if (vinyl) vinyl.classList.add('spinning');
    }
    isPlaying = !isPlaying;
}

function playTrackAt(index) {
    loadTrack(index);
    if (!isPlaying) togglePlay();
    else audio.play();
}

function nextTrack() {
    const playlist = LOFI_CONFIG.musicPlaylist;
    currentTrack = (currentTrack + 1) % playlist.length;
    loadTrack(currentTrack);
    if (isPlaying) audio.play();
}

function previousTrack() {
    const playlist = LOFI_CONFIG.musicPlaylist;
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrack);
    if (isPlaying) audio.play();
}

function updateProgress() {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    const fill = document.getElementById('mpProgress');
    if (fill) fill.style.width = pct + '%';
    const ct = document.getElementById('mpCurrentTime');
    const dur = document.getElementById('mpDuration');
    if (ct) ct.textContent = formatTime(audio.currentTime);
    if (dur) dur.textContent = formatTime(audio.duration);
}

function seek(e) {
    const bar = document.getElementById('mpProgressBar');
    const rect = bar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
}

function setVolume(value) {
    audio.volume = value / 100;
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

window.togglePlay = togglePlay;
window.playTrackAt = playTrackAt;
window.nextTrack = nextTrack;
window.previousTrack = previousTrack;
window.setVolume = setVolume;
