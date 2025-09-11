// Vercel API Function entry point
// This file serves as the main entry point for Vercel Functions

const express = require('express');

// Create Express app
const app = express();

// Add basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Add explicit routes for Vercel to detect
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Test route working' });
});

// Import the built Express app from the dist folder
const expressApp = require('../dist/ngxpress/server/server.mjs');
const mainApp = expressApp.default;

// Use the main app as middleware
app.use(mainApp);

// Export the Express app for Vercel Functions
module.exports = app;