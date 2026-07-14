# 🚀 Quick Setup Guide

## Step 1: Add Your Assets (5 minutes)

1. **Add 3 avatar images** to `assets/images/`:
   - `avatar-akirah.jpg`
   - `avatar-jewelle.jpg`
   - `avatar-mybaby.jpg`

2. **Add at least 2 wallpapers** to `assets/images/`:
   - `wallpaper-1.jpg`
   - `wallpaper-2.jpg`

3. **Add at least 3 songs** to `assets/music/`:
   - `song-1.mp3`
   - `song-2.mp3`
   - `song-3.mp3`

4. **Add album covers** to `assets/images/`:
   - `album-1.jpg`
   - `album-2.jpg`
   - `album-3.jpg`

5. **Add your photos** to `assets/images/`:
   - `photo-1.jpg`
   - `photo-2.jpg`
   - `photo-3.jpg`
   - ... (as many as you want!)

## Step 2: Customize Content (10 minutes)

Open `config/data.js` and edit:

1. **Line 10-20**: Change user names
2. **Line 30-45**: Update wallpaper paths
3. **Line 50-70**: Add your music with correct paths
4. **Line 75-95**: Add your photos with captions
5. **Line 100+**: Customize trips, dates, favorites, etc.

## Step 3: Test Locally

1. Open `index.html` in Google Chrome or Firefox
2. You should see the boot sequence
3. Click on a user account
4. Click "Need Help?" to see Valentine verification
5. Click "YES 💕" to unlock
6. Explore your desktop!

## Step 4: Deploy (Optional)

### Using GitHub Pages:
1. Create a new GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select "main" branch
5. Wait 1-2 minutes
6. Visit `https://yourusername.github.io/repository-name`

### Using Netlify:
1. Drag the entire folder to Netlify
2. Done! You get a URL instantly

## 🎯 What Should Work Right Away:

Even with placeholder images:
- ✅ Boot sequence
- ✅ Login screen
- ✅ Valentine verification
- ✅ Desktop environment
- ✅ All apps open
- ✅ Music player (if you added MP3s)
- ✅ Photo gallery (if you added photos)
- ✅ System Update / Proposal

## 🐛 Quick Fixes:

**"Images not showing"**
→ Check file names match exactly in `config/data.js`

**"Music not playing"**
→ Click the play button (browsers block autoplay)

**"App won't open"**
→ Check browser console (F12) for errors

## 💡 Pro Tips:

1. **Use compressed images** - Keep under 1MB each
2. **Name files simply** - No spaces, use hyphens
3. **Test on mobile** - Open on your phone to check
4. **Backup your config** - Copy `data.js` before editing

## 🎨 Customization Ideas:

- Change colors in `styles/main.css` (lines 4-20)
- Add more wallpapers for longer slideshow
- Create custom "NO" responses
- Edit proposal message to be personal
- Add more photos to trips

## ⏱️ Timeline:

- Setup assets: 5-10 minutes
- Customize content: 10-15 minutes
- Test: 5 minutes
- Deploy: 2-5 minutes
- **Total: ~30 minutes**

## 🆘 Need Help?

1. Check the main README.md
2. Look at code comments in each file
3. Browser console (F12) shows errors
4. All apps follow the same pattern

## ✅ Final Checklist:

- [ ] Added avatar images
- [ ] Added wallpapers
- [ ] Added music files
- [ ] Added photos
- [ ] Edited `config/data.js`
- [ ] Tested locally
- [ ] Works on mobile
- [ ] Ready to deploy!

**You're all set! Good luck! 💕**
