const axios = require('axios');

const USGS_API_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';

// Controller function to fetch earthquake data
const getEarthquakes = async (req, res) => {
    try {
        const response = await axios.get(USGS_API_URL);
        const earthquakeData = response.data;
        res.status(200).json(earthquakeData);
    } catch (error) {
        console.error('Error fetching data from USGS API:', error.message);
        res.status(500).json({ message: 'Failed to retrieve earthquake data' });
    }
};

module.exports = {
    getEarthquakes,
};