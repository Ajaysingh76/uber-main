const axios = require('axios');
const captainModel = require('../models/captain.model');

module.exports.getAddressCoordinate = async (address) => {
    try {
        // Using Nominatim API for geocoding (OpenStreetMap)
        const response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
            params: { q: address, format: 'json', limit: 1 },
            headers: { 'User-Agent': 'UberCloneApp/1.0' }
        });
        
        if (response.data && response.data.length > 0) {
            return {
                ltd: parseFloat(response.data[0].lat),
                lng: parseFloat(response.data[0].lon)
            };
        } else {
            throw new Error('Unable to fetch coordinates');
        }
    } catch (error) {
        console.error(error);
        throw error;
    }
}

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Origin and destination are required');
    }

    try {
        // First get coordinates
        const originCoords = await module.exports.getAddressCoordinate(origin);
        const destCoords = await module.exports.getAddressCoordinate(destination);

        // Using OSRM API for routing (OpenStreetMap)
        // Format: lng,lat
        const response = await axios.get(`https://router.project-osrm.org/route/v1/driving/${originCoords.lng},${originCoords.ltd};${destCoords.lng},${destCoords.ltd}?overview=false`);
        
        if (response.data && response.data.code === 'Ok') {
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
        } else {
            throw new Error('Unable to fetch distance and time');
        }
    } catch (err) {
        console.error(err);
        throw err; // Expected correctly
    }
}

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input) {
        throw new Error('query is required');
    }

    try {
        // Using Nominatim for autocomplete search
        const response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
            params: { q: input, format: 'json', addressdetails: 1, countrycodes: 'in', limit: 5 },
            headers: { 'User-Agent': 'UberCloneApp/1.0' }
        });
        
        if (response.data && response.data.length > 0) {
            return response.data.map(place => place.display_name);
        } else {
            return [];
        }
    } catch (err) {
        console.error(err);
        throw err;
    }
}

module.exports.getCaptainsInTheRadius = async (ltd, lng, radius) => {
    // radius in km
    const captains = await captainModel.find({
        location: {
            $geoWithin: {
                $centerSphere: [ [ ltd, lng ], radius / 6371 ]
            }
        }
    });

    return captains;
}