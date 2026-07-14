// ================================================
// LOFI LOVE OS - BOOT SEQUENCE
// ================================================

function startBootSequence() {
    const bootText = document.getElementById('bootText');
    const bootProgress = document.getElementById('bootProgress');
    
    const bootMessages = [
        'Lofi Love OS v1.0',
        'Copyright (C) 2026 My Heart Productions',
        '',
        'Initializing system...',
        'Loading HeartDriver.sys.............[OK]',
        'Checking MemoryOfUs.dll.............[OK]',
        'Initializing LoveKernel.exe.........[OK]',
        '',
        'Memory Test: 1024MB OK',
        'Detecting love levels...............[MAXIMUM]',
        'Emotional cores: 2 detected',
        '',
        'Loading romantic modules...',
        'PhotoMemory.dll.....................[OK]',
        'MusicPlayer.sys.....................[OK]',
        'DateReminder.exe....................[OK]',
        'ForeverProtocol.dll.................[OK]',
        '',
        'Calibrating feelings...............[100%]',
        'Scanning for you...................[FOUND]',
        '',
        'All systems ready.',
        'Booting Lofi Love OS...',
        ''
    ];
    
    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = '';
    
    function typeNextChar() {
        if (lineIndex < bootMessages.length) {
            if (charIndex < bootMessages[lineIndex].length) {
                currentLine += bootMessages[lineIndex][charIndex];
                charIndex++;
                
                // Update display
                const lines = bootMessages.slice(0, lineIndex).join('\n') + '\n' + currentLine;
                bootText.textContent = lines;
                
                // Continue typing
                setTimeout(typeNextChar, 20);
            } else {
                // Move to next line
                lineIndex++;
                charIndex = 0;
                currentLine = '';
                
                if (lineIndex < bootMessages.length) {
                    setTimeout(typeNextChar, 50);
                } else {
                    // Boot sequence complete, show progress bar
                    setTimeout(() => {
                        bootProgress.style.display = 'block';
                        setTimeout(finishBoot, 3000);
                    }, 500);
                }
            }
        }
    }
    
    // Start typing
    typeNextChar();
}

function finishBoot() {
    const bootScreen = document.getElementById('bootScreen');
    const loginScreen = document.getElementById('loginScreen');
    
    // Fade out boot screen
    bootScreen.style.opacity = '0';
    
    setTimeout(() => {
        bootScreen.classList.remove('active');
        loginScreen.classList.add('active');
        loginScreen.style.opacity = '1';
        
        // Update login time
        updateLoginTime();
        setInterval(updateLoginTime, 1000);
    }, 500);
}

function updateLoginTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    });
    const dateString = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    const loginTime = document.getElementById('loginTime');
    if (loginTime) {
        loginTime.textContent = `${timeString} • ${dateString}`;
    }
}
