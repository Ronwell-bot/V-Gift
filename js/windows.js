// ================================================
// LOFI LOVE OS - WINDOW MANAGEMENT SYSTEM
// ================================================

let activeWindows = {};
let highestZIndex = 10;

function createWindow(app) {
    // Check if window already exists
    if (activeWindows[app.id]) {
        focusWindow(app.id);
        return;
    }
    
    const windowsContainer = document.getElementById('windowsContainer');
    
    // Create window element
    const appWindow = document.createElement('div');
    appWindow.className = 'app-window';
    appWindow.id = `window-${app.id}`;
    appWindow.style.zIndex = ++highestZIndex;
    
    // Position window (center with slight offset for each new window)
    const windowCount = Object.keys(activeWindows).length;
    const offset = windowCount * 30;
    appWindow.style.top = `${50 + offset}px`;
    appWindow.style.left = `${50 + offset}px`;
    appWindow.style.width = '600px';
    appWindow.style.height = '500px';
    
    // Create window structure
    appWindow.innerHTML = `
        <div class="window-titlebar" data-window-id="${app.id}">
            <div class="window-title">
                <span class="window-icon">${app.icon}</span>
                <span>${app.name}</span>
            </div>
            <div class="window-controls">
                <button class="window-btn btn-minimize" onclick="minimizeWindow('${app.id}')"></button>
                <button class="window-btn btn-maximize" onclick="toggleMaximize('${app.id}')"></button>
                <button class="window-btn btn-close" onclick="closeWindow('${app.id}')"></button>
            </div>
        </div>
        <div class="window-content" id="content-${app.id}">
            <!-- App content will be loaded here -->
        </div>
    `;
    
    windowsContainer.appendChild(appWindow);
    
    // Make window draggable
    makeDraggable(appWindow, app.id);
    
    // Add to active windows
    activeWindows[app.id] = {
        element: appWindow,
        app: app,
        minimized: false,
        maximized: false
    };
    
    // Add to taskbar
    addToTaskbar(app);
    
    // Focus the window
    appWindow.addEventListener('mousedown', () => focusWindow(app.id));
    
    return appWindow;
}

function makeDraggable(windowElement, appId) {
    const titlebar = windowElement.querySelector('.window-titlebar');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;
    
    titlebar.addEventListener('mousedown', dragStart);
    titlebar.addEventListener('touchstart', dragStart);
    
    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag);
    
    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchend', dragEnd);
    
    function dragStart(e) {
        // Don't drag if clicking on window controls
        if (e.target.classList.contains('window-btn')) return;
        
        // Don't drag if maximized
        if (activeWindows[appId].maximized) return;
        
        if (e.type === 'touchstart') {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }
        
        isDragging = true;
        focusWindow(appId);
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        
        if (e.type === 'touchmove') {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }
        
        xOffset = currentX;
        yOffset = currentY;
        
        setTranslate(currentX, currentY, windowElement);
    }
    
    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
    }
    
    function setTranslate(xPos, yPos, el) {
        el.style.left = xPos + 'px';
        el.style.top = yPos + 'px';
    }
}

function focusWindow(appId) {
    const window = activeWindows[appId];
    if (!window) return;
    
    // Bring to front
    window.element.style.zIndex = ++highestZIndex;
    
    // Update taskbar
    document.querySelectorAll('.taskbar-app').forEach(app => {
        app.classList.remove('active');
    });
    
    const taskbarApp = document.querySelector(`[data-taskbar-id="${appId}"]`);
    if (taskbarApp) {
        taskbarApp.classList.add('active');
    }
}

function minimizeWindow(appId) {
    const window = activeWindows[appId];
    if (!window) return;
    
    window.element.classList.add('minimized');
    window.minimized = true;
    
    // Update taskbar
    const taskbarApp = document.querySelector(`[data-taskbar-id="${appId}"]`);
    if (taskbarApp) {
        taskbarApp.classList.remove('active');
    }
}

function restoreWindow(appId) {
    const window = activeWindows[appId];
    if (!window) return;
    
    window.element.classList.remove('minimized');
    window.minimized = false;
    
    focusWindow(appId);
}

function toggleMaximize(appId) {
    const window = activeWindows[appId];
    if (!window) return;
    
    if (window.maximized) {
        window.element.classList.remove('maximized');
        window.maximized = false;
    } else {
        window.element.classList.add('maximized');
        window.maximized = true;
    }
}

function closeWindow(appId) {
    const window = activeWindows[appId];
    if (!window) return;
    
    // Remove from DOM
    window.element.remove();
    
    // Remove from active windows
    delete activeWindows[appId];
    
    // Remove from taskbar
    removeFromTaskbar(appId);
}

function addToTaskbar(app) {
    const taskbarApps = document.getElementById('taskbarApps');
    
    const taskbarApp = document.createElement('div');
    taskbarApp.className = 'taskbar-app active';
    taskbarApp.dataset.taskbarId = app.id;
    taskbarApp.textContent = app.name;
    
    taskbarApp.addEventListener('click', () => {
        if (activeWindows[app.id].minimized) {
            restoreWindow(app.id);
        } else {
            focusWindow(app.id);
        }
    });
    
    taskbarApps.appendChild(taskbarApp);
}

function removeFromTaskbar(appId) {
    const taskbarApp = document.querySelector(`[data-taskbar-id="${appId}"]`);
    if (taskbarApp) {
        taskbarApp.remove();
    }
}

// Mobile: Make all windows fullscreen
if (window.innerWidth <= 768) {
    const originalCreateWindow = createWindow;
    createWindow = function(app) {
        const window = originalCreateWindow(app);
        if (window) {
            window.classList.add('maximized');
            activeWindows[app.id].maximized = true;
        }
        return window;
    };
}
