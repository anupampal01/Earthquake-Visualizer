import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

const Legend = () => {
    const map = useMap();

    useEffect(() => {
        const legend = L.control({ position: 'bottomright' });

        legend.onAdd = () => {
            const div = L.DomUtil.create('div', 'info legend');
            const magnitudes = [0, 2, 3, 4, 5];
            const colors = ['#3498db', '#2ecc71', '#f1c40f', '#e67e22', '#e74c3c'];
            const labels = [];
            let from, to;

            div.innerHTML = '<h4>Magnitude</h4>';

            for (let i = 0; i < magnitudes.length; i++) {
                from = magnitudes[i];
                to = magnitudes[i + 1];

                labels.push(
                    '<i style="background:' + colors[i] + '"></i> ' +
                    (from) + (to ? '&ndash;' + (to - 0.1) : '+')
                );
            }

            div.innerHTML += labels.join('<br>');
            return div;
        };

        legend.addTo(map);

        return () => {
            legend.remove();
        };
    }, [map]);

    return null; }

export default Legend;