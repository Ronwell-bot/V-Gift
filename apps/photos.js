// ================================================
// LOFI LOVE OS - PHOTOGRAPHS APP (Enhanced Gallery)
// ================================================

function loadPhotosApp(container) {
    // All 23 images in the assets folder
    const allImages = [
        { src: "assets/images/0d43f056-7b3c-4dff-b659-a9a0ed0b3d37.jpg", caption: "You look stunning here 💕" },
        { src: "assets/images/1a170a78-8a69-4684-a333-b10cf1089d35.jpg", caption: "My favorite smile 🌸" },
        { src: "assets/images/3359bb77-de2b-4b79-a516-67121f9e92e6.jpg", caption: "Together forever 💜" },
        { src: "assets/images/35ba2ca7-1d33-450a-94be-cc04749bd84e.jpg", caption: "Our adventure begins ✨" },
        { src: "assets/images/37fd04b0-f459-4249-b07c-1bfe995e04b6.jpg", caption: "That golden hour glow ☀️" },
        { src: "assets/images/4c88d676-8344-437c-b987-9d3550cebd93.jpg", caption: "Perfect moment 💖" },
        { src: "assets/images/534fbb61-6fa5-4382-b499-80148ed7d944.jpg", caption: "Can't stop smiling 😊" },
        { src: "assets/images/6413a0d9-c898-4c52-b07a-845b1518c6f0.jpg", caption: "Love in the air 🌹" },
        { src: "assets/images/6d833a43-ea67-4677-a034-0e44a5b3a668.jpg", caption: "Dreamy vibes 🌙" },
        { src: "assets/images/77a732e8-a96f-4e8a-83dc-cec671a3d0b7.jpg", caption: "My whole world 💗" },
        { src: "assets/images/7a6046b8-3988-44f6-a6a6-fbe8eb686167.jpg", caption: "Soulmates 💞" },
        { src: "assets/images/7d7600ab-be3d-41ce-8ce0-895f03355674.jpg", caption: "Magical memories ✨" },
        { src: "assets/images/8e62c73a-a216-44fc-88ce-3fc7ab3b3c58.jpg", caption: "You + Me = Everything 💜" },
        { src: "assets/images/9e6e9bbb-c390-40dc-b9e4-7053d12615f8.jpg", caption: "Our first date 💕" },
        { src: "assets/images/afb3c1da-1488-4dda-bc72-f8b9ec414ca6.jpg", caption: "That beautiful sunset 🌅" },
        { src: "assets/images/b0bdddd2-31ed-47d3-9b10-f9f4d385d579.jpg", caption: "Just us being silly 😜" },
        { src: "assets/images/bd596210-f6e3-4468-bb85-9577bde36052.jpg", caption: "I'll never forget this moment 📸" },
        { src: "assets/images/c9644190-fff8-4d3d-8094-abbd285aea29.jpg", caption: "This moment right here 💖" },
        { src: "assets/images/d2972437-4fbd-4410-a621-9bf4cf51be86.jpg", caption: "You make everything better 🌟" },
        { src: "assets/images/da380ba2-1664-441c-a515-f9672ad98448.jpg", caption: "Forever grateful for you 🌸" },
        { src: "assets/images/dd876360-a79b-4c46-b3c4-e84e9c6033f2.jpg", caption: "My favorite person ✨" },
        { src: "assets/images/e07d757f-dad9-4508-a35e-25fd725d5245.jpg", caption: "Precious us 💝" },
        { src: "assets/images/e755f75b-c340-47cd-88b2-aecd62b90e18.jpg", caption: "Always and forever 💗" }
    ];

    window._galleryImages = allImages;

    container.innerHTML = `
        <style>
            .pg-hero { background:linear-gradient(135deg, #2d1b4e, #1a1028); border-radius:16px; padding:28px; margin-bottom:20px; text-align:center; position:relative; overflow:hidden; }
            .pg-hero::before { content:''; position:absolute; top:0; left:0; right:0; bottom:0; background:radial-gradient(circle at 70% 30%, rgba(251,113,133,0.15), transparent 60%); }
            .pg-stats { display:flex; gap:16px; justify-content:center; margin-top:12px; }
            .pg-stat { background:rgba(255,255,255,0.08); border-radius:10px; padding:8px 18px; font-size:12px; color:rgba(233,213,255,0.7); font-weight:600; }
            .pg-stat span { color:#e9d5ff; font-size:16px; font-weight:700; display:block; }
            .pg-masonry { column-count:3; column-gap:12px; padding:0; }
            .pg-item { break-inside:avoid; margin-bottom:12px; border-radius:14px; overflow:hidden; position:relative; cursor:pointer; transition:all 0.3s ease; }
            .pg-item:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(139,92,246,0.2); }
            .pg-item img { width:100%; display:block; }
            .pg-overlay { position:absolute; bottom:0; left:0; right:0; background:linear-gradient(transparent, rgba(0,0,0,0.75)); padding:14px; opacity:0; transition:opacity 0.3s; }
            .pg-item:hover .pg-overlay { opacity:1; }
            .pg-overlay-text { color:white; font-size:13px; font-weight:600; text-shadow:0 1px 3px rgba(0,0,0,0.5); }
            .pg-overlay-num { color:rgba(255,255,255,0.6); font-size:11px; margin-top:2px; }
            .pg-lightbox { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.92); z-index:10000; display:flex; align-items:center; justify-content:center; animation:pgFade 0.3s ease; }
            .pg-lb-inner { position:relative; max-width:90vw; max-height:85vh; display:flex; flex-direction:column; align-items:center; }
            .pg-lb-img { max-width:90vw; max-height:72vh; object-fit:contain; border-radius:12px; box-shadow:0 8px 40px rgba(0,0,0,0.5); }
            .pg-lb-caption { color:white; text-align:center; margin-top:16px; font-size:16px; font-weight:600; font-family:var(--font-handwritten); }
            .pg-lb-counter { color:rgba(255,255,255,0.5); font-size:13px; margin-top:4px; }
            .pg-lb-close { position:absolute; top:-40px; right:0; background:rgba(255,255,255,0.15); border:none; color:white; width:36px; height:36px; border-radius:50%; font-size:20px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background 0.2s; }
            .pg-lb-close:hover { background:rgba(255,255,255,0.3); }
            .pg-lb-nav { position:absolute; top:50%; transform:translateY(-50%); background:rgba(255,255,255,0.12); border:none; color:white; width:44px; height:44px; border-radius:50%; font-size:20px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background 0.2s; z-index:10; }
            .pg-lb-nav:hover { background:rgba(255,255,255,0.25); }
            .pg-lb-prev { left:-60px; }
            .pg-lb-next { right:-60px; }
            @keyframes pgFade { from { opacity:0; } to { opacity:1; } }
            @media (max-width:768px) {
                .pg-masonry { column-count:2; column-gap:8px; }
                .pg-lb-prev { left:8px; }
                .pg-lb-next { right:8px; }
                .pg-lb-img { max-width:95vw; max-height:65vh; border-radius:8px; }
            }
            @media (max-width:480px) {
                .pg-masonry { column-count:2; column-gap:6px; }
                .pg-stats { flex-wrap:wrap; }
            }
        </style>

        <div class="pg-hero">
            <div style="position:relative; z-index:1;">
                <div style="font-size:36px; margin-bottom:8px;">📸</div>
                <div style="font-size:22px; font-weight:700; color:#e9d5ff; margin-bottom:4px;">Our Photographs</div>
                <div style="font-size:13px; color:rgba(233,213,255,0.6);">Every picture tells our love story</div>
                <div class="pg-stats">
                    <div class="pg-stat"><span>${allImages.length}</span>photos</div>
                    <div class="pg-stat"><span>∞</span>memories</div>
                    <div class="pg-stat"><span>💕</span>us</div>
                </div>
            </div>
        </div>

        <div class="pg-masonry">
            ${allImages.map((photo, i) => `
                <div class="pg-item" onclick="openLightbox(${i})">
                    <img src="${photo.src}" alt="${photo.caption}" loading="lazy" onerror="this.onerror=null; this.src='https://via.placeholder.com/300/ffc0cb/ffffff?text=💕'">
                    <div class="pg-overlay">
                        <div class="pg-overlay-text">${photo.caption}</div>
                        <div class="pg-overlay-num">${i + 1} of ${allImages.length}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function openLightbox(index) {
    const images = window._galleryImages;
    if (!images) return;
    window._lbIndex = index;

    const existing = document.querySelector('.pg-lightbox');
    if (existing) existing.remove();

    const lb = document.createElement('div');
    lb.className = 'pg-lightbox';

    const renderLB = () => {
        const img = images[window._lbIndex];
        lb.innerHTML = `
            <div class="pg-lb-inner">
                <button class="pg-lb-close" onclick="this.closest('.pg-lightbox').remove()">✕</button>
                ${window._lbIndex > 0 ? `<button class="pg-lb-nav pg-lb-prev" onclick="navigateLB(-1)">‹</button>` : ''}
                ${window._lbIndex < images.length - 1 ? `<button class="pg-lb-nav pg-lb-next" onclick="navigateLB(1)">›</button>` : ''}
                <img class="pg-lb-img" src="${img.src}" alt="${img.caption}">
                <div class="pg-lb-caption">${img.caption}</div>
                <div class="pg-lb-counter">${window._lbIndex + 1} / ${images.length}</div>
            </div>
        `;
    };

    renderLB();
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.remove(); });
    document.body.appendChild(lb);

    window.navigateLB = function(dir) {
        window._lbIndex = Math.max(0, Math.min(images.length - 1, window._lbIndex + dir));
        renderLB();
    };

    // Keyboard navigation
    const keyHandler = (e) => {
        if (!document.querySelector('.pg-lightbox')) { document.removeEventListener('keydown', keyHandler); return; }
        if (e.key === 'ArrowLeft') window.navigateLB(-1);
        if (e.key === 'ArrowRight') window.navigateLB(1);
        if (e.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', keyHandler); }
    };
    document.addEventListener('keydown', keyHandler);
}

window.openLightbox = openLightbox;
