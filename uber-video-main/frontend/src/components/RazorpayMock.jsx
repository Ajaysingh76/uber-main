import React, { useState } from 'react';

// -----------------------------------------------
// PAYMENT SUCCESS FULL SCREEN
// -----------------------------------------------
const SuccessScreen = ({ amount, method, txnId, onDone }) => (
    <div className="fixed inset-0 z-[2000] bg-white flex flex-col items-center justify-center px-6">
        {/* Animated green circle with checkmark */}
        <div className="relative mb-8">
            <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-200 animate-bounce-once">
                <i className="ri-check-line text-7xl text-white"></i>
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-100 border-4 border-white rounded-full flex items-center justify-center">
                <i className="ri-shield-check-line text-green-600 text-lg"></i>
            </div>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Payment Successful!</h1>
        <p className="text-gray-500 text-sm mb-8 text-center">Your ride payment has been received.</p>

        {/* Receipt Card */}
        <div className="w-full max-w-sm bg-gray-50 rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 space-y-4">
            <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Amount Paid</span>
                <span className="text-2xl font-black text-green-600">₹{amount}</span>
            </div>
            <div className="border-t border-dashed border-gray-200"></div>
            <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Payment Method</span>
                <span className="font-semibold text-gray-800 capitalize flex items-center gap-2">
                    {method === 'upi' && <i className="ri-qr-code-line text-purple-600"></i>}
                    {method === 'card' && <i className="ri-bank-card-line text-blue-600"></i>}
                    {method === 'cash' && <i className="ri-money-rupee-circle-line text-green-600"></i>}
                    {method?.toUpperCase()}
                </span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Transaction ID</span>
                <span className="font-mono text-xs text-gray-600 bg-gray-200 px-2 py-1 rounded">{txnId}</span>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Status</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Confirmed</span>
            </div>
        </div>

        <button onClick={onDone} className="w-full max-w-sm bg-black text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-gray-900 transition-all">
            Back to Home
        </button>

        <p className="text-xs text-gray-400 mt-4">Secured by <span className="font-semibold">Razorpay</span></p>
    </div>
);

// -----------------------------------------------
// PROCESSING SCREEN
// -----------------------------------------------
const ProcessingScreen = () => (
    <div className="py-14 text-center flex flex-col items-center justify-center">
        <div className="relative mb-5">
            <div className="w-20 h-20 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <i className="ri-secure-payment-line text-blue-500 text-2xl"></i>
            </div>
        </div>
        <h3 className="text-xl font-bold text-gray-800">Processing...</h3>
        <p className="text-sm text-gray-400 mt-2 max-w-[200px]">Please wait, do not close or refresh this page.</p>
    </div>
);

// -----------------------------------------------
// CASH PAYMENT FLOW
// -----------------------------------------------
const CashFlow = ({ onPay }) => (
    <div className="space-y-5">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3 items-start">
            <i className="ri-information-line text-yellow-500 text-xl mt-0.5"></i>
            <p className="text-sm text-yellow-800">Please keep exact change ready. Pay <strong>cash</strong> directly to your driver after reaching the destination.</p>
        </div>
        <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <i className="ri-user-line text-gray-400 text-xl"></i>
            <div>
                <p className="text-xs text-gray-400">Pay to Driver</p>
                <p className="font-semibold text-gray-800">Your Assigned Captain</p>
            </div>
        </div>
        <button onClick={onPay} className="w-full bg-black text-white py-4 rounded-xl font-bold text-base uppercase tracking-widest shadow-lg hover:bg-gray-800 transition-all">
            Confirm Cash Payment
        </button>
    </div>
);

// -----------------------------------------------
// UPI FLOW
// -----------------------------------------------
const UpiFlow = ({ amount, onPay }) => {
    const [upiId, setUpiId] = useState('');
    const [upiApp, setUpiApp] = useState('');
    const apps = [
        { name: 'GPay', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/120px-Google_Pay_Logo.svg.png' },
        { name: 'PhonePe', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.png/240px-PhonePe_Logo.png' },
        { name: 'Paytm', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/240px-Paytm_Logo_%28standalone%29.svg.png' },
    ];
    return (
        <div className="space-y-4">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Choose UPI App</p>
            <div className="grid grid-cols-3 gap-2">
                {apps.map(app => (
                    <button key={app.name} onClick={() => setUpiApp(app.name)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${upiApp === app.name ? 'border-purple-600 bg-purple-50' : 'border-gray-100 bg-gray-50'}`}>
                        <img src={app.icon} className="h-8 object-contain" alt={app.name} />
                        <span className="text-[10px] font-bold text-gray-600">{app.name}</span>
                    </button>
                ))}
            </div>

            <div className="relative">
                <input 
                    value={upiId} onChange={e => setUpiId(e.target.value)}
                    placeholder="Or enter UPI ID (e.g. name@upi)"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 pr-10"
                />
                {upiId && <i className="ri-check-line absolute right-3 top-1/2 -translate-y-1/2 text-green-500"></i>}
            </div>

            <button 
                onClick={onPay} 
                disabled={!upiApp && !upiId}
                className={`w-full py-4 rounded-xl font-bold text-base uppercase tracking-widest transition-all shadow-lg ${upiApp || upiId ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
                Pay ₹{amount} via UPI
            </button>
        </div>
    );
};

// -----------------------------------------------
// CARD FLOW
// -----------------------------------------------
const CardFlow = ({ amount, onPay }) => {
    const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
    const formatCard = (val) => val.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    const formatExpiry = (val) => val.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
    const isValid = card.number.length === 19 && card.name && card.expiry.length === 5 && card.cvv.length >= 3;

    return (
        <div className="space-y-3">
            <div className="space-y-3">
                <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">Card Number</label>
                    <div className="relative">
                        <input 
                            value={card.number}
                            onChange={e => setCard({...card, number: formatCard(e.target.value)})}
                            placeholder="0000 0000 0000 0000"
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            maxLength={19}
                        />
                        <i className="ri-bank-card-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 text-xl"></i>
                    </div>
                </div>
                <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">Cardholder Name</label>
                    <input 
                        value={card.name} onChange={e => setCard({...card, name: e.target.value})}
                        placeholder="Name on Card"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">Expiry</label>
                        <input 
                            value={card.expiry} onChange={e => setCard({...card, expiry: formatExpiry(e.target.value)})}
                            placeholder="MM/YY" maxLength={5}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider block mb-1">CVV</label>
                        <input 
                            value={card.cvv} onChange={e => setCard({...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4)})}
                            placeholder="•••" type="password" maxLength={4}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>
            </div>

            <button 
                onClick={onPay} disabled={!isValid}
                className={`w-full py-4 rounded-xl font-bold text-base uppercase tracking-widest transition-all shadow-lg ${isValid ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
                Pay ₹{amount} Securely
            </button>
            <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1 mt-1">
                <i className="ri-lock-line text-green-500"></i> 256-bit SSL Encrypted
            </p>
        </div>
    );
};

// -----------------------------------------------
// MAIN PAYMENT MODAL
// -----------------------------------------------
const RazorpayMock = ({ amount, paymentMethod: initialMethod = 'cash', onSuccess, onClose }) => {
    const [step, setStep] = useState('select');  // select | form | processing | success
    const [method, setMethod] = useState(initialMethod);
    const [txnId] = useState(() => 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase());

    const handlePay = () => {
        setStep('processing');
        setTimeout(() => {
            setStep('success');
        }, 2500);
    };

    if (step === 'success') {
        return <SuccessScreen amount={amount} method={method} txnId={txnId} onDone={onSuccess} />;
    }

    return (
        <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl relative" style={{maxHeight: '90vh', overflowY: 'auto'}}>
                {/* Header */}
                <div className="bg-[#0f172a] px-6 pt-6 pb-5 rounded-t-3xl sm:rounded-t-3xl sticky top-0 z-10">
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Secured Payment</p>
                            <h3 className="text-white text-xl font-bold">Pay to Driver</h3>
                        </div>
                        {step === 'select' || step === 'form' ? (
                            <button onClick={onClose} className="text-gray-500 hover:text-white transition mt-1">
                                <i className="ri-close-line text-2xl"></i>
                            </button>
                        ) : null}
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-white">₹{amount}</span>
                        <span className="text-gray-400 text-sm ml-1">Total Amount</span>
                    </div>
                </div>

                <div className="p-6">
                    {step === 'processing' && <ProcessingScreen />}

                    {(step === 'select' || step === 'form') && (
                        <>
                            {/* Tab switcher */}
                            <div className="flex bg-gray-100 rounded-xl p-1 mb-5 gap-1">
                                {[
                                    { id: 'cash', label: 'Cash', icon: 'ri-money-rupee-circle-line' },
                                    { id: 'upi', label: 'UPI', icon: 'ri-qr-code-line' },
                                    { id: 'card', label: 'Card', icon: 'ri-bank-card-line' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => { setMethod(tab.id); setStep('form'); }}
                                        className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg text-xs font-bold transition-all ${
                                            method === tab.id && step === 'form'
                                                ? 'bg-white shadow text-black' 
                                                : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        <i className={`${tab.icon} text-lg`}></i>
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Payment form based on method */}
                            {(step === 'select' || method === 'cash') && step !== 'form' && (
                                <CashFlow onPay={handlePay} />
                            )}
                            {step === 'form' && method === 'cash' && <CashFlow onPay={handlePay} />}
                            {step === 'form' && method === 'upi' && <UpiFlow amount={amount} onPay={handlePay} />}
                            {step === 'form' && method === 'card' && <CardFlow amount={amount} onPay={handlePay} />}
                        </>
                    )}

                    {/* Footer */}
                    {step !== 'processing' && (
                        <div className="flex items-center justify-center gap-2 mt-5 text-gray-400">
                            <i className="ri-lock-line text-green-500"></i>
                            <span className="text-xs">Secured by </span>
                            <span className="text-xs font-bold text-[#072654]">Razorpay</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RazorpayMock;
