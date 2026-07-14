// ================================================
// LOFI LOVE OS - OUR TRIPS APP
// ================================================

function loadTripsApp(container) {
    const trips = LOFI_CONFIG.trips;
    
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">📁 Our Trips</div>
            <div class="app-subtitle">${trips.length} adventures together</div>
        </div>
        
        <div class="app-section">
            ${trips.map((trip, index) => `
                <div class="card" style="margin-bottom: 20px;">
                    <div style="font-size: 20px; font-weight: 700; color: var(--text-primary); margin-bottom: 10px;">
                        ${trip.name}
                    </div>
                    <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 15px;">
                        ${trip.date}
                    </div>
                    <div class="photo-grid" style="margin-bottom: 15px;">
                        ${trip.photos.map(photo => `
                            <img src="${photo}" alt="${trip.name}" 
                                 onerror="this.src='https://via.placeholder.com/150/e9d5ff/ffffff?text=Photo'"
                                 style="width: 100%; border-radius: 8px; cursor: pointer;">
                        `).join('')}
                    </div>
                    <div style="font-style: italic; color: var(--text-secondary);">
                        ${trip.description}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}
