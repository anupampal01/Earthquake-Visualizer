import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EarthquakeMap from './components/EarthquakeMap';
import './App.css';

const App = () => {
    const [earthquakeData, setEarthquakeData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch earthquake data from the USGS API
    useEffect(() => {
        const fetchEarthquakes = async () => {
            try {
                const response = await axios.get('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson');
                setEarthquakeData(response.data.features);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch earthquake data. Please check your network connection.');
                setLoading(false);
            }
        };

        fetchEarthquakes();
    }, []);

    if (loading) {
        return <div className="loading-message">Loading earthquake data...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    if (!earthquakeData || earthquakeData.length === 0) {
        return <div className="no-data-message">No earthquake data available for the last 24 hours.</div>;
    }

    return (
        <div className="App">
            <header className="App-header">
                <h1>Global Earthquake Visualizer</h1>
            </header>
            <EarthquakeMap earthquakes={earthquakeData} />
        </div>
    );
};

export default App;