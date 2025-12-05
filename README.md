# 📋 Lead Tracker Chrome Extension

## 📖 Overview

Lead Tracker is a professional Chrome extension for managing and organizing web links, bookmarks, and leads. Save URLs with custom names, export them as CSV, and keep everything locally on your device—no accounts, no tracking, just utility.

## 📸 Preview
<div style="display: flex; overflow-x: auto; gap: 12px; padding: 10px 0;">
  <img src="assets/screenshots/extension.png" width="300px"/>
  <img src="assets/screenshots/zoom-in-lead-tracker.png" width="300px"/>
  <img src="assets/screenshots/lead-tracker-working.png" width="300px"/>
  <img src="assets/screenshots/export-feature.png" width="300px"/>
  <img src="assets/screenshots/clear.png" width="280px"/>
</div>


## ✨ Features
- **One-Click Save** – Capture current tab with its title
- **Custom Names** – Add descriptive names to any URL
- **CSV Export** – Download all links for backup or sharing
- **Local Storage** – Data stays in your browser, private and secure
- **Clean Interface** – Simple, professional design
- **No Dependencies** – Built with vanilla JavaScript

## 🛠️ Tech Stack
- HTML5, CSS3, JavaScript (ES6+)
- Chrome Extension Manifest V3
- Chrome Storage API
- Chrome Tabs API
- No frameworks, no external libraries

## 🚀 Installation

### For Regular Users (Easy Setup)
1. **Download the extension files** from GitHub
2. **Open Chrome** and type `chrome://extensions/` in the address bar
3. **Turn on "Developer mode"** (toggle in top-right corner)
4. **Click "Load unpacked"** button
5. **Select the folder** containing all the extension files
6. **Done!** The extension icon will appear in your toolbar

*Tip: Click the puzzle piece icon in Chrome's toolbar, then pin the Lead Tracker icon for quick access.*

### For Developers
```bash
git clone https://github.com/yourusername/lead-tracker.git
cd lead-tracker
# Follow the regular user steps above
```

## 📦 How to Use

### Saving Links
1. **Click the extension icon** in your Chrome toolbar
2. **Save current tab** → Click "SAVE TAB" (uses page title as name)
3. **Save custom link** → 
   - Enter URL in first box
   - Enter name/description in second box
   - Click "SAVE INPUT" or press Enter

### Managing Your Links
- **Open any link** → Click on the link name (opens in new tab)
- **Remove single link** → Click "Remove" button next to it
- **Clear everything** → Click "CLEAR ALL" (asks for confirmation)
- **Export to CSV** → Click "EXPORT TO CSV" (downloads file)

### Export Format
Your exported CSV file contains three columns:
- **Name** – Your custom description
- **URL** – The full web address
- **CreatedAt** – Date and time saved

## 🤝 Support & Feedback

Found a bug or have a feature request?  
Please open an issue on GitHub or contact me directly.

**Tips:**
- Keep your Chrome updated for best performance
- Export your links regularly for backup
- The extension works completely offline after installation

---

**Version:** 2.0  
**Compatible:** Chrome 88+  
**License:** MIT  
**Privacy:** 100% local, no data collection

---

⭐ *If you find this useful, consider starring the repository on GitHub!*