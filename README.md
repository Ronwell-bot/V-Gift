# 💕 Lofi Love OS - Complete Documentation

A fully interactive, romantic operating system simulation built for Valentine's Day 2026.

## 📁 Project Structure

```
lofi-love-os/
├── index.html                 # Main entry point
├── config/
│   └── data.js               # ALL CUSTOMIZATION HERE ⭐
├── styles/
│   ├── main.css              # Core styling
│   ├── desktop.css           # Desktop environment
│   └── apps.css              # Application windows
├── js/
│   ├── boot.js               # Boot sequence
│   ├── login.js              # Login & Valentine verification
│   ├── desktop.js            # Desktop environment
│   ├── windows.js            # Window management
│   └── apps.js               # App launcher
├── apps/
│   ├── photos.js             # Photo gallery (WORKING)
│   ├── music-player.js       # Music player (WORKING)
│   ├── system-update.js      # Hidden proposal (WORKING)
│   ├── trips.js              # Trip gallery
│   ├── dates.js              # Important dates
│   ├── favorites.js          # Favorite things list
│   ├── destinations.js       # Future travel wishlist
│   ├── journal.js            # Private journal
│   ├── financial.js          # Finance tracker
│   └── games.js              # Mini games folder
└── assets/
    ├── images/               # Your photos go here
    ├── videos/               # Background videos
    └── music/                # Your songs go here
```

## 🚀 Quick Start

### Step 1: Set Up Your Assets

Create these folders and add your files:

```
assets/
├── images/
│   ├── avatar-akirah.jpg
│   ├── avatar-jewelle.jpg
│   ├── avatar-mybaby.jpg
│   ├── wallpaper-1.jpg
│   ├── wallpaper-2.jpg
│   ├── photo-1.jpg
│   ├── photo-2.jpg
│   ├── album-1.jpg
│   └── ... (more photos)
├── videos/
│   └── lofi-background.mp4
└── music/
    ├── song-1.mp3
    ├── song-2.mp3
    └── special-song.mp3
```

### Step 2: Customize Your Content

**Open `config/data.js` and edit:**

1. **User Names & Avatars**
```javascript
users: {
    akirah: {
        name: "Your Name",
        avatar: "assets/images/your-avatar.jpg"
    },
    // ... edit all three users
}
```

2. **Wallpapers**
```javascript
wallpapers: [
    {
        type: "image",
        src: "assets/images/your-wallpaper.jpg",
        duration: 10000
    }
]
```

3. **Music Playlist**
```javascript
musicPlaylist: [
    {
        title: "Your Song",
        artist: "Artist Name",
        album: "Album",
        cover: "assets/images/album-cover.jpg",
        src: "assets/music/your-song.mp3"
    }
]
```

4. **Photos**
```javascript
photos: [
    {
        src: "assets/images/photo-1.jpg",
        caption: "Caption here",
        date: "2024-01-15"
    }
]
```

5. **All Other Content** - Follow the same pattern for:
   - `trips`
   - `importantDates`
   - `favorites`
   - `destinations`
   - `journalEntries`
   - `financialData`

### Step 3: Deploy

#### Option A: Local Testing
1. Open `index.html` in a web browser
2. That's it!

#### Option B: GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch
5. Your site will be at `https://yourusername.github.io/repo-name`

## 🎭 How It Works

### Boot Sequence
1. Shows fake BIOS/terminal boot screen
2. Types out system messages
3. Transitions to login screen

### Login Screen
1. Three user accounts to choose from
2. Password required
3. **Secret**: Password is unlocked via Valentine verification!

### Valentine Verification 💕
- If she clicks "Need Help?"
- Shows question: "Will you be my Valentine?"
- **YES button**: Large, glowing, easy to tap
- **NO button**: Smaller, playfully dodges, shows cute responses
- Accepting grants access with password: `valentineAccepted2026`

### Desktop Environment
- Slideshow wallpaper (images + videos)
- Desktop icons for all apps
- Draggable windows (desktop only, fullscreen on mobile)
- Taskbar with time and active apps
- Start menu

### Apps

**Working Apps:**
1. **📸 Photographs** - Photo gallery with modal viewer
2. **🎵 Music Player** - Full playback controls, playlist
3. **💝 System Update** - Hidden Valentine proposal

**Placeholder Apps** (you can expand):
4. **📁 Our Trips** - Trip photo albums
5. **📅 Dates to Remember** - Important dates timeline
6. **💖 Our Favorite Things** - Categorized favorites
7. **🗺️ Future Destinations** - Travel wishlist
8. **📝 Things I Can't Say** - Private journal
9. **📊 Financial Tracker** - Expense tracking
10. **🎮 Games** - Mini games (puzzle, Tetris)

## 💡 Customization Tips

### Adding More Wallpapers
```javascript
wallpapers: [
    // Images
    { type: "image", src: "path/to/image.jpg", duration: 10000 },
    
    // Videos (muted, looping)
    { type: "video", src: "path/to/video.mp4", muted: true, loop: true }
]
```

### Adding More Songs
```javascript
musicPlaylist: [
    {
        title: "Song Title",
        artist: "Artist",
        album: "Album Name",
        cover: "assets/images/cover.jpg",
        src: "assets/music/song.mp3"
    }
]
```

### Changing "NO" Responses
Edit the `noResponses` array:
```javascript
noResponses: [
    "Your custom response here 🥺",
    "Another playful message!",
    // Add as many as you want
]
```

### Changing Proposal Messages
Edit `systemUpdate` object:
```javascript
systemUpdate: {
    title: "Your Update Title",
    message: "Your message...",
    song: "assets/music/special-song.mp3",
    proposalMessage: "Your proposal text..."
}
```

## 🎨 Styling

All colors are in CSS variables in `styles/main.css`:
```css
:root {
    --pastel-pink: #ffc0cb;
    --lavender: #e9d5ff;
    --cream: #fef3c7;
    /* Edit these to change the color scheme */
}
```

## 📱 Mobile Support

- Fully responsive
- Touch-optimized
- Windows auto-fullscreen on mobile
- Taskbar adapts to mobile screens

## 🐛 Troubleshooting

**Images not loading?**
- Check file paths in `config/data.js`
- Make sure images are in `assets/images/`
- Check browser console for errors

**Music not playing?**
- Browsers require user interaction before playing audio
- Click the play button
- Check that MP3 files are properly formatted

**Wallpaper video not showing?**
- Use MP4 format
- Keep file size reasonable (<50MB)
- Make sure video path is correct

## 🎁 Special Features

### Hidden Easter Eggs
1. The password system is the first puzzle
2. System Update contains the main proposal
3. Playful "NO" button interactions

### Animations
- Confetti on special moments
- Pulse effects on important buttons
- Smooth transitions throughout

### Sound
- Music player with full controls
- Optional proposal song on acceptance
- Volume controls

## 🔒 Privacy

All data is stored locally:
- No backend required
- No data sent anywhere
- Works completely offline once loaded
- LocalStorage for user preferences

## 💝 Credits

Created with love for Valentine's Day 2026
Built with: HTML, CSS, JavaScript
No frameworks required!

## 📝 License

Personal use only. Made with 💕

---

## 🎯 Next Steps

1. ✅ Add all your photos to `assets/images/`
2. ✅ Add your music to `assets/music/`
3. ✅ Edit `config/data.js` with your content
4. ✅ Test locally
5. ✅ Deploy to GitHub Pages
6. ✅ Send to your Valentine!

**Need help?** Check the code comments in each file for detailed explanations.

**Want to extend?** Each app in `apps/` folder follows the same pattern:
```javascript
function loadYourAppApp(container) {
    container.innerHTML = `
        <div class="app-header">
            <div class="app-title">Your App Title</div>
        </div>
        <!-- Your content -->
    `;
}
```

Enjoy building your Lofi Love OS! 💕✨
