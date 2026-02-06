# Document Manager

A minimal yet feature-rich document management system that allows users to upload, list, search, and download documents with an intuitive web-based interface.

## Features

✨ **Core Functionality:**
- **Upload Documents**: Drag-and-drop or click-to-browse interface for easy file uploads
- **List Documents**: View all uploaded documents with metadata (name, size, upload date)
- **Search Documents**: Real-time search by document name
- **Download Documents**: Download any document with a single click
- **Delete Documents**: Remove unwanted documents with confirmation
- **Statistics**: View total document count and storage usage

## Project Structure

```
document-manager/
├── server/
│   └── app.js                 # Express.js backend server
├── public/
│   └── index.html            # Web UI (HTML, CSS, JavaScript)
├── uploads/                  # Document storage directory
├── package.json              # Node.js dependencies
└── README.md                 # This file
```

## Tech Stack

- **Backend**: Node.js with Express.js
- **File Upload**: Multer middleware
- **Frontend**: Vanilla HTML, CSS, JavaScript (no frameworks)
- **Storage**: Local filesystem

## Installation & Setup

### Prerequisites
- Node.js (v12 or higher)
- npm (comes with Node.js)

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd "document manager"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Open your browser and navigate to: `http://localhost:3000`
   - The application will be ready to use immediately

## API Endpoints

### Upload Document
- **POST** `/api/upload`
- **Body**: FormData with `file` field
- **Response**: Document metadata with ID and upload info

### List All Documents
- **GET** `/api/documents`
- **Response**: Array of all documents with metadata

### Search Documents
- **GET** `/api/search?q=<query>`
- **Query Parameters**: `q` - search query (optional)
- **Response**: Filtered documents matching the query

### Download Document
- **GET** `/api/download/<filename>`
- **Parameters**: `filename` - the document's storage filename
- **Response**: File binary stream

### Delete Document
- **DELETE** `/api/documents/<filename>`
- **Parameters**: `filename` - the document's storage filename
- **Response**: Success/error message

### Health Check
- **GET** `/api/health`
- **Response**: Server status

## File Storage

Documents are stored in the `uploads/` directory with a naming scheme that prevents filename collisions:
- **Format**: `{originalname}_{timestamp}_{randomstring}{extension}`
- **Example**: `report_1644162534123_a7b9c.pdf`

This ensures:
- No filename conflicts even with duplicate uploads
- Unique identification of each file
- Original filenames are preserved in metadata

## Security Features

- **Directory Traversal Protection**: Path validation prevents accessing files outside the uploads directory
- **CORS Enabled**: Configured for safe cross-origin requests
- **File Size Handling**: Multer handles large files efficiently
- **Input Sanitization**: HTML escaping prevents XSS attacks in the frontend

## Usage Guide

### Uploading Documents

1. **Drag & Drop**:
   - Simply drag files from your computer and drop them in the upload area

2. **Click to Browse**:
   - Click the upload area to open a file dialog
   - Select one or multiple files at once
   - Files are uploaded immediately

### Searching Documents

1. Type the document name (or part of it) in the search box
2. Press Enter or click the "Search" button
3. Results update to show matching documents
4. Click "Clear" to show all documents again

### Managing Documents

1. **Download**: Click the "⬇️ Download" button next to any document
2. **Delete**: Click the "🗑️ Delete" button and confirm the action
3. **View Info**: Each document displays its name, size, and upload date

## Customization

### Change Server Port
Edit `server/app.js`:
```javascript
const PORT = 3000; // Change to your desired port
```

### Disable CORS (if running locally only)
In `server/app.js`, comment out:
```javascript
// app.use(cors());
```

### Increase Upload File Size Limit
In `server/app.js`, add limits to multer:
```javascript
const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});
```

## Performance Notes

- **In-Memory Metadata**: Document metadata is stored in memory. For production use, consider using a database
- **Single-Thread**: Express runs on a single thread. For heavy use, consider using clustering or a load balancer
- **Disk Space**: Monitor the `uploads/` directory size to ensure sufficient disk space

## Future Enhancements

Potential features for future versions:
- User authentication and authorization
- Database integration for persistent metadata
- File preview functionality
- Document versioning
- Advanced search (by file type, date range, size)
- Document sharing with permissions
- Activity logging and audit trails
- API rate limiting

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# Change PORT in server/app.js or kill the process using the port
```

### File Upload Fails
- Check that the `uploads/` directory is writable
- Verify sufficient disk space
- Check browser console for error messages

### Slow Downloads
- Large files may take time to transfer
- Check your network connection
- Ensure the server isn't overloaded

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, check:
1. Browser console (F12) for client-side errors
2. Server terminal for backend errors
3. Ensure Node.js and npm are properly installed

---

**Enjoy managing your documents!** 📄
