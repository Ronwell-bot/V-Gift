// ================================================
// LOFI LOVE OS - FINANCIAL TRACKER (CRUD)
// ================================================

function loadFinancialApp(container) {
    // Load from localStorage or use defaults
    let transactions = loadFromLocalStorage('financial_transactions');
    if (!transactions) {
        transactions = LOFI_CONFIG.financialData.transactions;
        saveToLocalStorage('financial_transactions', transactions);
    }
    
    const total = transactions.reduce((sum, tx) => sum + (tx.type === 'expense' ? -tx.amount : tx.amount), 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">📊 Financial Tracker</div>
            <div class="app-subtitle">Tracking our future together 💕</div>
        </div>
        
        <!-- Sweet message banner -->
        <div style="background: linear-gradient(135deg, #fdf2f8, #fce7f3); border-radius: 14px; padding: 20px; margin-bottom: 20px; text-align: center; border: 1px solid #fbcfe8;">
            <div style="font-size: 28px; margin-bottom: 8px;">💰💕</div>
            <div style="font-family: var(--font-handwritten); font-size: 18px; color: #be185d;">
                "Let's build our future together, one peso at a time."
            </div>
            <div style="font-size: 13px; color: #9d174d; margin-top: 4px;">Every small saving brings us closer to our dreams ✨</div>
        </div>
        
        <!-- Summary cards -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px;">
            <div style="background: linear-gradient(135deg, #dcfce7, #bbf7d0); border-radius: 12px; padding: 16px; text-align: center;">
                <div style="font-size: 12px; color: #166534; font-weight: 600;">Balance</div>
                <div style="font-size: 22px; font-weight: 700; color: #15803d;" id="finBalance">₱${Math.abs(total).toLocaleString()}</div>
            </div>
            <div style="background: linear-gradient(135deg, #fef2f2, #fecaca); border-radius: 12px; padding: 16px; text-align: center;">
                <div style="font-size: 12px; color: #991b1b; font-weight: 600;">Total Spent</div>
                <div style="font-size: 22px; font-weight: 700; color: #dc2626;" id="finSpent">₱${totalExpenses.toLocaleString()}</div>
            </div>
        </div>
        
        <!-- Add transaction form -->
        <div style="background: rgba(233,213,255,0.1); border-radius: 14px; padding: 18px; margin-bottom: 20px; border: 1px solid var(--border-color);">
            <div style="font-weight: 700; font-size: 14px; margin-bottom: 12px;">Add New Entry</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px;">
                <input type="text" id="finDesc" placeholder="Description" 
                       style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none;">
                <input type="number" id="finAmount" placeholder="Amount (₱)" 
                       style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none;">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px;">
                <select id="finCategory" style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none; background: white;">
                    ${LOFI_CONFIG.financialData.categories.map(c => `<option value="${c}">${c}</option>`).join('')}
                </select>
                <select id="finType" style="padding: 10px 12px; border: 1.5px solid var(--border-color); border-radius: 8px; font-family: var(--font-primary); font-size: 13px; outline: none; background: white;">
                    <option value="expense">Expense 💸</option>
                    <option value="income">Income 💰</option>
                </select>
            </div>
            <button onclick="addFinTransaction()" class="btn" style="width: 100%; padding: 10px; border: none; border-radius: 8px; cursor: pointer; font-size: 13px;">
                + Add Entry
            </button>
        </div>
        
        <!-- Transaction list -->
        <div style="font-weight: 700; font-size: 15px; margin-bottom: 10px;">Recent Transactions</div>
        <div id="finList">
            ${renderFinTransactions(transactions)}
        </div>
        ${transactions.length === 0 ? '<div style="text-align:center; padding:30px; color:var(--text-secondary);">No entries yet. Start tracking together! 💕</div>' : ''}
    `;
}

function renderFinTransactions(transactions) {
    return transactions.slice().reverse().map(tx => `
        <div class="card" style="display:flex; justify-content:space-between; align-items:center; padding:14px 16px;" data-fin-id="${tx.id}">
            <div style="flex:1; min-width:0;">
                <div style="font-weight:600; font-size:14px;">${tx.description}</div>
                <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">${tx.date} · ${tx.category}</div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <div style="font-weight:700; font-size:15px; color:${tx.type === 'expense' ? '#ef4444' : '#22c55e'};">
                    ${tx.type === 'expense' ? '-' : '+'}₱${tx.amount.toLocaleString()}
                </div>
                <button onclick="deleteFinTransaction(${tx.id})" 
                        style="background:none; border:none; cursor:pointer; font-size:16px; padding:4px; opacity:0.5; transition:opacity 0.15s;"
                        onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.5'">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addFinTransaction() {
    const desc = document.getElementById('finDesc').value.trim();
    const amount = parseFloat(document.getElementById('finAmount').value);
    const category = document.getElementById('finCategory').value;
    const type = document.getElementById('finType').value;
    
    if (!desc || !amount || amount <= 0) {
        alert('Please fill in all fields, love! 💕');
        return;
    }
    
    let transactions = loadFromLocalStorage('financial_transactions') || [];
    const newId = transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1;
    const now = new Date();
    
    transactions.push({
        id: newId,
        type: type,
        category: category,
        amount: amount,
        description: desc,
        date: now.toISOString().split('T')[0]
    });
    
    saveToLocalStorage('financial_transactions', transactions);
    
    // Reload the app
    const contentContainer = document.getElementById('content-financial');
    if (contentContainer) loadFinancialApp(contentContainer);
}

function deleteFinTransaction(id) {
    let transactions = loadFromLocalStorage('financial_transactions') || [];
    transactions = transactions.filter(t => t.id !== id);
    saveToLocalStorage('financial_transactions', transactions);
    
    const contentContainer = document.getElementById('content-financial');
    if (contentContainer) loadFinancialApp(contentContainer);
}

window.addFinTransaction = addFinTransaction;
window.deleteFinTransaction = deleteFinTransaction;
