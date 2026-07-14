// ================================================
// LOFI LOVE OS - FUTURE DESTINATIONS (CRUD)
// ================================================

function loadDestinationsApp(container) {
    // Load from localStorage or use defaults
    let destinations = loadFromLocalStorage('destinations');
    if (!destinations) {
        destinations = LOFI_CONFIG.destinations;
        saveToLocalStorage('destinations', destinations);
    }
    
    const wishCount = destinations.filter(d => d.wishlist).length;
    
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">🗺️ Future Destinations</div>
            <div class="app-subtitle">Places we'll explore together · ${destinations.length} dreams</div>
        </div>
        
        <!-- Add destination form -->
        <div style="background: linear-gradient(135deg, rgba(186,230,253,0.2), rgba(134,239,172,0.15)); border-radius: 14px; padding: 18px; margin-bottom: 20px; border: 1px solid rgba(134,239,172,0.3);">
            <div style="font-weight: 700; font-size: 14px; margin-bottom: 12px;">✈️ Add New Dream Destination</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px;">
                <input type="text" id="destName" placeholder="Destination name" 
                       style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none;">
                <input type="text" id="destImage" placeholder="Image URL (optional)" 
                       style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none;">
            </div>
            <div style="margin-bottom: 10px;">
                <textarea id="destDesc" placeholder="Why we want to go here... 💕" rows="2"
                          style="width: 100%; padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none; resize: vertical;"></textarea>
            </div>
            <div style="display: flex; gap: 8px; align-items: center;">
                <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; cursor: pointer;">
                    <input type="checkbox" id="destWishlist" checked> 🌟 On our wishlist
                </label>
                <div style="flex:1;"></div>
                <button onclick="addDestination()" class="btn" style="padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                    + Add Destination
                </button>
            </div>
        </div>
        
        <!-- Stats -->
        <div style="display: flex; gap: 12px; margin-bottom: 18px;">
            <div style="background: rgba(233,213,255,0.15); padding: 10px 16px; border-radius: 10px; font-size: 13px;">
                🗺️ <strong>${destinations.length}</strong> destinations
            </div>
            <div style="background: rgba(134,239,172,0.15); padding: 10px 16px; border-radius: 10px; font-size: 13px;">
                🌟 <strong>${wishCount}</strong> on wishlist
            </div>
        </div>
        
        <!-- Destinations list -->
        <div id="destList" class="grid-2">
            ${destinations.map((dest, i) => `
                <div class="card" style="padding: 0; overflow: hidden; position: relative;">
                    <img src="${dest.image || ''}" alt="${dest.name}" 
                         onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';"
                         style="width: 100%; height: 160px; object-fit: cover;">
                    <div style="display:none; width:100%; height:160px; background: linear-gradient(135deg, var(--sky-blue), var(--lavender)); align-items:center; justify-content:center; font-size:48px;">
                        ✈️
                    </div>
                    <div style="padding: 16px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                            <div style="font-weight: 700; font-size: 17px;">${dest.name}</div>
                            ${dest.wishlist ? '<span style="font-size:14px;" title="On wishlist">🌟</span>' : '<span style="font-size:14px;" title="Visited">✅</span>'}
                        </div>
                        <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 10px; line-height: 1.4;">${dest.description}</div>
                        <div style="display: flex; gap: 6px;">
                            <button onclick="toggleDestWishlist(${i})" 
                                    style="flex:1; padding: 6px; background: rgba(233,213,255,0.15); border: 1px solid var(--border-color); border-radius: 6px; cursor: pointer; font-size: 12px; font-family: var(--font-primary);">
                                ${dest.wishlist ? '✅ Mark Visited' : '🌟 Add to Wishlist'}
                            </button>
                            <button onclick="deleteDestination(${i})" 
                                    style="padding: 6px 10px; background: rgba(254,202,202,0.2); border: 1px solid rgba(239,68,68,0.2); border-radius: 6px; cursor: pointer; font-size: 12px;">
                                🗑️
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        ${destinations.length === 0 ? '<div style="text-align:center; padding:40px; color:var(--text-secondary);">No destinations yet. Let\'s dream together! ✈️💕</div>' : ''}
    `;
}

function addDestination() {
    const name = document.getElementById('destName').value.trim();
    const image = document.getElementById('destImage').value.trim();
    const desc = document.getElementById('destDesc').value.trim();
    const wishlist = document.getElementById('destWishlist').checked;
    
    if (!name) {
        alert('Please enter a destination name, love! ✈️');
        return;
    }
    
    let destinations = loadFromLocalStorage('destinations') || [];
    
    destinations.push({
        name: name,
        image: image || '',
        description: desc || `Can't wait to visit ${name} together! 💕`,
        wishlist: wishlist
    });
    
    saveToLocalStorage('destinations', destinations);
    
    const contentContainer = document.getElementById('content-destinations');
    if (contentContainer) loadDestinationsApp(contentContainer);
}

function deleteDestination(index) {
    let destinations = loadFromLocalStorage('destinations') || [];
    destinations.splice(index, 1);
    saveToLocalStorage('destinations', destinations);
    
    const contentContainer = document.getElementById('content-destinations');
    if (contentContainer) loadDestinationsApp(contentContainer);
}

function toggleDestWishlist(index) {
    let destinations = loadFromLocalStorage('destinations') || [];
    if (destinations[index]) {
        destinations[index].wishlist = !destinations[index].wishlist;
        saveToLocalStorage('destinations', destinations);
    }
    
    const contentContainer = document.getElementById('content-destinations');
    if (contentContainer) loadDestinationsApp(contentContainer);
}

window.addDestination = addDestination;
window.deleteDestination = deleteDestination;
window.toggleDestWishlist = toggleDestWishlist;
