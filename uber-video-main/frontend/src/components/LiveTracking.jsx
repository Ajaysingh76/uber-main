import React, { useState, useEffect, useRef } from 'react'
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

const coordinateCache = new Map();
const COORDINATE_CACHE_TTL = 5 * 60 * 1000;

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

const getCoords = async (address, signal) => {
    const cacheKey = address.trim().toLowerCase();
    const cached = coordinateCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) return cached.coords;

    const query = async (q) => {
        const response = await axios.get('https://nominatim.openstreetmap.org/search', {
            params: {
                q,
                format: 'json',
                limit: 5,
                countrycodes: 'in',
                addressdetails: 1,
                'accept-language': 'en',
                viewbox: '68.1766451354,35.4940095078,97.4025614766,7.96553477623',
                bounded: 0
            },
            headers: { 'User-Agent': 'UberClone/1.0 contact@uber-clone.dev' },
            signal,
            timeout: 12000
        })
        return response.data
    }

    try {
        let results = await query(address)

        // A long address can occasionally return no result. Fall back to its
        // locality without changing the user's selected address.
        if (!results?.length) {
            const shortAddress = address.split(',').slice(0, 2).join(',').trim()
            if (shortAddress && shortAddress !== address) {
                results = await query(shortAddress)
            }
        }

        const validResults = (results || []).filter(result => {
            return Number.isFinite(Number(result.lat)) && Number.isFinite(Number(result.lon))
        })

        if (!validResults.length) return null

        // Prefer a result whose display name contains the requested locality,
        // then use Nominatim's importance as a tie breaker. This prevents a
        // broad nearby place from winning over an explicitly selected result.
        const requestedParts = address.toLowerCase().split(',').map(part => part.trim()).filter(Boolean)
        const best = validResults.sort((a, b) => {
            const aName = String(a.display_name || '').toLowerCase()
            const bName = String(b.display_name || '').toLowerCase()
            const aMatch = requestedParts.reduce((score, part) => score + (aName.includes(part) ? 1 : 0), 0)
            const bMatch = requestedParts.reduce((score, part) => score + (bName.includes(part) ? 1 : 0), 0)
            if (aMatch !== bMatch) return bMatch - aMatch
            return Number(b.importance || 0) - Number(a.importance || 0)
        })[0]

        const coords = { lat: Number(best.lat), lng: Number(best.lon) };
        coordinateCache.set(cacheKey, { coords, expiresAt: Date.now() + COORDINATE_CACHE_TTL });
        return coords
    } catch (error) {
        if (error.code !== 'ERR_CANCELED' && error.name !== 'CanceledError') {
            console.error('Geocoding error:', error)
        }
        return null
    }
}

const LiveTracking = ({ pickup, destination, enabled = true }) => {
    const [currentPosition, setCurrentPosition] = useState({ lat: 28.6139, lng: 77.2090 });
    const [pickupCoords, setPickupCoords] = useState(null);
    const [destCoords, setDestCoords] = useState(null);
    const [route, setRoute] = useState([]);

    const geocodeRequestRef = useRef(0)

    useEffect(() => {
        navigator.geolocation?.getCurrentPosition(pos => {
            setCurrentPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        });
    }, []);

    useEffect(() => {
        if (!enabled) return undefined

        const requestId = ++geocodeRequestRef.current
        const controller = new AbortController()
        const pickupAddress = pickup?.trim()
        const destinationAddress = destination?.trim()

        // Clear old markers and route immediately. Otherwise a new destination
        // can show one address while the previous trip's line is still visible.
        setPickupCoords(null)
        setDestCoords(null)
        setRoute([])

        const timer = setTimeout(async () => {
            const [nextPickup, nextDestination] = await Promise.all([
                pickupAddress ? getCoords(pickupAddress, controller.signal) : Promise.resolve(null),
                destinationAddress ? getCoords(destinationAddress, controller.signal) : Promise.resolve(null)
            ])

            if (controller.signal.aborted || requestId !== geocodeRequestRef.current) return

            setPickupCoords(nextPickup)
            setDestCoords(nextDestination)
        }, 300)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [pickup, destination, enabled]);

    const routeRequestRef = useRef(0)

    useEffect(() => {
        const requestId = ++routeRequestRef.current
        const controller = new AbortController()

        setRoute([])
        if (!pickupCoords || !destCoords) return () => controller.abort()

        axios.get(`https://router.project-osrm.org/route/v1/driving/${pickupCoords.lng},${pickupCoords.lat};${destCoords.lng},${destCoords.lat}?overview=full&geometries=geojson`, {
            signal: controller.signal,
            timeout: 15000
        })
            .then(response => {
                if (controller.signal.aborted || requestId !== routeRequestRef.current) return
                const coordinates = response.data.routes?.[0]?.geometry?.coordinates
                if (coordinates?.length) {
                    setRoute(coordinates.map(([lng, lat]) => [lat, lng]))
                }
            })
            .catch(error => {
                if (error.code !== 'ERR_CANCELED' && error.name !== 'CanceledError') {
                    console.error('Routing error:', error)
                }
            })

        return () => controller.abort()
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
