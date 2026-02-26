// server.js
require('dotenv').config();        // load .env first — before anything else
const app       = require('./src/app');
const connectDB = require('./src/config/db');
 
const PORT = process.env.PORT || 5000;
 
const start = async () => {
  await connectDB();          // connect to MongoDB first
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};
 
start();