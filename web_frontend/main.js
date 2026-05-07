document.addEventListener('DOMContentLoaded', () => {
    // Initialize Map
    const map = L.map('map').setView([40.7128, -74.0060], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Backend API URL
    const API_BASE_URL = 'http://127.0.0.1:8000/api';

    // UI Elements
    const congestionLevelEl = document.getElementById('congestion-level');
    const confidenceValueEl = document.getElementById('confidence-value');
    const trend30El = document.getElementById('trend-30');
    const trend60El = document.getElementById('trend-60');
    const routeDistanceEl = document.getElementById('route-distance');
    const routeEtaEl = document.getElementById('route-eta');
    const searchInput = document.getElementById('search-input');

    let currentRouteLayer = null;

    // --- Navigation ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const targetId = item.id;
            if (targetId === 'nav-emergency') {
                document.querySelector('.routing-card h3').innerText = 'Emergency Dispatch';
                document.getElementById('btn-emergency-trigger').classList.add('emergency-pulse');
            } else {
                document.querySelector('.routing-card h3').innerText = 'Active Route';
                document.getElementById('btn-emergency-trigger').classList.remove('emergency-pulse');
            }
        });
    });

    // --- API Functions ---

    // 1. Update Heatmap
    async function updateHeatmap() {
        try {
            const response = await fetch(`${API_BASE_URL}/traffic/traffic-heatmap`);
            if (!response.ok) throw new Error('Heatmap fetch failed');
            const data = await response.json();
            
            data.forEach(point => {
                const color = point.intensity > 0.8 ? '#FF5252' : point.intensity > 0.5 ? '#FFC400' : '#00E676';
                L.circle([point.lat, point.lng], {
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.5,
                    radius: 500
                }).addTo(map).bindPopup(`Traffic Intensity: ${Math.round(point.intensity * 100)}%`);
            });
        } catch (error) {
            console.error('Heatmap Error:', error);
        }
    }

    // 2. Predict Traffic
    async function predictTraffic(lat, lon) {
        congestionLevelEl.innerText = 'Calculating...';
        try {
            const response = await fetch(`${API_BASE_URL}/traffic/predict-traffic`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ latitude: lat, longitude: lon })
            });
            if (!response.ok) throw new Error('Prediction fetch failed');
            const data = await response.json();
            
            congestionLevelEl.innerText = data.congestion_level;
            confidenceValueEl.innerText = `${Math.round(data.confidence * 100)}%`;
            trend30El.innerText = data.trends.next_30_mins;
            trend60El.innerText = data.trends.next_60_mins;

            // Update UI Colors
            if (data.congestion_level === 'High') {
                congestionLevelEl.style.background = 'rgba(255, 82, 82, 0.2)';
                congestionLevelEl.style.color = '#FF5252';
            } else if (data.congestion_level === 'Medium') {
                congestionLevelEl.style.background = 'rgba(255, 196, 0, 0.2)';
                congestionLevelEl.style.color = '#FFC400';
            } else {
                congestionLevelEl.style.background = 'rgba(0, 230, 118, 0.2)';
                congestionLevelEl.style.color = '#00E676';
            }
        } catch (error) {
            console.error('Prediction Error:', error);
            congestionLevelEl.innerText = 'Error';
        }
    }

    // 3. Calculate Route
    async function calculateRoute(destLat, destLon) {
        const origin = { lat: 40.7128, lng: -74.0060 };
        try {
            const response = await fetch(`${API_BASE_URL}/routes/best-route`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    origin: origin,
                    destination: { lat: destLat, lng: destLon }
                })
            });
            if (!response.ok) throw new Error('Routing fetch failed');
            const data = await response.json();
            
            routeDistanceEl.innerText = data.distance;
            routeEtaEl.innerText = data.duration;

            if (currentRouteLayer) map.removeLayer(currentRouteLayer);
            
            const latlngs = data.points.map(p => [p.lat, p.lng]);
            currentRouteLayer = L.polyline(latlngs, { 
                color: '#00E5FF', 
                weight: 6, 
                opacity: 0.9,
                dashArray: '10, 10',
                lineJoin: 'round'
            }).addTo(map);
            
            map.fitBounds(L.latLngBounds(latlngs), { padding: [50, 50] });
        } catch (error) {
            console.error('Routing Error:', error);
        }
    }

    // --- AI Status Dynamics ---
    const engineStatusEl = document.getElementById('engine-status');
    const engineIndicator = document.getElementById('engine-indicator');
    const engineProgress = document.getElementById('engine-progress');
    const warningBadge = document.getElementById('warning-badge');

    function setEngineStatus(status, type = 'online') {
        engineStatusEl.innerText = status;
        engineIndicator.className = `status-indicator ${type}`;
        
        if (type === 'emergency') {
            engineProgress.classList.add('emergency');
            warningBadge.style.display = 'inline-block';
            engineProgress.style.width = '100%';
        } else {
            engineProgress.classList.remove('emergency');
            warningBadge.style.display = 'none';
            engineProgress.style.width = '85%';
        }
    }

    // 4. Emergency Mode
    async function activateEmergencyMode() {
        const btn = document.getElementById('btn-emergency-trigger');
        btn.innerText = 'Activating...';
        btn.disabled = true;

        setEngineStatus('EMERGENCY PRIORITY OVERRIDE ACTIVE', 'emergency');

        try {
            const response = await fetch(`${API_BASE_URL}/emergency/simulate-emergency-route`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    vehicle_id: "AMBULANCE-NY-7",
                    current_lat: 40.7128,
                    current_lng: -74.0060,
                    destination_lat: 40.7589,
                    destination_lng: -73.9851
                })
            });
            if (!response.ok) throw new Error('Emergency request failed');
            const data = await response.json();
            
            // Visual feedback
            map.eachLayer((layer) => {
                if (layer instanceof L.Polyline) layer.setStyle({ color: '#FF5252', weight: 8 });
            });

            routeEtaEl.innerText = data.estimated_arrival;
            routeDistanceEl.innerText = 'PRIORITY';
            
            showToast(`EMERGENCY: ${data.status}. Signals cleared: ${data.signal_overrides.join(', ')}`);
            
            // Auto-reset after 10 seconds for demo
            setTimeout(() => {
                setEngineStatus('Neural engine is analyzing traffic nodes.', 'online');
                btn.innerText = 'Enable Emergency Priority';
                btn.disabled = false;
            }, 10000);

        } catch (error) {
            console.error('Emergency Error:', error);
            showToast('Failed to activate emergency mode.');
            setEngineStatus('Neural engine is analyzing traffic nodes.', 'online');
            btn.innerText = 'Enable Emergency Priority';
            btn.disabled = false;
        }
    }

    // --- Helpers ---
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast glass';
        toast.innerText = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 5000);
    }

    // --- Events ---
    document.getElementById('btn-search').addEventListener('click', () => {
        const destLat = 40.7128 + (Math.random() - 0.5) * 0.05;
        const destLon = -74.0060 + (Math.random() - 0.5) * 0.05;
        predictTraffic(destLat, destLon);
        calculateRoute(destLat, destLon);
    });

    document.getElementById('btn-emergency-trigger').addEventListener('click', activateEmergencyMode);

    // Initial load
    updateHeatmap();
    predictTraffic(40.7128, -74.0060);
});
