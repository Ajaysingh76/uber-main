import React, { useState } from 'react'

// ─────────────────────────────────────────────────────────────────
// PAYMENT SUCCESS SCREEN
// ─────────────────────────────────────────────────────────────────
const PaymentSuccess = ({ fare, method, onDone }) => {
    const txnId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
    return (
        <div className="fixed inset-0 z-[3000] bg-white flex flex-col items-center justify-center px-8 text-center">
            {/* Green circle with checkmark */}
            <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-200 mb-6">
                <svg viewBox="0 0 24 24" className="w-16 h-16 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-1">Payment Successful!</h1>
            <p className="text-gray-400 text-sm mb-8">Your ride booking is confirmed 🎉</p>

            {/* Receipt */}
            <div className="w-full max-w-sm bg-gray-50 rounded-2xl border border-gray-100 p-5 text-left space-y-3 mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                    <span className="text-gray-500 text-sm">Amount</span>
                    <span className="text-2xl font-black text-green-600">₹{fare}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Method</span>
                    <span className="font-bold text-gray-800 capitalize">{method}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Transaction ID</span>
                    <span className="text-xs font-mono bg-gray-200 px-2 py-1 rounded text-gray-700">{txnId}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Status</span>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">✓ CONFIRMED</span>
                </div>
            </div>

            <button onClick={onDone}
                className="w-full max-w-sm bg-black text-white py-4 rounded-2xl font-bold text-base shadow-lg active:scale-95 transition-all">
                Done → Home
            </button>
            <p className="text-xs text-gray-300 mt-4">Secured by Razorpay</p>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// PROCESSING SCREEN
// ─────────────────────────────────────────────────────────────────
const Processing = () => (
    <div className="fixed inset-0 z-[3000] bg-white flex flex-col items-center justify-center">
        <div className="relative mb-6">
            <div className="w-24 h-24 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-10 h-10 text-blue-500" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                </svg>
            </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Processing Payment...</h2>
        <p className="text-sm text-gray-400 mt-2">Please wait, do not close this page</p>
    </div>
);

// ─────────────────────────────────────────────────────────────────
// UPI APP FLOW MODAL
// ─────────────────────────────────────────────────────────────────
const UpiAppFlow = ({ app, fare, onSuccess, onClose }) => {
    const [step, setStep] = useState('account');
    const [selectedBank, setSelectedBank] = useState(null);
    const [step2, setStep2] = useState('idle'); // idle | processing | success

    const dummyAccounts = [
        { id: 1, name: 'Raghuvendra', upiId: 'raghuvendra@' + app.upiSuffix },
        { id: 2, name: 'Kanishk', upiId: 'kanishk@' + app.upiSuffix },
    ];

    const banks = [
        { id: 'sbi', name: 'State Bank of India', last4: '4521', color: '#22577A' },
        { id: 'hdfc', name: 'HDFC Bank', last4: '7830', color: '#004C8F' },
        { id: 'icici', name: 'ICICI Bank', last4: '2290', color: '#F7941D' },
        { id: 'axis', name: 'Axis Bank', last4: '9934', color: '#800000' },
    ];

    const handleConfirm = () => {
        setStep2('processing');
        setTimeout(() => setStep2('success'), 2500);
    };

    if (step2 === 'success') return <PaymentSuccess fare={fare} method={app.name} onDone={onSuccess} />;
    if (step2 === 'processing') return <Processing />;

    return (
        <div className="fixed inset-0 z-[2000] flex items-end bg-black/60 backdrop-blur-sm">
            <div className="bg-white w-full rounded-t-3xl shadow-2xl" style={{ maxHeight: '88vh', overflowY: 'auto' }}>
                {/* Handle */}
                <div className="flex justify-center pt-3 pb-2">
                    <div className="w-10 h-1 bg-gray-200 rounded-full"></div>
                </div>

                {/* App Header */}
                <div className="flex items-center gap-3 px-5 pb-4 border-b border-gray-100">
                    {/* App logo using colored text badge since images may not load */}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-sm"
                        style={{ background: app.color }}>
                        {app.shortName}
                    </div>
                    <div className="flex-1">
                        <h3 className="font-black text-gray-900">{app.name}</h3>
                        <p className="text-xs text-gray-400">Paying ₹{fare} to Uber</p>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-gray-500 text-lg">✕</span>
                    </button>
                </div>

                {/* Amount */}
                <div className="mx-5 mt-4 bg-gray-50 rounded-2xl p-4 flex items-center justify-between mb-5">
                    <div>
                        <p className="text-xs text-gray-400">Paying to</p>
                        <p className="font-bold text-gray-900 text-sm">Uber India</p>
                        <p className="text-xs text-gray-400 font-mono">uber@upi</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-gray-400">Amount</p>
                        <p className="text-2xl font-black text-gray-900">₹{fare}</p>
                    </div>
                </div>

                <div className="px-5 pb-6">
                    {/* STEP 1: Select Account */}
                    {step === 'account' && (
                        <>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Select Account</p>
                            <div className="space-y-2 mb-4">
                                {dummyAccounts.map(acc => (
                                    <button key={acc.id} onClick={() => setStep('bank')}
                                        className="w-full flex items-center gap-3 p-4 rounded-2xl border-2 border-gray-100 hover:border-gray-300 bg-white text-left transition-all active:scale-98">
                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                            {acc.name.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900 text-sm">{acc.name}</p>
                                            <p className="text-xs text-gray-400 font-mono">{acc.upiId}</p>
                                        </div>
                                        <span className="text-gray-300 text-xl">›</span>
                                    </button>
                                ))}
                            </div>
                            <p className="text-[10px] text-center text-gray-300">Demo accounts for testing</p>
                        </>
                    )}

                    {/* STEP 2: Select Bank */}
                    {step === 'bank' && (
                        <>
                            <div className="flex items-center gap-2 mb-4">
                                <button onClick={() => setStep('account')} className="text-gray-500 text-sm flex items-center gap-1">
                                    ‹ Back
                                </button>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Bank</p>
                            </div>
                            <div className="space-y-2 mb-5">
                                {banks.map(bank => (
                                    <button key={bank.id} onClick={() => setSelectedBank(bank.id)}
                                        className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${selectedBank === bank.id ? 'border-black bg-gray-50 shadow-md' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black"
                                            style={{ background: bank.color }}>
                                            {bank.name.split(' ').map(w => w[0]).join('').slice(0, 3)}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900 text-sm">{bank.name}</p>
                                            <p className="text-xs text-gray-400">A/C ••••{bank.last4}</p>
                                        </div>
                                        {selectedBank === bank.id && (
                                            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <button onClick={handleConfirm} disabled={!selectedBank}
                                className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg ${selectedBank ? 'bg-black text-white active:scale-95 hover:bg-gray-900' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                                Confirm Payment · ₹{fare}
                            </button>
                            <p className="text-[10px] text-center text-gray-300 mt-3 flex items-center justify-center gap-1">
                                🔒 Secured · UPI Encrypted
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// CARD PAYMENT MODAL
// ─────────────────────────────────────────────────────────────────
const CardModal = ({ fare, onSuccess, onClose }) => {
    const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const [step, setStep] = useState('form');
    const fmt4 = v => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    const fmtExp = v => v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    const isValid = card.number.length === 19 && card.name.trim() && card.expiry.length === 5 && card.cvv.length >= 3;

    if (step === 'success') return <PaymentSuccess fare={fare} method="Card" onDone={onSuccess} />;
    if (step === 'processing') return <Processing />;

    return (
        <div className="fixed inset-0 z-[2000] flex items-end bg-black/60 backdrop-blur-sm">
            <div className="bg-white w-full rounded-t-3xl shadow-2xl" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
                <div className="flex justify-center pt-3 pb-1"><div className="w-10 h-1 bg-gray-200 rounded-full"></div></div>
                <div className="bg-[#0f172a] mx-4 mt-2 mb-5 rounded-2xl px-5 py-4 flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-xs">Pay Securely via Card</p>
                        <h2 className="text-white text-2xl font-black">₹{fare}</h2>
                    </div>
                    <button onClick={onClose} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-white text-lg">✕</button>
                </div>
                <div className="px-5 pb-6 space-y-4">
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Card Number</label>
                        <div className="relative">
                            <input value={card.number} onChange={e => setCard({ ...card, number: fmt4(e.target.value) })}
                                placeholder="0000  0000  0000  0000" maxLength={19}
                                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-mono focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 pr-20 transition-all" />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                                <div className="w-7 h-5 bg-red-500 rounded opacity-90"></div>
                                <div className="w-7 h-5 bg-yellow-400 rounded opacity-90 -ml-3"></div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Name on Card</label>
                        <input value={card.name} onChange={e => setCard({ ...card, name: e.target.value })}
                            placeholder="Full Name"
                            className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Expiry</label>
                            <input value={card.expiry} onChange={e => setCard({ ...card, expiry: fmtExp(e.target.value) })}
                                placeholder="MM / YY" maxLength={5}
                                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">CVV</label>
                            <input value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                                placeholder="•••" type="password" maxLength={4}
                                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all" />
                        </div>
                    </div>
                    <button
                        onClick={() => { setStep('processing'); setTimeout(() => setStep('success'), 2500); }}
                        disabled={!isValid}
                        className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg ${isValid ? 'bg-blue-600 text-white active:scale-95 hover:bg-blue-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                        {isValid ? `Pay ₹${fare} Securely` : 'Fill all card details'}
                    </button>
                    <p className="text-[10px] text-center text-gray-400 flex items-center justify-center gap-1.5">
                        🔒 256-bit SSL Encrypted · Secured by Razorpay
                    </p>
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// CASH SUCCESS SCREEN  (simple, direct)
// ─────────────────────────────────────────────────────────────────
const CashSuccess = ({ fare, onDone }) => {
    const txnId = 'CASH' + Math.random().toString(36).substr(2, 7).toUpperCase();
    return (
        <div className="fixed inset-0 z-[3000] bg-white flex flex-col items-center justify-center px-8 text-center">
            <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-200 mb-6">
                <svg viewBox="0 0 24 24" className="w-16 h-16 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-1">Ride Confirmed!</h1>
            <p className="text-gray-400 text-sm mb-8">Pay cash to your driver after the ride ₹{fare}</p>
            <div className="w-full max-w-sm bg-amber-50 rounded-2xl border border-amber-100 p-5 text-left space-y-3 mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-dashed border-amber-200">
                    <span className="text-amber-600 text-sm font-semibold">Cash Amount</span>
                    <span className="text-2xl font-black text-amber-600">₹{fare}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Payment</span>
                    <span className="font-bold text-gray-800">Cash to Driver</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Booking ID</span>
                    <span className="text-xs font-mono bg-gray-200 px-2 py-1 rounded">{txnId}</span>
                </div>
                <div className="flex items-center gap-2 bg-amber-100 rounded-xl p-3 mt-2">
                    <span className="text-xl">💡</span>
                    <p className="text-xs text-amber-700">Keep exact change ready to pay your driver</p>
                </div>
            </div>
            <button onClick={onDone} className="w-full max-w-sm bg-black text-white py-4 rounded-2xl font-bold text-base shadow-lg active:scale-95 transition-all">
                Find my Driver →
            </button>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────
// MAIN CONFIRM RIDE
// ─────────────────────────────────────────────────────────────────
const ConfirmRide = (props) => {
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [showCardModal, setShowCardModal] = useState(false);
    const [upiApp, setUpiApp] = useState(null);
    const [showCashSuccess, setShowCashSuccess] = useState(false);
    const [creatingRide, setCreatingRide] = useState(false);
    const [rideError, setRideError] = useState('');

    const fare = props.fare[props.vehicleType];

    const upiApps = [
        { name: 'Google Pay', shortName: 'G Pay', upiSuffix: 'okaxis', color: '#4285F4' },
        { name: 'PhonePe', shortName: 'Pe', upiSuffix: 'ybl', color: '#5F259F' },
        { name: 'Paytm', shortName: 'Pt', upiSuffix: 'paytm', color: '#00BAF2' },
    ];

    const methods = [
        { id: 'cash', label: 'Cash', icon: '💵' },
        { id: 'upi', label: 'UPI', icon: '📱' },
        { id: 'card', label: 'Card', icon: '💳' },
    ];

    // Driver pool mirror (same as LookingForDriver)
    const DRIVER_POOL = [
        { name: 'Arjun Sharma', initials: 'AS', bg: ['#667eea', '#764ba2'], rating: 4.8, plate: 'RJ 14 AB 1234' },
        { name: 'Rohit Verma', initials: 'RV', bg: ['#f093fb', '#f5576c'], rating: 4.6, plate: 'UP 32 CD 5678' },
        { name: 'Vikram Singh', initials: 'VS', bg: ['#4facfe', '#00f2fe'], rating: 4.9, plate: 'HR 26 EF 9012' },
        { name: 'Suresh Yadav', initials: 'SY', bg: ['#43e97b', '#38f9d7'], rating: 4.5, plate: 'MH 12 GH 3456' },
        { name: 'Manish Gupta', initials: 'MG', bg: ['#fa709a', '#fee140'], rating: 4.7, plate: 'DL 01 IJ 7890' },
        { name: 'Deepak Patel', initials: 'DP', bg: ['#a18cd1', '#fbc2eb'], rating: 4.8, plate: 'GJ 05 KL 2345' },
        { name: 'Rahul Chauhan', initials: 'RC', bg: ['#ffecd2', '#fcb69f'], rating: 4.4, plate: 'PB 08 MN 6789' },
        { name: 'Amit Rajput', initials: 'AR', bg: ['#ff9a9e', '#fecfef'], rating: 4.6, plate: 'RJ 45 OP 1122' },
        { name: 'Nitin Bhardwaj', initials: 'NB', bg: ['#a1c4fd', '#c2e9fb'], rating: 4.7, plate: 'UP 80 QR 3344' },
        { name: 'Sanjay Meena', initials: 'SM', bg: ['#fd7743', '#fda085'], rating: 4.5, plate: 'HR 55 ST 5566' },
        { name: 'Pankaj Tiwari', initials: 'PT', bg: ['#30cfd0', '#330867'], rating: 4.9, plate: 'MP 09 UV 7788' },
        { name: 'Gaurav Joshi', initials: 'GJ', bg: ['#f6d365', '#fda085'], rating: 4.6, plate: 'RJ 19 WX 9900' },
        { name: 'Hemant Soni', initials: 'HS', bg: ['#89f7fe', '#66a6ff'], rating: 4.8, plate: 'DL 07 YZ 1357' },
        { name: 'Yash Agarwal', initials: 'YA', bg: ['#fddb92', '#d1fdff'], rating: 4.7, plate: 'MH 43 AA 2468' },
        { name: 'Kuldeep Rawat', initials: 'KR', bg: ['#96fbc4', '#f9f586'], rating: 4.5, plate: 'UP 15 BB 1324' },
    ];

    // Save completed ride to localStorage history
    const saveRideHistory = (method) => {
        const txnId = 'TXN' + Date.now().toString(36).toUpperCase();
        // Get driver assigned this session
        const driverIdx = parseInt(sessionStorage.getItem('rideDriverIdx') || '0');
        const driver = DRIVER_POOL[driverIdx % DRIVER_POOL.length];
        const VEHICLE_LABEL = { car: 'Car', car_ac: 'Car AC', car_nonac: 'Car Non-AC', moto: 'Moto', moto_lite: 'Bike Lite', moto_heavy: 'Bike Heavy', erickshaw: 'E-Rickshaw', auto: 'Auto', parcel: 'Parcel' };
        const entry = {
            id: 'RIDE' + Date.now(),
            pickup: props.pickup,
            destination: props.destination,
            fare,
            vehicleType: props.vehicleType,
            vehicleLabel: VEHICLE_LABEL[props.vehicleType] || props.vehicleType,
            method,
            txnId,
            date: new Date().toISOString(),
            driver: {
                name: driver.name,
                initials: driver.initials,
                plate: driver.plate,
                rating: driver.rating,
                bg: driver.bg,
            }
        };
        const prev = JSON.parse(localStorage.getItem('rideHistory') || '[]');
        const updated = [entry, ...prev].slice(0, 20);
        localStorage.setItem('rideHistory', JSON.stringify(updated));
    };

    const handleConfirmPayment = () => {
        if (paymentMethod === 'card') {
            setShowCardModal(true);
        } else if (paymentMethod === 'cash') {
            setShowCashSuccess(true);
        }
        // UPI is handled by clicking app directly
    };

    const completeBooking = async (method) => {
        if (creatingRide) return;

        setCreatingRide(true);
        setRideError('');

        try {
            await props.createRide();
            saveRideHistory(method);
            props.setVehicleFound(true);
            props.setConfirmRidePanel(false);
        } catch (error) {
            console.error('Unable to create ride', error);
            const validationMessage = error.response?.data?.errors
                ?.map(item => item.msg || item.message)
                .filter(Boolean)
                .join(', ')
            setRideError(error.response?.data?.message || validationMessage || error.message || 'We could not create the ride. Please try again.');
        } finally {
            setCreatingRide(false);
        }
    };

    const handlePaymentDone = (method) => {
        setShowCardModal(false);
        setUpiApp(null);
        completeBooking(method);
    };

    const handleCashDone = () => {
        setShowCashSuccess(false);
        completeBooking('Cash');
    };

    return (
        <div>
            <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => props.setConfirmRidePanel(false)}>
                <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
            </h5>

            <h3 className='text-2xl font-bold mb-4'>Confirm your Ride</h3>
            {creatingRide && (
                <p className='mb-3 text-sm text-gray-500' role='status'>Creating your ride…</p>
            )}
            {rideError && (
                <p className='mb-3 text-sm text-red-600' role='alert'>{rideError}</p>
            )}

            {/* Ride summary */}
            <div className='flex items-center gap-4 mb-4 bg-gray-50 p-3 rounded-2xl'>
                {/* Car icon inline SVG instead of broken image */}
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-sm border border-gray-100 flex-shrink-0">
                    <svg viewBox="0 0 64 40" className="w-12 h-8" fill="none">
                        <rect x="4" y="14" width="56" height="20" rx="4" fill="#374151" />
                        <rect x="12" y="6" width="36" height="14" rx="3" fill="#6B7280" />
                        <circle cx="14" cy="34" r="5" fill="#1F2937" /><circle cx="14" cy="34" r="2.5" fill="#9CA3AF" />
                        <circle cx="50" cy="34" r="5" fill="#1F2937" /><circle cx="50" cy="34" r="2.5" fill="#9CA3AF" />
                        <rect x="16" y="8" width="14" height="9" rx="2" fill="#93C5FD" />
                        <rect x="32" y="8" width="12" height="9" rx="2" fill="#93C5FD" />
                    </svg>
                </div>
                <div className='flex-1 min-w-0'>
                    <div className='flex items-center gap-2 mb-1'>
                        <div className="w-2.5 h-2.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                        <p className='text-xs text-gray-500 truncate'>{props.pickup}</p>
                    </div>
                    <div className='flex items-center gap-2 mb-1'>
                        <div className="w-2.5 h-2.5 bg-red-500 rounded-full flex-shrink-0"></div>
                        <p className='text-xs font-semibold text-gray-900 truncate'>{props.destination}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full flex-shrink-0"></div>
                        <p className='text-sm font-black text-gray-900'>₹{fare}</p>
                    </div>
                </div>
            </div>

            <div className='border-t border-gray-100 pt-4'>
                <p className='text-xs font-bold text-gray-400 uppercase tracking-wider mb-3'>Payment Method</p>

                {/* Method selector */}
                <div className='flex gap-2 mb-4'>
                    {methods.map(m => (
                        <button key={m.id} onClick={() => setPaymentMethod(m.id)}
                            className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all ${paymentMethod === m.id ? 'border-black bg-gray-50 shadow-md' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                            <span className="text-xl">{m.icon}</span>
                            <span className={`text-[11px] font-bold ${paymentMethod === m.id ? 'text-black' : 'text-gray-400'}`}>{m.label}</span>
                        </button>
                    ))}
                </div>

                {/* ── CASH inline ── */}
                {paymentMethod === 'cash' && (
                    <div className='bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start mb-4'>
                        <span className="text-2xl mt-0.5">💡</span>
                        <div>
                            <p className='text-sm font-bold text-amber-800'>Cash Payment Selected</p>
                            <p className='text-xs text-amber-700 mt-0.5'>Keep exact cash of <strong>₹{fare}</strong> ready to pay your driver after the ride.</p>
                        </div>
                    </div>
                )}

                {/* ── UPI — 3 app buttons ── */}
                {paymentMethod === 'upi' && (
                    <div className='bg-purple-50 border border-purple-100 rounded-2xl p-4 mb-4'>
                        <p className='text-sm font-bold text-purple-900 mb-3'>Choose UPI App to Pay</p>
                        <div className='grid grid-cols-3 gap-2'>
                            {upiApps.map(app => (
                                <button key={app.name} onClick={() => setUpiApp(app)}
                                    className='flex flex-col items-center gap-2 bg-white rounded-xl p-3 border-2 border-purple-100 hover:border-purple-400 hover:shadow-md transition-all active:scale-95'>
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xs"
                                        style={{ background: app.color }}>
                                        {app.shortName}
                                    </div>
                                    <span className='text-[10px] font-bold text-gray-700 text-center leading-tight'>{app.name}</span>
                                </button>
                            ))}
                        </div>
                        <p className='text-[10px] text-purple-400 text-center mt-2'>Tap any app to proceed</p>
                    </div>
                )}

                {/* ── CARD inline ── */}
                {paymentMethod === 'card' && (
                    <div className='bg-blue-50 border border-blue-200 rounded-2xl p-4 flex gap-3 items-start mb-4'>
                        <span className="text-2xl mt-0.5">🔐</span>
                        <div>
                            <p className='text-sm font-bold text-blue-800'>Secure Card Payment</p>
                            <p className='text-xs text-blue-600 mt-0.5'>A secure form will open. Enter your card details to pay <strong>₹{fare}</strong>.</p>
                        </div>
                    </div>
                )}

                {/* Confirm button — right aligned */}
                {paymentMethod && paymentMethod !== 'upi' && (
                    <div className='flex justify-end mt-2'>
                        <button onClick={handleConfirmPayment} disabled={creatingRide}
                            className='flex items-center gap-2 bg-black text-white font-bold px-6 py-3.5 rounded-xl shadow-lg active:scale-95 transition-all hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed'>
                            {paymentMethod === 'card' ? 'Pay by Card' : 'Confirm Payment'}
                            <span className="text-lg">›</span>
                        </button>
                    </div>
                )}
            </div>

            {/* Modals */}
            {showCashSuccess && <CashSuccess fare={fare} onDone={handleCashDone} />}
            {showCardModal && <CardModal fare={fare} onSuccess={() => handlePaymentDone('card')} onClose={() => setShowCardModal(false)} />}
            {upiApp && <UpiAppFlow app={upiApp} fare={fare} onSuccess={() => handlePaymentDone(upiApp.name)} onClose={() => setUpiApp(null)} />}
        </div>
    );
};

export default ConfirmRide;
