// ================================================
// LOFI LOVE OS - DATES TO REMEMBER (CRUD + Timeline)
// ================================================

function loadDatesApp(container) {
    let dates = loadFromLocalStorage('important_dates');
    if (!dates || dates.length === 0) {
        dates = LOFI_CONFIG.importantDates.map((d,i) => ({...d, id: d.id || Date.now() + i}));
        saveToLocalStorage('important_dates', dates);
    }

    const typeConfig = {
        anniversary: { emoji: '💍', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)', label: 'Anniversary' },
        milestone:   { emoji: '🌟', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', label: 'Milestone' },
        upcoming:    { emoji: '💝', color: '#fb7185', bg: 'rgba(251,113,133,0.1)', label: 'Upcoming' },
        memory:      { emoji: '📸', color: '#86efac', bg: 'rgba(134,239,172,0.1)', label: 'Memory' },
        special:     { emoji: '✨', color: '#e9d5ff', bg: 'rgba(233,213,255,0.15)', label: 'Special' }
    };

    const getDaysUntil = (dateStr) => {
        const d = new Date(dateStr);
        const now = new Date();
        const thisYear = new Date(now.getFullYear(), d.getMonth(), d.getDate());
        if (thisYear < now) thisYear.setFullYear(now.getFullYear() + 1);
        return Math.ceil((thisYear - now) / (1000*60*60*24));
    };

    const renderDates = () => {
        const list = document.getElementById('datesList');
        if (!list) return;
        const sorted = [...dates].sort((a,b) => new Date(a.date) - new Date(b.date));
        if (sorted.length === 0) {
            list.innerHTML = `<div style="text-align:center; padding:40px;"><div style="font-size:48px; margin-bottom:12px;">📅</div><div style="font-weight:700; color:var(--text-primary);">No dates yet</div><div style="font-size:13px; color:var(--text-secondary); margin-top:4px;">Add your first special date above!</div></div>`;
            return;
        }
        list.innerHTML = sorted.map(d => {
            const t = typeConfig[d.type] || typeConfig.special;
            const daysAway = getDaysUntil(d.date);
            const isPast = new Date(d.date) < new Date();
            return `
            <div style="display:flex; gap:16px; margin-bottom:4px; position:relative;">
                <div style="display:flex; flex-direction:column; align-items:center; width:40px; flex-shrink:0;">
                    <div style="width:36px; height:36px; border-radius:50%; background:${t.bg}; border:2.5px solid ${t.color}; display:flex; align-items:center; justify-content:center; font-size:16px; z-index:1;">${t.emoji}</div>
                    <div style="width:2px; flex:1; background:linear-gradient(to bottom, ${t.color}, rgba(233,213,255,0.2)); margin-top:4px;"></div>
                </div>
                <div style="flex:1; background:${t.bg}; border:1px solid rgba(233,213,255,0.15); border-radius:14px; padding:16px; margin-bottom:16px; transition:all 0.2s;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                        <div>
                            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                                <span style="font-weight:700; font-size:15px; color:var(--text-primary);">${d.title}</span>
                                <span style="font-size:10px; padding:3px 8px; border-radius:20px; background:${t.color}; color:white; font-weight:700;">${t.label}</span>
                            </div>
                            <div style="font-size:12px; color:var(--text-secondary); margin-bottom:8px; display:flex; gap:10px; flex-wrap:wrap;">
                                <span>📅 ${new Date(d.date).toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'})}</span>
                                <span style="font-weight:600; color:${daysAway <= 30 ? '#fb7185' : 'var(--text-secondary)'};">${daysAway === 0 ? '🎉 Today!' : daysAway + ' days away'}</span>
                            </div>
                            <div style="font-size:13px; color:var(--text-primary); line-height:1.6;">${d.description}</div>
                        </div>
                        <button onclick="deleteDate(${d.id})" style="background:none; border:none; cursor:pointer; font-size:16px; opacity:0.4; transition:opacity 0.2s; flex-shrink:0; padding:4px;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.4'">🗑️</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    };

    container.innerHTML = `
        <div style="background:linear-gradient(135deg, #2d1b4e, #1a1028); border-radius:16px; padding:28px; margin-bottom:20px; text-align:center; position:relative; overflow:hidden;">
            <div style="position:absolute; top:0; left:0; right:0; bottom:0; background:radial-gradient(circle at 30% 60%, rgba(251,191,36,0.12), transparent 60%);"></div>
            <div style="position:relative; z-index:1;">
                <div style="font-size:36px; margin-bottom:8px;">📅</div>
                <div style="font-size:22px; font-weight:700; color:#e9d5ff; margin-bottom:6px;">Dates to Remember</div>
                <div style="font-size:13px; color:rgba(233,213,255,0.6);">Our timeline of love 💕</div>
                <div style="display:flex; gap:12px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
                    ${Object.entries(typeConfig).map(([k,v]) => `<span style="font-size:11px; padding:4px 10px; border-radius:20px; background:rgba(255,255,255,0.08); color:rgba(233,213,255,0.7);">${v.emoji} ${v.label}</span>`).join('')}
                </div>
            </div>
        </div>

        <div style="background:rgba(233,213,255,0.08); border:1.5px solid rgba(233,213,255,0.2); border-radius:14px; padding:20px; margin-bottom:20px;">
            <div style="font-weight:700; font-size:14px; color:var(--text-primary); margin-bottom:14px;">💝 Add New Date</div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <input id="dateTitle" type="text" placeholder="What's the occasion?" style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; background:white; box-sizing:border-box;" />
                <input id="dateDate" type="date" style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; background:white; box-sizing:border-box;" />
            </div>
            <select id="dateType" style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; margin-top:10px; background:white; box-sizing:border-box;">
                <option value="anniversary">💍 Anniversary</option>
                <option value="milestone">🌟 Milestone</option>
                <option value="upcoming">💝 Upcoming</option>
                <option value="memory">📸 Memory</option>
                <option value="special">✨ Special</option>
            </select>
            <input id="dateDesc" type="text" placeholder="Why is this date special? 💕" style="width:100%; padding:11px 14px; border:1.5px solid var(--border-color); border-radius:10px; font-family:var(--font-primary); font-size:13px; margin-top:10px; background:white; box-sizing:border-box;" />
            <button onclick="addNewDate()" style="margin-top:12px; padding:10px 24px; border:none; border-radius:10px; background:linear-gradient(135deg, var(--lavender), var(--soft-purple)); color:var(--text-primary); font-family:var(--font-primary); font-weight:700; cursor:pointer; font-size:14px;">📅 Save Date</button>
        </div>

        <div id="datesList"></div>
    `;

    renderDates();

    window.addNewDate = function() {
        const title = document.getElementById('dateTitle').value.trim();
        const date = document.getElementById('dateDate').value;
        const type = document.getElementById('dateType').value;
        const description = document.getElementById('dateDesc').value.trim();
        if (!title || !date) return;
        dates.push({ id: Date.now(), title, date, type, description: description || '💕' });
        saveToLocalStorage('important_dates', dates);
        document.getElementById('dateTitle').value = '';
        document.getElementById('dateDate').value = '';
        document.getElementById('dateDesc').value = '';
        renderDates();
    };

    window.deleteDate = function(id) {
        dates = dates.filter(d => d.id !== id);
        saveToLocalStorage('important_dates', dates);
        renderDates();
    };
}
