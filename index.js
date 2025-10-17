// Import modul bawaan Node.js
const http = require('http');
const fs = require('fs');
const path = require('path');

// Kustomisasi port (boleh diganti 1234 / 8081 / 3000)
const PORT = 1234;

// Buat server
const server = http.createServer((req, res) => {
  // Jika tidak ada path, tampilkan index.html
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  // Tentukan jenis file (MIME)
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.css': 'text/css'
  };

  const contentType = mimeTypes[extname] || 'text/html';

  // Baca file yang diminta
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Halaman Tidak Ditemukan</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end('Error: ' + error.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// Jalankan server
server.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://127.0.0.1:${PORT}/`);
});
