// ================================================
// LOFI LOVE OS - APP LAUNCHER & MANAGER
// ================================================

function openApp(appId) {
    const app = APPS.find(a => a.id === appId);
    if (!app) {
        console.error(`App not found: ${appId}`);
        return;
    }
    
    // Create or focus window
    let appWindow = activeWindows[appId];
    if (appWindow) {
        if (appWindow.minimized) {
            restoreWindow(appId);
        } else {
            focusWindow(appId);
        }
        return;
    }
    
    // Create new window
    appWindow = createWindow(app);
    
    // Load app content
    const contentContainer = document.getElementById(`content-${appId}`);
    
    // Call app-specific loader
    const loaderFunction = `load${capitalizeFirst(appId)}App`;
    if (typeof self[loaderFunction] === 'function') {
        self[loaderFunction](contentContainer);
    } else {
        // Default content if no specific loader exists
        contentContainer.innerHTML = `
            <div class="app-header">
                <div class="app-title">${app.name}</div>
                <div class="app-subtitle">Coming soon...</div>
            </div>
        `;
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===== UTILITY FUNCTIONS FOR APPS =====

function createConfetti(count = 50) {
    const colors = ['#ffc0cb', '#e9d5ff', '#bae6fd', '#fbbf24', '#fca5a5'];
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = '0s';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

function showModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <button class="modal-close" onclick="this.parentElement.remove()">×</button>
        <div class="modal-content">
            ${content}
        </div>
    `;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}

function playSound(src) {
    const audio = new Audio(src);
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// ===== STORAGE UTILITIES =====

function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(`lofi_os_${key}`, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
        return false;
    }
}

function loadFromLocalStorage(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(`lofi_os_${key}`);
        return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
        console.error('Failed to load from localStorage:', e);
        return defaultValue;
    }
}
