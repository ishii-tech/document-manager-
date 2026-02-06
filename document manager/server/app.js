const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

console.log('\n========================================');
console.log('Starting Document Manager Server...');
console.log('========================================\n');

// Middleware - IMPORTANT ORDER
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configure file uploads directory
const uploadDir = path.join(__dirname, '../uploads');
console.log('Upload directory:', uploadDir);

// Create uploads directory if it doesn't exist
try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log('✓ Created uploads directory');
  } else {
    console.log('✓ Uploads directory exists');
  }
} catch (error) {
  console.error('✗ Failed to create uploads directory:', error.message);
  process.exit(1);
}

// Test write permissions
try {
  const testFile = path.join(uploadDir, '.writetest');
  fs.writeFileSync(testFile, 'test');
  fs.unlinkSync(testFile);
  console.log('✓ Write permissions OK');
} catch (error) {
  console.error('✗ No write permissions in uploads directory:', error.message);
  process.exit(1);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(7);
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    const newFilename = `${name}_${timestamp}_${randomStr}${ext}`;
    console.log(`  → Saving as: ${newFilename}`);
    cb(null, newFilename);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 500 * 1024 * 1024 } // 500MB limit
});

// In-memory document metadata store
const documents = [];

// Helper function to get document metadata
function getDocumentMetadata(filename) {
  const filepath = path.join(uploadDir, filename);
  const stats = fs.statSync(filepath);
  return {
    filename: filename,
    originalname: filename.split('_').slice(0, -2).join('_'),
    size: stats.size,
    uploadedAt: stats.birthtime,
    uploadedAtFormatted: stats.birthtime.toISOString()
  };
}

// API Routes

// Diagnostic endpoint
app.get('/api/diagnostics', (req, res) => {
  res.json({
    status: 'Server running',
    port: PORT,
    uploadDir: uploadDir,
    uploadDirExists: fs.existsSync(uploadDir),
    documentsCount: documents.length,
    nodeVersion: process.version,
    timestamp: new Date().toISOString()
  });
});

// Upload document
app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    console.log('\n📤 Upload request received');
    console.log('  File field name:', req.file?.fieldname);
    console.log('  File name:', req.file?.originalname);
    console.log('  File size:', req.file?.size, 'bytes');
    
    if (!req.file) {
      console.error('  ✗ No file in request');
      return res.status(400).json({ success: false, error: 'No file provided' });
    }

    const fileMetadata = {
      id: Date.now().toString(),
      filename: req.file.filename,
      originalname: req.file.originalname,
      size: req.file.size,
      uploadedAt: new Date().toISOString()
    };

    documents.push(fileMetadata);
    console.log('  ✓ File saved successfully');
    console.log('  ✓ Metadata stored');

    res.json({
      success: true,
      message: 'File uploaded successfully',
      document: fileMetadata
    });
  } catch (error) {
    console.error('  ✗ Upload handler error:', error);
    res.status(500).json({ success: false, error: 'Failed to upload file: ' + error.message });
  }
});

// Error handler for multer
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.error('Multer error:', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, error: 'File too large' });
    }
    return res.status(400).json({ success: false, error: 'File upload error: ' + err.message });
  } else if (err) {
    console.error('Server error:', err);
    return res.status(500).json({ success: false, error: 'Server error: ' + err.message });
  }
  next();
});

// List all documents
app.get('/api/documents', (req, res) => {
  res.json({
    success: true,
    documents: documents
  });
});

// Search documents
app.get('/api/search', (req, res) => {
  const query = req.query.q || '';
  
  if (!query.trim()) {
    return res.json({
      success: true,
      documents: documents
    });
  }

  const lowerQuery = query.toLowerCase();
  const results = documents.filter(doc => 
    doc.originalname.toLowerCase().includes(lowerQuery) ||
    doc.filename.toLowerCase().includes(lowerQuery)
  );

  res.json({
    success: true,
    query: query,
    count: results.length,
    documents: results
  });
});

// Download document
app.get('/api/download/:filename', (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join(uploadDir, filename);

  // Security check - prevent directory traversal
  if (!path.resolve(filepath).startsWith(path.resolve(uploadDir))) {
    return res.status(403).json({ error: 'Access denied' });
  }

  if (!fs.existsSync(filepath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  const doc = documents.find(d => d.filename === filename);
  const originalname = doc ? doc.originalname : filename;

  res.download(filepath, originalname, (err) => {
    if (err) {
      console.error('Download error:', err);
    }
  });
});

// Delete document
app.delete('/api/documents/:filename', (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join(uploadDir, filename);

  // Security check
  if (!path.resolve(filepath).startsWith(path.resolve(uploadDir))) {
    return res.status(403).json({ error: 'Access denied' });
  }

  if (!fs.existsSync(filepath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  try {
    fs.unlinkSync(filepath);
    const index = documents.findIndex(d => d.filename === filename);
    if (index > -1) {
      documents.splice(index, 1);
    }

    res.json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete document' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Serve static files (must be after API routes)
app.use(express.static(path.join(__dirname, '../public')));

// Error handler for multer and general errors (must be last)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.error('  ✗ Multer error:', err.message);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, error: 'File too large (max 500MB)' });
    }
    return res.status(400).json({ success: false, error: 'File upload error: ' + err.message });
  } else if (err) {
    console.error('  ✗ Server error:', err.message);
    return res.status(500).json({ success: false, error: 'Server error: ' + err.message });
  }
  next();
});

// Start server
app.listen(PORT, () => {
  console.log('\n========================================');
  console.log('✓ Server Started Successfully!');
  console.log('========================================');
  console.log(`\n📍 Open in browser: http://localhost:${PORT}`);
  console.log(`📁 Uploads saved to: ${uploadDir}`);
  console.log('\nReady to accept uploads...\n');
});
