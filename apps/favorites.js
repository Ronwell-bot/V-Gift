// ================================================
// LOFI LOVE OS - OUR FAVORITE THINGS (CRUD)
// ================================================

function loadFavoritesApp(container) {
    let favorites = loadFromLocalStorage('our_favorites');
    if (!favorites) {
        // Convert from config format {category: [items]} to flat array
        favorites = [];
        Object.entries(LOFI_CONFIG.favorites).forEach(([category, items]) => {
            items.forEach(item => {
                favorites.push({ id: Date.now() + Math.random(), category, text: item, heart: false });
            });
        });
        saveToLocalStorage('our_favorites', favorites);
    }

    const categoryConfig = {
        "Our Songs":              { emoji: '🎵', color: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
        "Our Places":             { emoji: '📍', color: '#86efac', bg: 'rgba(134,239,172,0.08)' },
        "Our Inside Jokes":       { emoji: '😂', color: '#fbbf24', bg: 'rgba(251,191,36,0.08)' },
        "Things I Love About You":{ emoji: '💖', color: '#fb7185', bg: 'rgba(251,113,133,0.08)' },
        "Our Foods":              { emoji: '🍜', color: '#f97316', bg: 'rgba(249,115,22,0.08)' },
        "Our Movies":             { emoji: '🎬', color: '#60a5fa', bg: 'rgba(96,165,250,0.08)' },
        "Our Dreams":             { emoji: '✨', color: '#e9d5ff', bg: 'rgba(233,213,255,0.12)' }
    };

    const getCategories = () => {
        const cats = [...new Set(favorites.map(f => f.category))];
        return cats;
    };

    const getCatConfig = (cat) => categoryConfig[cat] || { emoji: '💜', color: '#c7d2fe', bg: 'rgba(199,210,254,0.08)' };

    const renderFavorites = () => {
        const list = document.getElementById('favList');
        if (!list) return;
        const categories = getCategories();
        if (categories.length === 0) {
            list.innerHTML = `<div style="text-align:center; padding:40px;"><div style="font-size:48px; margin-bottom:12px;">💖</div><div style="font-weight:700;">No favorites yet</div><div style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Start adding things you both love!</div></div>`;
            return;
        }
        list.innerHTML = categories.map(cat => {
            const c = getCatConfig(cat);
            const items = favorites.filter(f => f.category === cat);
            return `
                <div style="margin-bottom:20px;">
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
                        <div style="width:36px; height:36px; border-radius:10px; background:${c.bg}; border:1.5px solid ${c.color}; display:flex; align-items:center; justify-content:center; font-size:18px;">${c.emoji}</div>
                        <div>
                            <div style="font-weight:700; font-size:15px; color:var(--text-primary);">${cat}</div>
                            <div style="font-size:11px; color:var(--text-secondary);">${items.length} item${items.length !== 1 ? 's' : ''}</div>
                        </div>
                    </div>
                    <div style="display:flex; flex-direction:column; gap:6px; padding-left:14px; border-left:2.5px solid ${c.color};">
                        ${items.map(item => `
                            <div style="display:flex; align-items:center; gap:10px; padding:10px 14px; background:${c.bg}; border-radius:10px; transition:all 0.2s;">
                                <button onclick="toggleFavHeart(${JSON.stringify(item.id).replace(/"/g, '&quot;')})" style="background:none; border:none; cursor:pointer; font-size:16px; transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">${item.heart ? '❤️' : '🤍'}</button>
                                <div style="flex:1; font-size:13px; color:var(--text-primary); font-weight:500;">${item.text}</div>
                                <button onclick="deleteFavorite(${JSON.stringify(item.id).replace(/"/g, '&quot;')})" style="background:none; border:none; cursor:pointer; font-size:14px; opacity:0.3; transition:opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.3'">✕</button>
                            </div>
                        `).join('')}
                    </div>
                </div>`;
        }).join('');
    };

    const existingCats = Object.keys(categoryConfig);

    container.innerHTML = `
        <div style="background:linear-gradient(135deg, #2d1b4e, #1a1028); border-radius:16px; padding:28px; margin-bottom:20px; text-align:center; position:relative; overflow:hidden;">
            <div style="position:absolute; top:0; left:0; right:0; bottom:0; background:radial-gradient(circle at 60% 40%, rgba(251,113,133,0.12), transparent 60%);"></div>
            <div style="position:relative; z-index:1;">
                <div style="font-size:36px; margin-bottom:8px;">💖</div>
                <div style="font-size:22px; font-weight:700; color:#e9d5ff; margin-bottom:6px;">Our Favorite Things</div>
                <div style="font-size:13px; color:rgba(233,213,255,0.6);">All the little things that make us, us 💕</div>
                <div style="display:flex; gap:12px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
                    <div style="font-size:11px; padding:4px 12px; border-radius:20px; background:rgba(255,255,255,0.08); color:rgba(233,213,255,0.7);">${favorites.length} favorites</div>
                    <div style="font-size:11px; padding:4px 12px; border-radius:20px; background:rgba(255,255,255,0.08); color:rgba(233,213,255,0.7);">${favorites.filter(f => f.heart).length} ❤️ loved</div>
                </div>
            </div>
        </div>

        <div style="background:rgba(233,213,255,0.08); border:1.5px solid rgba(233,213,255,0.2); border-radius:14px; padding:20px; margin-bottom:20px;">
            <div style="font-weight:700; font-size:14px; color:var(--text-primary); margin-bottom:14px;">✨ Add New Favorite</div>
            <input id="favText" type="text" placeholder="What do you both love?" style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; margin-bottom:10px; background:white; box-sizing:border-box;" />
            <div style="display:flex; gap:10px;">
                <select id="favCategory" style="flex:1; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; background:white;">
                    ${existingCats.map(c => `<option value="${c}">${categoryConfig[c].emoji} ${c}</option>`).join('')}
                    <option value="__custom__">📝 Custom category...</option>
                </select>
                <button onclick="addFavoriteItem()" style="padding:10px 20px; border:none; border-radius:10px; background:linear-gradient(135deg, var(--lavender), var(--soft-purple)); color:var(--text-primary); font-family:var(--font-primary); font-weight:700; cursor:pointer; font-size:13px; white-space:nowrap;">+ Add</button>
            </div>
            <input id="favCustomCat" type="text" placeholder="Custom category name..." style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; margin-top:10px; background:white; display:none; box-sizing:border-box;" />
        </div>

        <div id="favList"></div>
    `;

    // Show/hide custom category input
    document.getElementById('favCategory').addEventListener('change', function() {
        document.getElementById('favCustomCat').style.display = this.value === '__custom__' ? 'block' : 'none';
    });

    renderFavorites();

    window.addFavoriteItem = function() {
        const text = document.getElementById('favText').value.trim();
        let category = document.getElementById('favCategory').value;
        if (category === '__custom__') {
            category = document.getElementById('favCustomCat').value.trim();
            if (!category) return;
        }
        if (!text) return;
        favorites.push({ id: Date.now() + Math.random(), category, text, heart: false });
        saveToLocalStorage('our_favorites', favorites);
        document.getElementById('favText').value = '';
        renderFavorites();
    };

    window.toggleFavHeart = function(id) {
        const item = favorites.find(f => f.id === id);
        if (item) item.heart = !item.heart;
        saveToLocalStorage('our_favorites', favorites);
        renderFavorites();
    };

    window.deleteFavorite = function(id) {
        favorites = favorites.filter(f => f.id !== id);
        saveToLocalStorage('our_favorites', favorites);
        renderFavorites();
    };
}
