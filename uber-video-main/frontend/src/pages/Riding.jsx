import React, { useState, useContext, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { SocketContext } from '../context/SocketContext'
import LiveTracking from '../components/LiveTracking'

// ─── Payment Success Full Screen ─────────────────────────────────────────────
const PaymentSuccess = ({ amount, method, txnId, onDone }) => (
    <div className="fixed inset-0 z-[2000] bg-white flex flex-col">
        {/* Top green strip */}
        <div className="bg-green-500 h-2 w-full"></div>
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            {/* Animated check */}
            <div className="w-28 h-28 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-200 mb-6">
                <i className="ri-check-line text-white" style={{fontSize: '3.5rem'}}></i>
            </div>
            <h1 className="text-3xl font-black text-gray-900 mb-2">Payment Successful!</h1>
            <p className="text-gray-500 text-sm mb-8">Thank you for your payment. Your ride is complete.</p>

            {/* Receipt */}
            <div className="w-full max-w-sm bg-gray-50 rounded-2xl border border-gray-100 p-5 text-left space-y-3 mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                    <span className="text-gray-500 text-sm">Amount Paid</span>
                    <span className="text-2xl font-black text-green-600">₹{amount}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Method</span>
                    <span className="font-semibold text-gray-800 uppercase flex items-center gap-1.5">
                        {method === 'upi' && <i className="ri-qr-code-line text-purple-600"></i>}
                        {method === 'card' && <i className="ri-bank-card-line text-blue-600"></i>}
                        {method === 'cash' && <i className="ri-money-rupee-circle-line text-green-600"></i>}
                        {method}
                    </span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Transaction ID</span>
                    <span className="text-xs font-mono bg-gray-200 px-2 py-1 rounded text-gray-700">{txnId}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Status</span>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase">Confirmed</span>
                </div>
            </div>

            <button onClick={onDone} className="w-full max-w-sm bg-black text-white py-4 rounded-2xl font-bold text-base shadow-lg active:scale-95 transition-all">
                Back to Home
            </button>
            <p className="text-xs text-gray-400 mt-4">Secured by <span className="font-semibold">Razorpay</span></p>
        </div>
    </div>
);

// ─── Processing Overlay ───────────────────────────────────────────────────────
const Processing = () => (
    <div className="fixed inset-0 z-[1500] bg-white/95 backdrop-blur flex flex-col items-center justify-center">
        <div className="relative mb-6">
            <div className="w-24 h-24 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <i className="ri-secure-payment-line text-blue-500 text-3xl"></i>
            </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Processing Payment</h2>
        <p className="text-sm text-gray-400 mt-2">Please wait, do not close this page</p>
    </div>
);

// ─── Cash Form ────────────────────────────────────────────────────────────────
const CashForm = ({ amount, onPay }) => (
    <div className="space-y-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
            <i className="ri-information-line text-amber-500 text-xl flex-shrink-0"></i>
            <p className="text-sm text-amber-800 leading-relaxed">Keep <strong>exact cash of ₹{amount}</strong> ready. Pay directly to your driver on arrival.</p>
        </div>
        <button onClick={onPay} className="w-full bg-black text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest active:scale-95 transition-all shadow-lg">
            Confirm Cash Payment
        </button>
    </div>
);

// ─── UPI Form ─────────────────────────────────────────────────────────────────
const UpiForm = ({ amount, onPay }) => {
    const [selected, setSelected] = useState('');
    const [upiId, setUpiId] = useState('');
    const apps = [
        { id: 'gpay', name: 'GPay', color: 'bg-white border-gray-200', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/120px-Google_Pay_Logo.svg.png' },
        { id: 'phonepe', name: 'PhonePe', color: 'bg-white border-gray-200', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.png/240px-PhonePe_Logo.png' },
        { id: 'paytm', name: 'Paytm', color: 'bg-white border-gray-200', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/240px-Paytm_Logo_%28standalone%29.svg.png' },
    ];
    const canPay = selected || upiId.includes('@');
    return (
        <div className="space-y-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Choose App</p>
            <div className="grid grid-cols-3 gap-2">
                {apps.map(app => (
                    <button key={app.id} onClick={() => { setSelected(app.id); setUpiId(''); }}
                        className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all ${selected === app.id ? 'border-black bg-gray-50 scale-105 shadow-md' : 'border-gray-100 bg-gray-50'}`}>
                        <img src={app.img} className="h-8 object-contain" alt={app.name} />
                        <span className="text-[10px] font-bold text-gray-600">{app.name}</span>
                    </button>
                ))}
            </div>
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">or</span>
                <input
                    value={upiId} onChange={e => { setUpiId(e.target.value); setSelected(''); }}
                    placeholder="Enter UPI ID  (e.g. name@upi)"
                    className="w-full border border-gray-200 rounded-2xl pl-10 pr-4 py-3.5 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                />
                {upiId.includes('@') && <i className="ri-check-line absolute right-4 top-1/2 -translate-y-1/2 text-green-500"></i>}
            </div>
            <button onClick={onPay} disabled={!canPay}
                className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg ${canPay ? 'bg-purple-600 text-white active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                Pay ₹{amount} via UPI
            </button>
        </div>
    );
};

// ─── Card Form ────────────────────────────────────────────────────────────────
const CardForm = ({ amount, onPay }) => {
    const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const fmt4 = v => v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    const fmtExp = v => v.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    const valid = card.number.length === 19 && card.name.trim() && card.expiry.length === 5 && card.cvv.length >= 3;
    return (
        <div className="space-y-3">
            <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Card Number</label>
                <div className="relative">
                    <input value={card.number} onChange={e => setCard({...card, number: fmt4(e.target.value)})}
                        placeholder="0000  0000  0000  0000" maxLength={19}
                        className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-mono focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 pr-12" />
                    <i className="ri-bank-card-line absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 text-xl"></i>
                </div>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Name on Card</label>
                <input value={card.name} onChange={e => setCard({...card, name: e.target.value})}
                    placeholder="Full Name"
                    className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50" />
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Expiry</label>
                    <input value={card.expiry} onChange={e => setCard({...card, expiry: fmtExp(e.target.value)})}
                        placeholder="MM / YY" maxLength={5}
                        className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50" />
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">CVV</label>
                    <input value={card.cvv} onChange={e => setCard({...card, cvv: e.target.value.replace(/\D/g,'').slice(0,4)})}
                        placeholder="•••" type="password" maxLength={4}
                        className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50" />
                </div>
            </div>
            <button onClick={onPay} disabled={!valid}
                className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg mt-1 ${valid ? 'bg-blue-600 text-white active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                Pay ₹{amount} Securely
            </button>
            <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1">
                <i className="ri-lock-line text-green-500"></i> 256-bit SSL Encrypted
            </p>
        </div>
    );
};

// ─── Payment Panel (slide-up sheet) ──────────────────────────────────────────
const PaymentSheet = ({ amount, selectedMethod, onClose, onSuccess }) => {
    const [step, setStep] = useState('form');      // form | processing | success
    const [method, setMethod] = useState(selectedMethod || 'cash');
    const [txnId] = useState('TXN' + Math.random().toString(36).substr(2,9).toUpperCase());

    const handlePay = () => {
        setStep('processing');
        setTimeout(() => setStep('success'), 2500);
    };

    if (step === 'success') {
        return <PaymentSuccess amount={amount} method={method} txnId={txnId} onDone={onSuccess} />;
    }
    if (step === 'processing') return <Processing />;

    return (
        <div className="fixed inset-0 z-[1000] flex items-end bg-black/50 backdrop-blur-sm">
            <div className="bg-white w-full rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
                {/* Handle */}
                <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 bg-gray-200 rounded-full"></div>
                </div>
                {/* Header */}
                <div className="flex items-center justify-between px-6 pt-2 pb-4 border-b border-gray-100">
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">Total Due</p>
                        <h2 className="text-3xl font-black text-gray-900">₹{amount}</h2>
                    </div>
                    <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition">
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>

                <div className="px-6 py-5">
                    {/* Method Tabs */}
                    <div className="flex bg-gray-100 rounded-2xl p-1 mb-5 gap-1">
                        {[
                            { id: 'cash',  label: 'Cash',  icon: 'ri-money-rupee-circle-line' },
                            { id: 'upi',   label: 'UPI',   icon: 'ri-qr-code-line' },
                            { id: 'card',  label: 'Card',  icon: 'ri-bank-card-line' },
                        ].map(t => (
                            <button key={t.id} onClick={() => setMethod(t.id)}
                                className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-xl text-xs font-bold transition-all ${method === t.id ? 'bg-white shadow text-black' : 'text-gray-500'}`}>
                                <i className={`${t.icon} text-lg`}></i>
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {/* Form based on method */}
                    {method === 'cash' && <CashForm amount={amount} onPay={handlePay} />}
                    {method === 'upi'  && <UpiForm  amount={amount} onPay={handlePay} />}
                    {method === 'card' && <CardForm amount={amount} onPay={handlePay} />}

                    <div className="flex items-center justify-center gap-1.5 mt-5">
                        <i className="ri-lock-line text-green-500 text-sm"></i>
                        <span className="text-xs text-gray-400">Secured by </span>
                        <span className="text-xs font-bold text-[#072654]">Razorpay</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ─── Main Riding Page ─────────────────────────────────────────────────────────
const Riding = () => {
    const location = useLocation()
    const { ride } = location.state || {}
    const { socket } = useContext(SocketContext)
    const navigate = useNavigate()
    const [showPayment, setShowPayment] = useState(false)
    const [selectedMethod, setSelectedMethod] = useState(null) // null = not chosen yet

    useEffect(() => {
        const handleRideEnded = () => {
            // Keep the payment sheet under the user's control. The event is
            // still subscribed to so a completed ride can be handled later.
        }

        socket.on('ride-ended', handleRideEnded)
        return () => socket.off('ride-ended', handleRideEnded)
    }, [socket])

    const handlePaymentSuccess = () => {
        setShowPayment(false);
        navigate('/home');
    };

    // Step 1: select method inline  Step 2: open PaymentSheet
    const methods = [
        { id: 'cash', label: 'Cash',  icon: 'ri-money-rupee-circle-line', sub: 'Pay driver directly' },
        { id: 'upi',  label: 'UPI',   icon: 'ri-qr-code-line',         sub: 'GPay · PhonePe · Paytm' },
        { id: 'card', label: 'Card',  icon: 'ri-bank-card-line',        sub: 'Credit · Debit · ATM' },
    ];

    return (
        <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
            {/* Home icon */}
            <Link to="/home" className="fixed right-3 top-3 z-[600] w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center">
                <i className="ri-home-5-line text-lg text-gray-700"></i>
            </Link>

            {/* Map half */}
            <div className="flex-1 min-h-0">
                <LiveTracking pickup={ride?.pickup} destination={ride?.destination} />
            </div>

            {/* Bottom card */}
            <div className="bg-white rounded-t-3xl shadow-2xl px-5 pt-5 pb-6 flex flex-col gap-4" style={{minHeight: '46%'}}>
                {/* Driver info */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-2xl overflow-hidden">
                            <img src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg" className="w-full h-full object-cover" alt="driver" />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900 capitalize">{ride?.captain?.fullname?.firstname || 'Your Driver'}</h2>
                            <p className="text-xs text-gray-500">Vehicle: {ride?.captain?.vehicle?.plate || 'UP 16 AA 0000'}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-gray-400">Fare</p>
                        <p className="text-2xl font-black text-gray-900">₹{ride?.fare || '0'}</p>
                    </div>
                </div>

                {/* Destination */}
                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3">
                    <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <i className="ri-map-pin-2-fill text-red-500"></i>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400">Destination</p>
                        <p className="text-sm font-semibold text-gray-800 line-clamp-1">{ride?.destination || 'Your Drop Location'}</p>
                    </div>
                </div>

                {/* Payment method selector (appears AFTER ride, BEFORE payment sheet) */}
                {!showPayment && (
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Select Payment Method</p>
                        <div className="space-y-2">
                            {methods.map(m => (
                                <button key={m.id} onClick={() => setSelectedMethod(m.id)}
                                    className={`w-full flex items-center gap-4 p-3.5 rounded-2xl border-2 transition-all text-left ${selectedMethod === m.id ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedMethod === m.id ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}>
                                        <i className={`${m.icon} text-lg`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900 text-sm">{m.label}</p>
                                        <p className="text-xs text-gray-400">{m.sub}</p>
                                    </div>
                                    {selectedMethod === m.id && (
                                        <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center">
                                            <i className="ri-check-line text-white text-xs"></i>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => { if (selectedMethod) setShowPayment(true); }}
                            disabled={!selectedMethod}
                            className={`w-full mt-4 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg ${selectedMethod ? 'bg-black text-white active:scale-95' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                            Confirm &amp; Pay ₹{ride?.fare || '0'}
                        </button>
                    </div>
                )}
            </div>

            {/* Payment Sheet Overlay */}
            {showPayment && (
                <PaymentSheet
                    amount={ride?.fare || '0'}
                    selectedMethod={selectedMethod}
                    onClose={() => setShowPayment(false)}
                    onSuccess={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

export default Riding;
