// Vercel zero-config Express entry point
// This file serves as the main entry point for Vercel's zero-config Express deployment

// Import the built Express app from the dist folder
const expressApp = require('./dist/ngxpress/server/server.mjs');

// Export the Express app as default for Vercel zero-config
module.exports = expressApp.default;
