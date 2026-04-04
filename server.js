const express = require('express');
const path = require('path');
const app = express();

// Serve all static files from current directory
app.use(express.static(path.join(__dirname, '.')));

// Serve memolog-v5.html for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'memolog-v5.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`MemoLog frontend running on port ${PORT}`);
});
