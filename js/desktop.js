// ================================================
// LOFI LOVE OS - DESKTOP ENVIRONMENT
// ================================================

let currentWallpaperIndex = 0;
let wallpaperInterval = null;

function initializeDesktop() {
    // Initialize wallpaper slideshow
    initializeWallpaper();
    
    // Create desktop icons
    createDesktopIcons();
    
    // Update taskbar time
    updateTaskbarTime();
    setInterval(updateTaskbarTime, 1000);
    
    // Close start menu when clicking outside
    document.addEventListener('click', (e) => {
        const startMenu = document.getElementById('startMenu');
        const startButton = document.querySelector('.start-button');
        
        if (startMenu.style.display === 'block' && 
            !startMenu.contains(e.target) && 
            !startButton.contains(e.target)) {
            startMenu.style.display = 'none';
        }
    });
}

// ===== WALLPAPER SYSTEM =====
function initializeWallpaper() {
    if (LOFI_CONFIG.wallpapers.length === 0) return;
    
    const container = document.getElementById('wallpaperContainer');
    container.innerHTML = '';
    
    // Create wallpaper elements
    LOFI_CONFIG.wallpapers.forEach((wallpaper, index) => {
        if (wallpaper.type === 'image') {
            const img = document.createElement('img');
            img.className = 'wallpaper-image';
            img.src = wallpaper.src;
            img.onerror = function() {
                this.src = 'https://via.placeholder.com/1920x1080/e9d5ff/ffffff?text=Lofi+Love+OS';
            };
            if (index === 0) img.classList.add('active');
            container.appendChild(img);
        } else if (wallpaper.type === 'video') {
            const video = document.createElement('video');
            video.className = 'wallpaper-video';
            video.src = wallpaper.src;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            if (index === 0) {
                video.classList.add('active');
                video.play();
            }
            container.appendChild(video);
        }
    });
    
    // Start slideshow if multiple wallpapers
    if (LOFI_CONFIG.wallpapers.length > 1) {
        wallpaperInterval = setInterval(nextWallpaper, 10000);
    }
}

function nextWallpaper() {
    const wallpapers = document.querySelectorAll('.wallpaper-image, .wallpaper-video');
    if (wallpapers.length === 0) return;
    
    // Hide current
    wallpapers[currentWallpaperIndex].classList.remove('active');
    if (wallpapers[currentWallpaperIndex].tagName === 'VIDEO') {
        wallpapers[currentWallpaperIndex].pause();
    }
    
    // Show next
    currentWallpaperIndex = (currentWallpaperIndex + 1) % wallpapers.length;
    wallpapers[currentWallpaperIndex].classList.add('active');
    if (wallpapers[currentWallpaperIndex].tagName === 'VIDEO') {
        wallpapers[currentWallpaperIndex].play();
    }
}

// ===== DESKTOP ICONS - Windows-style scattered =====
function createDesktopIcons() {
    const container = document.getElementById('desktopIcons');
    container.innerHTML = '';
    
    const isMobile = window.innerWidth <= 480;
    const isTablet = window.innerWidth <= 768;
    
    // Adjust spacing based on screen size
    const colW = isMobile ? 72 : isTablet ? 82 : 105;
    const rowH = isMobile ? 80 : isTablet ? 90 : 105;
    const startX = isMobile ? 8 : isTablet ? 12 : 20;
    const startY = isMobile ? 8 : isTablet ? 12 : 15;
    const cols = isMobile ? 4 : 2;
    
    APPS.forEach((app, index) => {
        const icon = document.createElement('div');
        icon.className = 'desktop-icon';
        const col = isMobile ? (index % cols) : Math.floor(index / 5);
        const row = isMobile ? Math.floor(index / cols) : (index % 5);
        icon.style.left = (startX + col * colW) + 'px';
        icon.style.top = (startY + row * rowH) + 'px';
        icon.innerHTML = `
            <div class="icon-image">${app.icon}</div>
            <div class="icon-label">${app.name}</div>
        `;
        // Mobile: single tap to open; Desktop: double-click
        if (isTablet) {
            icon.addEventListener('click', () => openApp(app.id));
        } else {
            icon.addEventListener('dblclick', () => openApp(app.id));
        }
        icon.addEventListener('click', (e) => {
            document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
            icon.classList.add('selected');
        });
        container.appendChild(icon);
    });
    
    // Click on desktop to deselect
    container.addEventListener('click', (e) => {
        if (e.target === container) {
            document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
        }
    });
}

// ===== TASKBAR =====
function updateTaskbarTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    });
    const dateString = now.toLocaleDateString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
    });
    
    const taskbarTime = document.getElementById('taskbarTime');
    const taskbarDate = document.getElementById('taskbarDate');
    if (taskbarTime) taskbarTime.textContent = timeString;
    if (taskbarDate) taskbarDate.textContent = dateString;
}

// ===== START MENU =====
function toggleStartMenu() {
    const startMenu = document.getElementById('startMenu');
    
    if (startMenu.style.display === 'none' || !startMenu.style.display) {
        showStartMenu();
    } else {
        startMenu.style.display = 'none';
    }
}

function showStartMenu() {
    const startMenu = document.getElementById('startMenu');
    const startMenuApps = document.getElementById('startMenuApps');
    
    // Populate apps
    startMenuApps.innerHTML = '';
    APPS.forEach(app => {
        const appItem = document.createElement('div');
        appItem.className = 'start-menu-app';
        appItem.innerHTML = `
            <div class="start-menu-app-icon" style="background: ${app.color}20;">
                ${app.icon}
            </div>
            <div class="start-menu-app-name">${app.name}</div>
        `;
        appItem.addEventListener('click', () => {
            openApp(app.id);
            startMenu.style.display = 'none';
        });
        startMenuApps.appendChild(appItem);
    });
    
    startMenu.style.display = 'block';
}

function confirmLogout() {
    if (confirm('Are you sure you want to log out?')) {
        logout();
    }
}

function logout() {
    const desktopScreen = document.getElementById('desktopScreen');
    const loginScreen = document.getElementById('loginScreen');
    
    // Clear logged in user
    localStorage.removeItem('lofi_os_user');
    
    // Transition back to login
    desktopScreen.style.opacity = '0';
    
    setTimeout(() => {
        desktopScreen.classList.remove('active');
        loginScreen.classList.add('active');
        loginScreen.style.opacity = '1';
        
        // Reset login screen
        document.getElementById('passwordPrompt').style.display = 'none';
        document.getElementById('valentineVerification').style.display = 'none';
        document.getElementById('accountSelection').style.display = 'flex';
        document.getElementById('passwordInput').value = '';
        document.getElementById('errorMessage').textContent = '';
    }, 500);
}
