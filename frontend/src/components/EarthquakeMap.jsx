import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Legend from './Legend';

// Function to determine marker color based on magnitude
const getMarkerColor = (magnitude) => {
    if (magnitude >= 5.0) return '#e74c3c'; // Red
    if (magnitude >= 4.0) return '#e67e22'; // Orange
    if (magnitude >= 3.0) return '#f1c40f'; // Yellow
    if (magnitude >= 2.0) return '#2ecc71'; // Green
    return '#3498db'; // Blue
};

// Function to create a custom marker icon
const createIcon = (magnitude) => {
    const color = getMarkerColor(magnitude);
    const size = 8 + magnitude * 2; // Size increases with magnitude
    return L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: ${size}px; height: ${size}px; border-radius: 50%; border: 1px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
    });
};

const EarthquakeMap = ({ earthquakes }) => {
    const position = [0, 0]; // Center of the world map

    return (
        <MapContainer center={position} zoom={2} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {earthquakes.map((earthquake) => {
                const { mag, place, time } = earthquake.properties;
                const coordinates = earthquake.geometry.coordinates;
                const longitude = coordinates[0];
                const latitude = coordinates[1];

                return (
                    <Marker
                        key={earthquake.id}
                        position={[latitude, longitude]}
                        icon={createIcon(mag)}
                    >
                        <Popup>
                            <h3>Magnitude: {mag}</h3>
                            <p><strong>Location:</strong> {place}</p>
                            <p><strong>Time:</strong> {new Date(time).toLocaleString()}</p>
                        </Popup>
                    </Marker>
                );
            })}
            <Legend />
        </MapContainer>
    );
};

export default EarthquakeMap;