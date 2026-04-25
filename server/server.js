// server.js - main entry point for FreelanceHub backend
// using Express.js with cors support

const express = require('express');
const cors = require('cors');
const path = require('path');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve the frontend files from client folder
app.use(express.static(path.join(__dirname, '../client')));

// all api routes go through /api
app.use('/api', serviceRoutes);

// error handling middleware - catches anything we miss above
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong on the server' });
});

// 404 handler for unknown api routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// serve index.html for any other route (SPA behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`FreelanceHub server running at http://localhost:${PORT}`);
});
