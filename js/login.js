// ================================================
// LOFI LOVE OS - LOGIN & VALENTINE VERIFICATION
// ================================================

let selectedUser = null;
const CORRECT_PASSWORD = 'valentineAccepted2026';

// Initialize login accounts
document.addEventListener('DOMContentLoaded', () => {
    const accountCards = document.querySelectorAll('.account-card');
    accountCards.forEach(card => {
        card.addEventListener('click', () => selectAccount(card.dataset.user));
    });
});

function selectAccount(username) {
    selectedUser = username;
    
    // Hide account selection
    document.getElementById('accountSelection').style.display = 'none';
    
    // Show password prompt
    const passwordPrompt = document.getElementById('passwordPrompt');
    passwordPrompt.style.display = 'block';
    
    // Update selected user info
    const user = LOFI_CONFIG.users[username];
    document.getElementById('selectedUsername').textContent = user.name;
    
    const avatar = document.getElementById('selectedAvatar');
    avatar.innerHTML = `<img src="${user.avatar}" alt="${user.name}" onerror="this.src='https://via.placeholder.com/60/ffc0cb/ffffff?text=${user.name[0]}'">`;
    
    // Focus on password input
    setTimeout(() => {
        document.getElementById('passwordInput').focus();
    }, 300);
    
    // Allow Enter key to login
    document.getElementById('passwordInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            attemptLogin();
        }
    });
}

function backToAccounts() {
    document.getElementById('passwordPrompt').style.display = 'none';
    document.getElementById('accountSelection').style.display = 'flex';
    document.getElementById('passwordInput').value = '';
    document.getElementById('errorMessage').textContent = '';
    selectedUser = null;
}

function attemptLogin() {
    const password = document.getElementById('passwordInput').value;
    const errorMessage = document.getElementById('errorMessage');
    
    if (password === CORRECT_PASSWORD) {
        // Successful login
        loginSuccess();
    } else {
        // Show hint
        errorMessage.textContent = "Incorrect password. Hint: It's something I hope you'll say.";
        
        // Shake animation
        const passwordPrompt = document.getElementById('passwordPrompt');
        passwordPrompt.style.animation = 'shake 0.5s';
        setTimeout(() => {
            passwordPrompt.style.animation = '';
        }, 500);
    }
}

function showValentineVerification() {
    document.getElementById('passwordPrompt').style.display = 'none';
    document.getElementById('valentineVerification').style.display = 'block';
    document.getElementById('playfulMessage').textContent = '';
}

function valentineYes() {
    const playfulMessage = document.getElementById('playfulMessage');
    playfulMessage.innerHTML = '💕 Password Verified.<br>Access Granted. 💕';
    playfulMessage.style.background = '#dcfce7';
    playfulMessage.style.color = '#15803d';
    
    // Auto-fill password and login
    setTimeout(() => {
        document.getElementById('passwordInput').value = CORRECT_PASSWORD;
        loginSuccess();
    }, 1500);
}

function valentineNo() {
    const btnNo = document.getElementById('btnNo');
    const playfulMessage = document.getElementById('playfulMessage');
    
    // Get random response
    const responses = LOFI_CONFIG.noResponses;
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    playfulMessage.textContent = randomResponse;
    playfulMessage.style.background = '#fef3c7';
    playfulMessage.style.color = '#92400e';
    
    // Make the button move/dodge
    const randomX = Math.random() * 50 - 25;
    const randomY = Math.random() * 50 - 25;
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    // Reset position after a delay
    setTimeout(() => {
        btnNo.style.transform = 'translate(0, 0)';
    }, 1000);
}

function loginSuccess() {
    const loginScreen = document.getElementById('loginScreen');
    const desktopScreen = document.getElementById('desktopScreen');
    
    // Store logged in user
    localStorage.setItem('lofi_os_user', selectedUser);
    
    // Transition to desktop
    loginScreen.style.opacity = '0';
    
    setTimeout(() => {
        loginScreen.classList.remove('active');
        desktopScreen.classList.add('active');
        desktopScreen.style.opacity = '1';
        
        // Initialize desktop
        initializeDesktop();
    }, 500);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
