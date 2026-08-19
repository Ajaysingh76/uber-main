const rideModel = require('../models/ride.model');
const mapService = require('./maps.service');
const crypto = require('crypto');

async function getFare(pickup, destination) {

    if (!pickup || !destination) {
        throw new Error('Pickup and destination are required');
    }

    const distanceTime = await mapService.getDistanceTime(pickup, destination);

    const baseFare = {
        auto: 30,
        car: 50,
        car_ac: 70,
        car_nonac: 45,
        moto: 20,
        moto_lite: 18,
        moto_heavy: 28,
        erickshaw: 25,
        parcel: 40
    };

    const perKmRate = {
        auto: 10,
        car: 15,
        car_ac: 18,
        car_nonac: 12,
        moto: 8,
        moto_lite: 7,
        moto_heavy: 10,
        erickshaw: 8,
        parcel: 12
    };

    const perMinuteRate = {
        auto: 2,
        car: 3,
        car_ac: 3.5,
        car_nonac: 2.5,
        moto: 1.5,
        moto_lite: 1.2,
        moto_heavy: 2,
        erickshaw: 1.5,
        parcel: 2
    };

    const dist = distanceTime.distance.value / 1000;
    const dur = distanceTime.duration.value / 60;

    const calcFare = (type) => Math.round(baseFare[type] + (dist * perKmRate[type]) + (dur * perMinuteRate[type]));

    const fare = {
        auto: calcFare('auto'),
        car: calcFare('car'),
        car_ac: calcFare('car_ac'),
        car_nonac: calcFare('car_nonac'),
        moto: calcFare('moto'),
        moto_lite: calcFare('moto_lite'),
        moto_heavy: calcFare('moto_heavy'),
        erickshaw: calcFare('erickshaw'),
        parcel: calcFare('parcel')
    };

    return fare;


}

module.exports.getFare = getFare;


function getOtp(num) {
    function generateOtp(num) {
        const otp = crypto.randomInt(Math.pow(10, num - 1), Math.pow(10, num)).toString();
        return otp;
    }
    return generateOtp(num);
}


module.exports.createRide = async ({
    user, pickup, destination, vehicleType
}) => {
    if (!user || !pickup || !destination || !vehicleType) {
        throw new Error('All fields are required');
    }

    const fare = await getFare(pickup, destination);



    if (!Object.prototype.hasOwnProperty.call(fare, vehicleType)) {
        throw new Error('Invalid vehicle type');
    }

    const ride = await rideModel.create({
        user,
        pickup,
        destination,
        vehicleType,
        otp: getOtp(6),
        fare: fare[ vehicleType ]
    })

    return ride;
}

module.exports.confirmRide = async ({
    rideId, captain
}) => {
    if (!rideId) {
        throw new Error('Ride id is required');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'accepted',
        captain: captain._id
    })

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    return ride;

}

module.exports.startRide = async ({ rideId, otp, captain }) => {
    if (!rideId || !otp) {
        throw new Error('Ride id and OTP are required');
    }

    const ride = await rideModel.findOne({
        _id: rideId
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'accepted') {
        throw new Error('Ride not accepted');
    }

    if (ride.otp !== otp) {
        throw new Error('Invalid OTP');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'ongoing'
    })

    return ride;
}

module.exports.endRide = async ({ rideId, captain }) => {
    if (!rideId) {
        throw new Error('Ride id is required');
    }

    const ride = await rideModel.findOne({
        _id: rideId,
        captain: captain._id
    }).populate('user').populate('captain').select('+otp');

    if (!ride) {
        throw new Error('Ride not found');
    }

    if (ride.status !== 'ongoing') {
        throw new Error('Ride not ongoing');
    }

    await rideModel.findOneAndUpdate({
        _id: rideId
    }, {
        status: 'completed'
    })

    return ride;
}
