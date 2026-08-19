import React, { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import axios from 'axios';
import 'remixicon/fonts/remixicon.css'
import LocationSearchPanel from '../components/LocationSearchPanel';
import VehiclePanel from '../components/VehiclePanel';
import ConfirmRide from '../components/ConfirmRide';
import LookingForDriver from '../components/LookingForDriver';
import WaitingForDriver from '../components/WaitingForDriver';
import { SocketContext } from '../context/SocketContext';
import { useContext } from 'react';
import { UserDataContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import LiveTracking from '../components/LiveTracking';

// ── Ride History Panel ──────────────────────────────────────────────────
const UPI_APPS = {
    'Google Pay': { color: '#4285F4', short: 'G Pay' },
    'PhonePe': { color: '#5F259F', short: 'Pe' },
    'Paytm': { color: '#00BAF2', short: 'Pt' },
};

const METHOD_ICON = {
    Cash: '💵', cash: '💵',
    Card: '💳', card: '💳',
};

const getMethodBadge = (method) => {
    if (UPI_APPS[method]) {
        const app = UPI_APPS[method];
        return (
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs flex-shrink-0"
                style={{ background: app.color }}>
                {app.short}
            </div>
        );
    }
    return <span className="text-xl">{METHOD_ICON[method] || '💳'}</span>;
};

const RideHistoryPanel = ({ onClose }) => {
    const history = JSON.parse(localStorage.getItem('rideHistory') || '[]');

    const fmt = (iso) => {
        const d = new Date(iso);
        return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
            + ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="fixed inset-0 z-[800] bg-black/50 backdrop-blur-sm flex items-end" onClick={onClose}>
            <div
                className="bg-gray-100 w-full rounded-t-3xl shadow-2xl"
                style={{ maxHeight: '85vh', overflowY: 'auto' }}
                onClick={e => e.stopPropagation()}
            >
                {/* Handle */}
                <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-5 pt-3 pb-4 bg-gray-100 sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-black text-gray-900">Ride History</h2>
                        <p className="text-xs text-gray-400">{history.length} trips · Saved locally</p>
                    </div>
                    <button onClick={onClose}
                        className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-500 shadow-sm text-lg">
                        ×
                    </button>
                </div>

                {history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center px-8">
                        <div className="text-6xl mb-4">🚗</div>
                        <p className="font-bold text-gray-700 text-lg">No rides yet</p>
                        <p className="text-sm text-gray-400 mt-2">Your completed rides will appear here</p>
                    </div>
                ) : (
                    <div className="px-4 py-2 space-y-5 pb-10">
                        {history.map((ride, i) => (
                            <div key={ride.id || i} className="space-y-2">
                                {/* Date header */}
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">
                                    {fmt(ride.date)}
                                </p>

                                {/* ── CARD 1: Route ── */}
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-6 h-6 bg-black rounded-lg flex items-center justify-center">
                                            <i className="ri-map-2-line text-white text-xs"></i>
                                        </div>
                                        <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ride Route</span>
                                        <span className="ml-auto bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{ride.vehicleLabel || ride.vehicleType}</span>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-start gap-3">
                                            <div className="flex flex-col items-center mt-1">
                                                <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-blue-200"></div>
                                                <div className="w-0.5 h-5 bg-gray-200 my-0.5"></div>
                                                <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-red-200"></div>
                                            </div>
                                            <div className="flex-1 space-y-2">
                                                <div>
                                                    <p className="text-[10px] text-blue-500 font-bold uppercase">Pickup</p>
                                                    <p className="text-xs text-gray-700 leading-snug">{ride.pickup}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] text-red-500 font-bold uppercase">Drop</p>
                                                    <p className="text-xs font-semibold text-gray-900 leading-snug">{ride.destination}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ── CARD 2: Payment ── */}
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center">
                                            <i className="ri-money-rupee-circle-line text-white text-xs"></i>
                                        </div>
                                        <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Payment</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {getMethodBadge(ride.method)}
                                            <div>
                                                <p className="text-sm font-bold text-gray-900 capitalize">{ride.method}</p>
                                                {ride.txnId && (
                                                    <p className="text-[10px] font-mono text-gray-400">{ride.txnId}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-black text-gray-900">₹{ride.fare}</p>
                                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">PAID ✓</span>
                                        </div>
                                    </div>
                                </div>

                                {/* ── CARD 3: Driver ── */}
                                {ride.driver && (
                                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center">
                                                <i className="ri-steering-2-line text-white text-xs"></i>
                                            </div>
                                            <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Driver</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {/* Avatar */}
                                            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                                                style={{ background: `linear-gradient(135deg, ${ride.driver.bg?.[0] || '#667eea'}, ${ride.driver.bg?.[1] || '#764ba2'})` }}>
                                                {ride.driver.initials}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-gray-900">{ride.driver.name}</p>
                                                <div className="flex items-center gap-1 mt-0.5">
                                                    <i className="ri-star-fill text-yellow-400 text-xs"></i>
                                                    <span className="text-xs font-bold text-gray-600">{ride.driver.rating}</span>
                                                </div>
                                            </div>
                                            {/* Plate */}
                                            <div className="bg-yellow-400 border-2 border-black rounded px-2 py-0.5">
                                                <span className="text-[10px] font-black text-black tracking-widest font-mono">{ride.driver.plate}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};


const Home = () => {
    const [pickup, setPickup] = useState('')
    const [destination, setDestination] = useState('')
    const [panelOpen, setPanelOpen] = useState(false)
    const vehiclePanelRef = useRef(null)
    const confirmRidePanelRef = useRef(null)
    const vehicleFoundRef = useRef(null)
    const waitingForDriverRef = useRef(null)
    const panelRef = useRef(null)
    const panelCloseRef = useRef(null)
    const [vehiclePanel, setVehiclePanel] = useState(false)
    const [confirmRidePanel, setConfirmRidePanel] = useState(false)
    const [vehicleFound, setVehicleFound] = useState(false)
    const [waitingForDriver, setWaitingForDriver] = useState(false)
    const [pickupSuggestions, setPickupSuggestions] = useState([])
    const [destinationSuggestions, setDestinationSuggestions] = useState([])
    const [activeField, setActiveField] = useState(null)
    const [fare, setFare] = useState({})
    const [vehicleType, setVehicleType] = useState(null)
    const [ride, setRide] = useState(null)
    const [showHistory, setShowHistory] = useState(false)

    const navigate = useNavigate()

    const { socket } = useContext(SocketContext)
    const { user } = useContext(UserDataContext)

    // ── Browser Back Button: one panel at a time ─────────────────
    useEffect(() => {
        const handlePopState = (e) => {
            if (waitingForDriver) {
                setWaitingForDriver(false);
                window.history.pushState({ panel: 'vehicleFound' }, '');
            } else if (vehicleFound) {
                setVehicleFound(false);
                window.history.pushState({ panel: 'confirmRide' }, '');
            } else if (confirmRidePanel) {
                setConfirmRidePanel(false);
                window.history.pushState({ panel: 'vehiclePanel' }, '');
            } else if (vehiclePanel) {
                setVehiclePanel(false);
                window.history.pushState({ panel: 'search' }, '');
            } else if (panelOpen) {
                setPanelOpen(false);
                window.history.pushState({ panel: 'home' }, '');
            }
            // else: allow normal back navigation
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [panelOpen, vehiclePanel, confirmRidePanel, vehicleFound, waitingForDriver]);

    // Push history entry whenever a new panel opens
    useEffect(() => { if (panelOpen) window.history.pushState({ panel: 'search' }, ''); }, [panelOpen]);
    useEffect(() => { if (vehiclePanel) window.history.pushState({ panel: 'vehiclePanel' }, ''); }, [vehiclePanel]);
    useEffect(() => { if (confirmRidePanel) window.history.pushState({ panel: 'confirmRide' }, ''); }, [confirmRidePanel]);
    useEffect(() => { if (vehicleFound) window.history.pushState({ panel: 'vehicleFound' }, ''); }, [vehicleFound]);
    useEffect(() => { if (waitingForDriver) window.history.pushState({ panel: 'waiting' }, ''); }, [waitingForDriver]);

    useEffect(() => {
        socket.emit("join", { userType: "user", userId: user._id })
    }, [user])

    socket.on('ride-confirmed', ride => {


        setVehicleFound(false)
        setWaitingForDriver(true)
        setRide(ride)
    })

    socket.on('ride-started', ride => {
        console.log("ride")
        setWaitingForDriver(false)
        navigate('/riding', { state: { ride } }) // Updated navigate to include ride data
    })


    const handlePickupChange = async (e) => {
        setPickup(e.target.value)
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }

            })
            setPickupSuggestions(response.data)
        } catch {
            // handle error
        }
    }

    const handleDestinationChange = async (e) => {
        setDestination(e.target.value)
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            setDestinationSuggestions(response.data)
        } catch {
            // handle error
        }
    }

    const submitHandler = (e) => {
        e.preventDefault()
    }

    useGSAP(function () {
        if (panelOpen) {
            gsap.to(panelRef.current, {
                height: '70%',
                padding: 24
                // opacity:1
            })
            gsap.to(panelCloseRef.current, {
                opacity: 1
            })
        } else {
            gsap.to(panelRef.current, {
                height: '0%',
                padding: 0
                // opacity:0
            })
            gsap.to(panelCloseRef.current, {
                opacity: 0
            })
        }
    }, [panelOpen])


    useGSAP(function () {
        if (vehiclePanel) {
            gsap.to(vehiclePanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(vehiclePanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [vehiclePanel])

    useGSAP(function () {
        if (confirmRidePanel) {
            gsap.to(confirmRidePanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(confirmRidePanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [confirmRidePanel])

    useGSAP(function () {
        if (vehicleFound) {
            gsap.to(vehicleFoundRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(vehicleFoundRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [vehicleFound])

    useGSAP(function () {
        if (waitingForDriver) {
            gsap.to(waitingForDriverRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(waitingForDriverRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [waitingForDriver])


    async function findTrip() {
        setVehiclePanel(true)
        setPanelOpen(false)

        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`, {
            params: { pickup, destination },
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })


        setFare(response.data)


    }

    async function createRide() {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/create`, {
            pickup,
            destination,
            vehicleType
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })


    }

    return (
        <div className='h-screen relative overflow-hidden'>
            {/* Uber logo */}
            <img className='w-16 absolute left-5 top-5 z-20' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

            {/* History button top-right */}
            <button
                onClick={() => setShowHistory(true)}
                className="absolute right-5 top-5 z-20 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center border border-gray-100"
                title="Ride History">
                <i className="ri-history-line text-gray-700 text-lg"></i>
            </button>

            <div className='h-screen w-screen relative z-0'>
                <LiveTracking pickup={pickup} destination={destination} />
            </div>
            <div className='flex flex-col justify-end h-screen absolute top-0 w-full z-10 pointer-events-none'>
                <div className='h-[30%] p-6 bg-white relative pointer-events-auto shadow-[0_-10px_20px_rgba(0,0,0,0.1)] rounded-t-3xl'>
                    <h5 ref={panelCloseRef} onClick={() => {
                        setPanelOpen(false)
                    }} className='absolute opacity-0 right-6 top-6 text-2xl'>
                        <i className="ri-arrow-down-wide-line"></i>
                    </h5>
                    <h4 className='text-2xl font-bold'>Where to?</h4>
                    <form className='relative py-3' onSubmit={(e) => {
                        submitHandler(e)
                    }}>
                        <div className="line absolute h-16 w-1 top-[50%] -translate-y-1/2 left-5 bg-gray-800 rounded-full"></div>
                        <input
                            onClick={() => {
                                setPanelOpen(true)
                                setActiveField('pickup')
                            }}
                            value={pickup}
                            onChange={handlePickupChange}
                            className='bg-[#f3f3f3] px-12 py-3 text-base font-semibold rounded-xl w-full focus:bg-white focus:ring-2 focus:ring-black transition-all border-none'
                            type="text"
                            placeholder='Add a pick-up location'
                        />
                        <input
                            onClick={() => {
                                setPanelOpen(true)
                                setActiveField('destination')
                            }}
                            value={destination}
                            onChange={handleDestinationChange}
                            className='bg-[#f3f3f3] px-12 py-3 text-base font-semibold rounded-xl w-full mt-3 focus:bg-white focus:ring-2 focus:ring-black transition-all border-none'
                            type="text"
                            placeholder='Enter your destination' />
                    </form>
                    <button
                        onClick={findTrip}
                        disabled={!pickup || !destination}
                        className={`px-4 py-3 rounded-xl mt-2 w-full font-bold text-lg tracking-wide transition-all ${pickup && destination ? 'bg-black text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                        Find Trip
                    </button>
                </div>
                <div ref={panelRef} className='bg-white h-0 pointer-events-auto'>
                    <LocationSearchPanel
                        suggestions={activeField === 'pickup' ? pickupSuggestions : destinationSuggestions}
                        setPanelOpen={setPanelOpen}
                        setVehiclePanel={setVehiclePanel}
                        setPickup={setPickup}
                        setDestination={setDestination}
                        activeField={activeField}
                    />
                </div>
            </div>
            <div ref={vehiclePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
                <VehiclePanel
                    selectVehicle={setVehicleType}
                    fare={fare} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanel={setVehiclePanel} />
            </div>
            <div ref={confirmRidePanelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12'>
                <ConfirmRide
                    createRide={createRide}
                    pickup={pickup}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}

                    setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound} />
            </div>
            <div ref={vehicleFoundRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12'>
                <LookingForDriver
                    createRide={createRide}
                    pickup={pickup}
                    destination={destination}
                    fare={fare}
                    vehicleType={vehicleType}
                    setVehicleFound={setVehicleFound} />
            </div>
            <div ref={waitingForDriverRef} className='fixed w-full  z-10 bottom-0  bg-white px-3 py-6 pt-12'>
                <WaitingForDriver
                    ride={ride}
                    setVehicleFound={setVehicleFound}
                    setWaitingForDriver={setWaitingForDriver}
                    waitingForDriver={waitingForDriver} />
            </div>
            {/* Ride History Modal */}
            {showHistory && <RideHistoryPanel onClose={() => setShowHistory(false)} />}
        </div>
    )
}

export default Home