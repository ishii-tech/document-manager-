# Document Manager - Troubleshooting Guide

## Upload Failed Error

If you see "Failed to upload" error, follow these steps:

### Step 1: Check Server Status
1. Open browser console: **F12**
2. Look for detailed error message in the Console tab
3. Check server terminal for error logs

### Step 2: Verify Server is Running
- Terminal should show: `Document Manager Server running at http://localhost:3000`
- If not running, restart with: `npm start`

### Step 3: Check Uploads Directory Permissions
Windows:
```bash
# Make sure uploads folder exists and is writable
dir "uploads"
```

If uploads folder doesn't exist:
```bash
mkdir uploads
```

### Step 4: Check File Size
- Default limit: **500MB**
- If file is larger, edit `server/app.js`:
```javascript
const upload = multer({ 
  storage,
  limits: { fileSize: 1000 * 1024 * 1024 } // 1GB
});
```

### Step 5: Clear Browser Cache
1. Press **Ctrl+Shift+Delete**
2. Clear cache for the last hour
3. Refresh page: **Ctrl+R**

### Step 6: Check Network
1. Open **Network** tab in DevTools (F12)
2. Try uploading a file
3. Look for the `/api/upload` request
4. Check the response status:
   - **200** = Success
   - **400** = Bad request (no file)
   - **405** = Method not allowed (server issue)
   - **500** = Server error

### Step 7: Restart Everything
1. **Stop server**: Ctrl+C in terminal
2. **Clear npm cache**: `npm cache clean --force`
3. **Reinstall dependencies**: `npm install`
4. **Start server**: `npm start`
5. **Refresh browser**: Ctrl+R

## Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| HTTP 405 | Static middleware blocking API | Restart server |
| HTTP 500 | Server error | Check server logs |
| File too large | Exceeds 500MB | Upload smaller file or increase limit |
| No file provided | File not selected | Select a file and try again |
| Network error | Server not running | Start server with `npm start` |

## Browser Console Debug Info

Upload console should show:
```
Starting upload for: filename.pdf (12345 bytes)
Response status: 200
Upload response: {success: true, ...}
Successfully uploaded: filename.pdf
```

If you see different messages, note them for debugging.

## Server Terminal Debug Info

Should show:
```
Upload request received
File: {fieldname: 'file', originalname: 'filename.pdf', ...}
File saved successfully: filename_1707216000000_abc123.pdf
```

## Still Having Issues?

1. Check that `Node.js` is installed: `node --version`
2. Check that `npm` is installed: `npm --version`
3. Make sure `package.json` has all dependencies installed
4. Try uploading a small text file first (< 1MB)
5. Check Windows Firewall isn't blocking port 3000

## Getting Help

When reporting issues, include:
- Browser console errors (F12 → Console)
- Server terminal output
- File name and size you're trying to upload
- Error message shown in browser
