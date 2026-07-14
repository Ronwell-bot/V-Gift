// ================================================
// LOFI LOVE OS - SYSTEM UPDATE (HIDDEN PROPOSAL)
// ================================================

function loadSystemUpdateApp(container) {
    const update = LOFI_CONFIG.systemUpdate;
    
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">💝 System Update Available</div>
            <div class="app-subtitle">Lofi Love OS</div>
        </div>
        
        <div style="text-align: center; padding: 40px 20px;">
            <div style="font-size: 48px; margin-bottom: 30px; animation: pulse 2s ease-in-out infinite;">
                💝
            </div>
            
            <div style="font-size: 24px; font-weight: 700; color: var(--text-primary); margin-bottom: 20px;">
                ${update.title}
            </div>
            
            <div style="background: rgba(233, 213, 255, 0.2); border-radius: 15px; padding: 30px; margin: 30px 0; text-align: left; white-space: pre-line;">
                ${update.message}
            </div>
            
            <div style="margin-top: 40px;">
                <button class="btn" onclick="installUpdate()" 
                        style="padding: 20px 50px; font-size: 18px; background: linear-gradient(135deg, #ffc0cb, #fb7185);">
                    Install Update 💕
                </button>
            </div>
            
            <div style="margin-top: 20px;">
                <button class="btn-secondary" onclick="closeWindow('systemUpdate')">
                    Maybe Later
                </button>
            </div>
        </div>
    `;
}

function installUpdate() {
    const update = LOFI_CONFIG.systemUpdate;
    const container = document.getElementById('content-systemUpdate');
    
    // Show installing animation
    container.innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 64px; margin-bottom: 30px; animation: pulse 1s ease-in-out infinite;">
                💕
            </div>
            
            <div style="font-size: 20px; color: var(--text-primary); margin-bottom: 30px;">
                Installing Valentine Patch...
            </div>
            
            <div style="width: 80%; max-width: 400px; margin: 0 auto;">
                <div style="width: 100%; height: 8px; background: rgba(233, 213, 255, 0.3); border-radius: 4px; overflow: hidden;">
                    <div id="updateProgress" style="width: 0%; height: 100%; background: linear-gradient(90deg, #ffc0cb, #fb7185); border-radius: 4px; transition: width 0.5s;"></div>
                </div>
            </div>
        </div>
    `;
    
    // Animate progress
    let progress = 0;
    const progressBar = document.getElementById('updateProgress');
    
    const interval = setInterval(() => {
        progress += 5;
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            showProposal();
        }
    }, 100);
}

function showProposal() {
    const update = LOFI_CONFIG.systemUpdate;
    const container = document.getElementById('content-systemUpdate');
    
    // Create confetti
    createConfetti(100);
    
    // Play special song if available
    if (update.song) {
        playSound(update.song);
    }
    
    // Show proposal
    container.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
            <div style="font-size: 72px; margin-bottom: 30px; animation: heartBeat 1.5s ease-in-out infinite;">
                💖
            </div>
            
            <div style="font-size: 32px; font-family: var(--font-handwritten); color: var(--text-primary); margin-bottom: 40px; line-height: 1.5; white-space: pre-line;">
                ${update.proposalMessage}
            </div>
            
            <div style="margin-top: 50px;">
                <button class="btn" onclick="acceptProposal()" 
                        style="padding: 20px 60px; font-size: 20px; background: linear-gradient(135deg, #ffc0cb, #fb7185); animation: pulse 2s ease-in-out infinite;">
                    YES! Forever! 💕✨
                </button>
            </div>
        </div>
    `;
    
    // Add heartbeat animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.1); }
            50% { transform: scale(1); }
            75% { transform: scale(1.15); }
        }
    `;
    document.head.appendChild(style);
}

function acceptProposal() {
    const container = document.getElementById('content-systemUpdate');
    
    // More confetti!
    createConfetti(200);
    
    // Vibrate if available
    if ('vibrate' in navigator) {
        navigator.vibrate([100, 50, 100, 50, 100, 50, 200]);
    }
    
    // Show success
    container.innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 96px; margin-bottom: 30px;">
                🎉💕✨
            </div>
            
            <div style="font-size: 36px; font-family: var(--font-handwritten); color: var(--text-primary); margin-bottom: 30px;">
                System Update Complete!
            </div>
            
            <div style="background: linear-gradient(135deg, rgba(255, 192, 203, 0.2), rgba(251, 113, 133, 0.2)); border-radius: 15px; padding: 40px; margin: 30px 0;">
                <div style="font-size: 24px; color: var(--text-primary); margin-bottom: 20px;">
                    Lofi Love OS is now running with:
                </div>
                <div style="font-size: 18px; color: var(--text-secondary); line-height: 2;">
                    ✓ Enhanced emotional connection<br>
                    ✓ Lifetime compatibility mode<br>
                    ✓ Forever together protocol<br>
                    ✓ Infinite love optimization
                </div>
            </div>
            
            <div style="font-size: 28px; font-family: var(--font-handwritten); color: var(--text-primary); margin-top: 40px;">
                Thank you for being my Valentine 💕<br>
                <span style="font-size: 20px; color: var(--text-secondary);">
                    This system will run with you forever ✨
                </span>
            </div>
        </div>
    `;
}

// Attach functions to window
window.installUpdate = installUpdate;
window.acceptProposal = acceptProposal;
