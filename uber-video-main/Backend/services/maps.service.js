const axios = require('axios');
const captainModel = require('../models/captain.model');

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';
const coordinateCache = new Map();
const COORDINATE_CACHE_TTL = 5 * 60 * 1000;

const nominatimParams = (query, limit = 5) => ({
    q: query,
    format: 'json',
    limit,
    countrycodes: 'in',
    addressdetails: 1,
    'accept-language': 'en',
    viewbox: '68.1766451354,35.4940095078,97.4025614766,7.96553477623',
    bounded: 0
});

const pickBestResult = (results, query) => {
    const requestedParts = String(query).toLowerCase().split(',').map(part => part.trim()).filter(Boolean);
    const validResults = (results || []).filter(result => {
        return Number.isFinite(Number(result.lat)) && Number.isFinite(Number(result.lon));
    });

    return validResults.sort((a, b) => {
        const aName = String(a.display_name || '').toLowerCase();
        const bName = String(b.display_name || '').toLowerCase();
        const aMatch = requestedParts.reduce((score, part) => score + (aName.includes(part) ? 1 : 0), 0);
        const bMatch = requestedParts.reduce((score, part) => score + (bName.includes(part) ? 1 : 0), 0);

        if (aMatch !== bMatch) return bMatch - aMatch;
        return Number(b.importance || 0) - Number(a.importance || 0);
    })[0];
};

module.exports.getAddressCoordinate = async (address) => {
    try {
        if (!address || typeof address !== 'string') {
            throw new Error('Address is required');
        }

        const cacheKey = address.trim().toLowerCase();
        const cached = coordinateCache.get(cacheKey);
        if (cached && cached.expiresAt > Date.now()) return cached.coords;

        const response = await axios.get(NOMINATIM_URL, {
            params: nominatimParams(address.trim()),
            headers: {
                'User-Agent': 'UberCloneApp/1.0 contact@uber-clone.dev'
            },
            timeout: 12000
        });

        const best = pickBestResult(response.data, address);
        if (!best) throw new Error('Unable to fetch coordinates');

        const coords = {
            ltd: Number(best.lat),
            lng: Number(best.lon)
        };
        coordinateCache.set(cacheKey, { coords, expiresAt: Date.now() + COORDINATE_CACHE_TTL });
        return coords;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Origin and destination are required');
    }

    try {
        const originCoords = await module.exports.getAddressCoordinate(origin);
        const destCoords = await module.exports.getAddressCoordinate(destination);

        const response = await axios.get(`${OSRM_URL}/${originCoords.lng},${originCoords.ltd};${destCoords.lng},${destCoords.ltd}`, {
            params: { overview: false },
            timeout: 15000
        });

        if (response.data?.code !== 'Ok' || !response.data.routes?.[0]) {
            throw new Error('Unable to fetch distance and time');
        }

        const distanceInMeters = response.data.routes[0].distance;
        const durationInSeconds = response.data.routes[0].duration;

        return {
            distance: {
                text: `${(distanceInMeters / 1000).toFixed(1)} km`,
                value: distanceInMeters
            },
            duration: {
                text: `${Math.round(durationInSeconds / 60)} mins`,
                value: durationInSeconds
            }
        };
    } catch (error) {
        console.error(error);
        throw error;
    }
};

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input || typeof input !== 'string') {
        throw new Error('Query is required');
    }

    try {
        const response = await axios.get(NOMINATIM_URL, {
            params: nominatimParams(input.trim()),
            headers: { 'User-Agent': 'UberCloneApp/1.0 contact@uber-clone.dev' },
            timeout: 12000
        });

        return (response.data || [])
            .map(place => place.display_name)
            .filter(Boolean);
    } catch (error) {
        console.error(error);
        throw error;
    }
};

module.exports.getCaptainsInTheRadius = async (ltd, lng, radius) => {
    if (![ltd, lng, radius].every(Number.isFinite) || radius < 0) return [];

    // Captain locations are stored as { ltd, lng }, not GeoJSON. Filtering in
    // application code keeps this query valid for both MongoDB and the
    // in-memory database used by this project.
    const captains = await captainModel.find({
        'location.ltd': { $type: 'number' },
        'location.lng': { $type: 'number' },
        socketId: { $exists: true, $ne: null }
    });

    const toRadians = value => value * Math.PI / 180;
    const earthRadiusKm = 6371;
    const originLat = toRadians(ltd);
    const originLng = toRadians(lng);

    return captains.filter(captain => {
        const captainLat = Number(captain.location?.ltd);
        const captainLng = Number(captain.location?.lng);
        if (!Number.isFinite(captainLat) || !Number.isFinite(captainLng)) return false;

        const deltaLat = toRadians(captainLat) - originLat;
        const deltaLng = toRadians(captainLng) - originLng;
        const a = Math.sin(deltaLat / 2) ** 2
            + Math.cos(originLat) * Math.cos(toRadians(captainLat)) * Math.sin(deltaLng / 2) ** 2;
        const distanceKm = 2 * earthRadiusKm * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return distanceKm <= radius;
    });
};

module.exports.getConnectedCaptains = async () => {
    return captainModel.find({
        socketId: { $exists: true, $ne: null }
    });
};
