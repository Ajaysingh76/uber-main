import React, { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline, ZoomControl } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import axios from 'axios'

// Fix Leaflet default icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const pickupIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/1673/1673188.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32]
});

const destinationIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [40, 40],
    iconAnchor: [20, 40]
});

const MapController = ({ pickupCoords, destCoords }) => {
    const map = useMap();
    useEffect(() => {
        if (pickupCoords && destCoords) {
            const bounds = L.latLngBounds([
                [pickupCoords.lat, pickupCoords.lng],
                [destCoords.lat, destCoords.lng]
            ]);
            map.fitBounds(bounds, { padding: [60, 60] });
        } else if (pickupCoords) {
            map.flyTo([pickupCoords.lat, pickupCoords.lng], 15);
        }
    }, [pickupCoords, destCoords, map]);
    return null;
};

const LiveTracking = ({ pickup, destination }) => {
    const [currentPosition, setCurrentPosition] = useState({ lat: 28.6139, lng: 77.2090 });
    const [pickupCoords, setPickupCoords] = useState(null);
    const [destCoords, setDestCoords] = useState(null);
    const [route, setRoute] = useState([]);

    const getCoords = async (address) => {
        const query = async (q) => {
            const res = await axios.get('https://nominatim.openstreetmap.org/search', {
                params: {
                    q,
                    format: 'json',
                    limit: 5,
                    countrycodes: 'in',
                    addressdetails: 1,
                    'accept-language': 'en',
                    // India bounding box for relevance boosting
                    viewbox: '68.1766451354,7.96553477623,97.4025614766,35.4940095078',
                    bounded: 0
                },
                headers: { 'User-Agent': 'UberClone/1.0 contact@uber-clone.dev' }
            });
            return res.data;
        };
        try {
            // Try full address first
            let results = await query(address);
            // Fallback: try just first meaningful part (city/locality)
            if (!results || results.length === 0) {
                const short = address.split(',').slice(0, 2).join(',').trim();
                results = await query(short);
            }
            if (results && results.length > 0) {
                // Prefer results with importance > 0.3 (more specific matches)
                const best = results.sort((a, b) => parseFloat(b.importance) - parseFloat(a.importance))[0];
                return { lat: parseFloat(best.lat), lng: parseFloat(best.lon) };
            }
        } catch (e) { console.error('Geocoding error:', e); }
        return null;
    };

    useEffect(() => {
        navigator.geolocation?.getCurrentPosition(pos => {
            setCurrentPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        });
    }, []);

    useEffect(() => {
        const load = async () => {
            if (pickup) { const c = await getCoords(pickup); if (c) setPickupCoords(c); }
            if (destination) { const c = await getCoords(destination); if (c) setDestCoords(c); }
        };
        load();
    }, [pickup, destination]);

    useEffect(() => {
        if (pickupCoords && destCoords) {
            axios.get(`https://router.project-osrm.org/route/v1/driving/${pickupCoords.lng},${pickupCoords.lat};${destCoords.lng},${destCoords.lat}?overview=full&geometries=geojson`)
                .then(res => {
                    if (res.data.routes?.length > 0) {
                        setRoute(res.data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]));
                    }
                }).catch(console.error);
        }
    }, [pickupCoords, destCoords]);

    return (
        <div className="w-full h-full relative">
            {/* CSS override so Leaflet zoom buttons are always clickable */}
            <style>{`
                .leaflet-bottom.leaflet-right {
                    z-index: 900 !important;
                    bottom: 20px !important;
                    right: 12px !important;
                }
                .leaflet-control-zoom {
                    border: none !important;
                    border-radius: 14px !important;
                    overflow: hidden !important;
                    box-shadow: 0 4px 16px rgba(0,0,0,0.18) !important;
                }
                .leaflet-control-zoom a {
                    width: 42px !important;
                    height: 42px !important;
                    line-height: 42px !important;
                    font-size: 22px !important;
                    font-weight: 400 !important;
                    color: #111 !important;
                    background: #fff !important;
                    border: none !important;
                    border-bottom: 1px solid #eee !important;
                    text-decoration: none !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                }
                .leaflet-control-zoom a:last-child { border-bottom: none !important; }
                .leaflet-control-zoom a:hover { background: #f0f0f0 !important; }
            `}</style>

            <MapContainer
                center={[currentPosition.lat, currentPosition.lng]}
                zoom={14}
                style={{ width: '100%', height: '100%' }}
                zoomControl={false}
                scrollWheelZoom={true}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <ZoomControl position="bottomright" />

                {pickupCoords && (
                    <Marker position={[pickupCoords.lat, pickupCoords.lng]} icon={pickupIcon}>
                        <Popup><strong>Pickup:</strong><br />{pickup}</Popup>
                    </Marker>
                )}
                {destCoords && (
                    <Marker position={[destCoords.lat, destCoords.lng]} icon={destinationIcon}>
                        <Popup><strong>Destination:</strong><br />{destination}</Popup>
                    </Marker>
                )}
                {route.length > 0 && (
                    <Polyline positions={route} color="#2563eb" weight={5} opacity={0.75} />
                )}
                <MapController pickupCoords={pickupCoords} destCoords={destCoords} />
            </MapContainer>

            {/* Live badge */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-md border border-gray-100 z-[500] flex items-center gap-2 pointer-events-none">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-gray-700 uppercase tracking-widest">Live · India Map</span>
            </div>
        </div>
    );
};

export default LiveTracking;