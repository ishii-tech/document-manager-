# Document Manager - Quick Start Guide

## ⚡ Fastest Way to Start

### Option 1: Double-Click (Windows - Easiest!)
1. Find **START.bat** in the document manager folder
2. **Double-click it**
3. Wait for the green success message
4. Open browser to: **http://localhost:3000**

### Option 2: Manual Terminal Start
1. Open terminal/command prompt
2. Navigate to the folder:
   ```bash
   cd "C:\Users\ishaa\OneDrive\Desktop\document manager"
   ```
3. Run:
   ```bash
   npm install
   npm start
   ```
4. Open browser to: **http://localhost:3000**

---

## ✅ Verify Server is Running

The server terminal should show something like:
```
========================================
✓ Server Started Successfully!
========================================

📍 Open in browser: http://localhost:3000
📁 Uploads saved to: C:\...\document manager\uploads

Ready to accept uploads...
```

The browser should show:
- Server Status: **✓ Online** (in green at the bottom)

---

## 🐛 If Upload Still Fails

### Step 1: Check Server Status in Browser
1. Go to **http://localhost:3000**
2. Look at bottom of page: **Server Status**
3. If it says **✗ Offline** → Server is not running

### Step 2: Check Browser Console
1. Press **F12** (opens Developer Tools)
2. Go to **Console** tab
3. Try uploading a small file
4. Look for error messages
5. **Copy the error message and share it**

### Step 3: Check Server Terminal
1. Look at the terminal where you started the server
2. You should see:
   ```
   📤 Upload request received
     File name: yourfile.pdf
     File size: 12345 bytes
     → Saving as: yourfile_1234567890_abc123.pdf
     ✓ File saved successfully
   ```
3. If you see **✗** errors, share those messages

### Step 4: Basic Diagnostic
Run this in browser console (F12):
```javascript
fetch('/api/diagnostics').then(r => r.json()).then(console.log)
```

Should output:
```
{
  status: "Server running",
  port: 3000,
  uploadDir: "...",
  documentsCount: 0,
  ...
}
```

---

## 🔧 Common Solutions

| Problem | Solution |
|---------|----------|
| Port 3000 already in use | Change `PORT = 3000` in server/app.js to 3001, 3002, etc. |
| Uploads folder missing | Run `mkdir uploads` in the terminal |
| No write permissions | Run terminal as Administrator |
| Browser shows old version | Press Ctrl+Shift+Delete, clear cache, refresh |
| Large files fail to upload | Edit server/app.js, increase `fileSize` limit |

---

## 📋 File Structure

```
document manager/
├── START.bat                 👈 Double-click to start
├── server/
│   └── app.js               👈 The backend server
├── public/
│   └── index.html           👈 The web interface
├── uploads/                 👈 Your uploaded files go here
├── package.json
├── README.md
├── TROUBLESHOOTING.md
└── TROUBLESHOOTING.md
```

---

## 🆘 Still Not Working?

If upload still fails, please share:

1. **Error message from browser** (F12 → Console)
2. **Error message from server terminal**
3. **Your file name and size**
4. **Screenshot of the error**

Then I can fix it!

---

## ✨ Features That Should Work Now

- ✅ Upload files (drag & drop or click)
- ✅ List all files
- ✅ Search by file name
- ✅ Download files
- ✅ Delete files
- ✅ See storage usage

**Enjoy!** 📄
