// ================================================
// LOFI LOVE OS - JOURNAL APP (CRUD)
// ================================================

function loadJournalApp(container) {
    let entries = loadFromLocalStorage('journal_entries');
    if (!entries || entries.length === 0) {
        entries = LOFI_CONFIG.journalEntries.map(e => ({...e, author: 'Anonymous 💜'}));
        saveToLocalStorage('journal_entries', entries);
    }

    const renderEntries = () => {
        const list = document.getElementById('journalList');
        if (!list) return;
        if (entries.length === 0) {
            list.innerHTML = `
                <div style="text-align:center; padding:50px 20px;">
                    <div style="font-size:56px; margin-bottom:16px;">💌</div>
                    <div style="font-size:18px; font-weight:700; color:var(--text-primary); margin-bottom:8px;">No entries yet</div>
                    <div style="font-size:14px; color:var(--text-secondary);">Write something your heart can't say out loud...</div>
                </div>`;
            return;
        }
        list.innerHTML = entries.sort((a,b) => (b.timestamp||0) - (a.timestamp||0)).map(entry => `
            <div style="background:linear-gradient(135deg, rgba(199,210,254,0.15), rgba(233,213,255,0.1)); border-radius:16px; padding:0; margin-bottom:16px; overflow:hidden; border:1px solid rgba(233,213,255,0.2);">
                <div style="background:linear-gradient(135deg, rgba(199,210,254,0.3), rgba(233,213,255,0.2)); padding:16px 20px; display:flex; justify-content:space-between; align-items:flex-start;">
                    <div>
                        <div style="font-weight:700; font-size:16px; color:var(--text-primary); margin-bottom:4px;">${entry.title}</div>
                        <div style="font-size:12px; color:var(--text-secondary); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <span>📅 ${entry.date}</span>
                            <span style="width:4px; height:4px; background:var(--text-secondary); border-radius:50%; display:inline-block;"></span>
                            <span>✍️ ${entry.author || 'Anonymous 💜'}</span>
                        </div>
                    </div>
                    <button onclick="deleteJournalEntry(${entry.id})" style="background:none; border:none; cursor:pointer; font-size:18px; padding:4px; opacity:0.5; transition:opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.5'">🗑️</button>
                </div>
                <div style="padding:16px 20px; font-size:14px; color:var(--text-primary); line-height:1.7; white-space:pre-wrap;">${entry.content}</div>
            </div>
        `).join('');
    };

    container.innerHTML = `
        <div style="background:linear-gradient(135deg, #2d1b4e, #1a1028); border-radius:16px; padding:28px; margin-bottom:20px; text-align:center; position:relative; overflow:hidden;">
            <div style="position:absolute; top:0; left:0; right:0; bottom:0; background:radial-gradient(circle at 20% 50%, rgba(199,210,254,0.1), transparent 60%);"></div>
            <div style="position:relative; z-index:1;">
                <div style="font-size:36px; margin-bottom:8px;">📝</div>
                <div style="font-size:22px; font-weight:700; color:#e9d5ff; margin-bottom:6px;">Things I Can't Say</div>
                <div style="font-size:13px; color:rgba(233,213,255,0.6);">Words my heart whispers when my lips stay silent 💜</div>
            </div>
        </div>

        <div style="background:rgba(233,213,255,0.08); border:1.5px solid rgba(233,213,255,0.2); border-radius:14px; padding:20px; margin-bottom:20px;">
            <div style="font-weight:700; font-size:14px; color:var(--text-primary); margin-bottom:14px;">✨ New Entry</div>
            <input id="journalTitle" type="text" placeholder="Title of your thoughts..." style="width:100%; padding:12px 16px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:14px; margin-bottom:10px; background:white; box-sizing:border-box;" />
            <input id="journalAuthor" type="text" placeholder="Written by... (your name 💕)" style="width:100%; padding:12px 16px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:14px; margin-bottom:10px; background:white; box-sizing:border-box;" />
            <textarea id="journalContent" placeholder="Pour your heart out here..." rows="4" style="width:100%; padding:12px 16px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:14px; margin-bottom:12px; resize:vertical; background:white; box-sizing:border-box;"></textarea>
            <button onclick="addJournalEntry()" style="padding:10px 24px; border:none; border-radius:10px; background:linear-gradient(135deg, var(--lavender), var(--soft-purple)); color:var(--text-primary); font-family:var(--font-primary); font-weight:700; cursor:pointer; font-size:14px; transition:all 0.2s;">💌 Publish Entry</button>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <div style="font-weight:700; font-size:15px; color:var(--text-primary);">📖 All Entries</div>
            <div style="font-size:12px; color:var(--text-secondary);">${entries.length} entries</div>
        </div>
        <div id="journalList"></div>
    `;

    renderEntries();

    window.addJournalEntry = function() {
        const title = document.getElementById('journalTitle').value.trim();
        const author = document.getElementById('journalAuthor').value.trim() || 'Anonymous 💜';
        const content = document.getElementById('journalContent').value.trim();
        if (!title || !content) return;
        const now = new Date();
        entries.push({
            id: Date.now(),
            title, author, content,
            date: now.toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'}),
            timestamp: now.getTime()
        });
        saveToLocalStorage('journal_entries', entries);
        document.getElementById('journalTitle').value = '';
        document.getElementById('journalAuthor').value = '';
        document.getElementById('journalContent').value = '';
        renderEntries();
    };

    window.deleteJournalEntry = function(id) {
        entries = entries.filter(e => e.id !== id);
        saveToLocalStorage('journal_entries', entries);
        renderEntries();
    };
}

// Uses loadFromLocalStorage/saveToLocalStorage from js/apps.js
