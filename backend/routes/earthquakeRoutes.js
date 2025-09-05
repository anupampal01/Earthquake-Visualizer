const express = require('express');
const router = express.Router();
const earthquakeController = require('../controllers/earthquakeController');

// Route to fetch earthquake data from the USGS API
router.get('/earthquakes', earthquakeController.getEarthquakes);

module.exports = router;