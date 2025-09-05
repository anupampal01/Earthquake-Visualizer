const express = require('express');
const cors = require('cors');
const earthquakeRoutes = require('./routes/earthquakeRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', earthquakeRoutes);

// Simple root route for testing
app.get('/', (req, res) => {
    res.send('Earthquake Visualizer Backend is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});