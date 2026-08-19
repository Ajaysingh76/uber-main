import React from 'react'

// ── Inline SVG Vehicle Illustrations ─────────────────────────────
const CarAcSvg = () => (
    <svg viewBox="0 0 80 40" className="h-10 w-16" fill="none">
        <rect x="4" y="16" width="72" height="18" rx="4" fill="#1e3a5f"/>
        <rect x="14" y="7" width="46" height="15" rx="3" fill="#2563eb"/>
        <rect x="18" y="9" width="18" height="9" rx="1.5" fill="#bfdbfe"/>
        <rect x="39" y="9" width="16" height="9" rx="1.5" fill="#bfdbfe"/>
        <circle cx="17" cy="34" r="5" fill="#111"/><circle cx="17" cy="34" r="2.5" fill="#6b7280"/>
        <circle cx="63" cy="34" r="5" fill="#111"/><circle cx="63" cy="34" r="2.5" fill="#6b7280"/>
        <text x="8" y="27" fontSize="5" fill="#60a5fa" fontWeight="bold">AC</text>
    </svg>
);
const CarNonAcSvg = () => (
    <svg viewBox="0 0 80 40" className="h-10 w-16" fill="none">
        <rect x="4" y="16" width="72" height="18" rx="4" fill="#374151"/>
        <rect x="14" y="7" width="46" height="15" rx="3" fill="#6b7280"/>
        <rect x="18" y="9" width="18" height="9" rx="1.5" fill="#d1d5db"/>
        <rect x="39" y="9" width="16" height="9" rx="1.5" fill="#d1d5db"/>
        <circle cx="17" cy="34" r="5" fill="#111"/><circle cx="17" cy="34" r="2.5" fill="#9ca3af"/>
        <circle cx="63" cy="34" r="5" fill="#111"/><circle cx="63" cy="34" r="2.5" fill="#9ca3af"/>
    </svg>
);
const MotoLiteSvg = () => (
    <svg viewBox="0 0 80 45" className="h-10 w-16" fill="none">
        <circle cx="18" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
        <circle cx="18" cy="33" r="4" fill="#f97316"/>
        <circle cx="62" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
        <circle cx="62" cy="33" r="4" fill="#f97316"/>
        <rect x="22" y="24" width="30" height="6" rx="3" fill="#f97316"/>
        <rect x="30" y="14" width="14" height="10" rx="3" fill="#fbbf24"/>
        <rect x="14" y="22" width="6" height="8" rx="2" fill="#9a3412"/>
    </svg>
);
const MotoHeavySvg = () => (
    <svg viewBox="0 0 80 45" className="h-10 w-16" fill="none">
        <circle cx="16" cy="34" r="10" stroke="#dc2626" strokeWidth="3.5" fill="none"/>
        <circle cx="16" cy="34" r="4" fill="#dc2626"/>
        <circle cx="64" cy="34" r="10" stroke="#dc2626" strokeWidth="3.5" fill="none"/>
        <circle cx="64" cy="34" r="4" fill="#dc2626"/>
        <rect x="20" y="23" width="34" height="8" rx="3" fill="#dc2626"/>
        <rect x="28" y="12" width="18" height="12" rx="3" fill="#7f1d1d"/>
        <rect x="12" y="21" width="8" height="10" rx="2" fill="#991b1b"/>
    </svg>
);
const AutoSvg = () => (
    <svg viewBox="0 0 80 45" className="h-10 w-16" fill="none">
        <rect x="8" y="16" width="58" height="22" rx="5" fill="#f59e0b"/>
        <rect x="16" y="8" width="36" height="14" rx="3" fill="#fbbf24"/>
        <rect x="20" y="10" width="14" height="8" rx="1.5" fill="#fef9c3"/>
        <rect x="36" y="10" width="12" height="8" rx="1.5" fill="#fef9c3"/>
        <circle cx="18" cy="37" r="5" fill="#111"/><circle cx="18" cy="37" r="2" fill="#6b7280"/>
        <circle cx="58" cy="37" r="5" fill="#111"/><circle cx="58" cy="37" r="2" fill="#6b7280"/>
        <text x="60" y="30" fontSize="9" fill="#111">🟡</text>
    </svg>
);
const ERikshawSvg = () => (
    <svg viewBox="0 0 80 45" className="h-10 w-16" fill="none">
        <rect x="6" y="14" width="60" height="24" rx="5" fill="#16a34a"/>
        <rect x="14" y="6" width="36" height="14" rx="3" fill="#22c55e"/>
        <rect x="18" y="8" width="14" height="8" rx="1.5" fill="#bbf7d0"/>
        <rect x="34" y="8" width="12" height="8" rx="1.5" fill="#bbf7d0"/>
        <circle cx="16" cy="36" r="6" fill="#111"/><circle cx="16" cy="36" r="2.5" fill="#6b7280"/>
        <circle cx="58" cy="36" r="6" fill="#111"/><circle cx="58" cy="36" r="2.5" fill="#6b7280"/>
        <text x="60" y="26" fontSize="7" fill="#86efac" fontWeight="bold">⚡</text>
    </svg>
);
const ParcelSvg = () => (
    <svg viewBox="0 0 80 45" className="h-10 w-16" fill="none">
        <rect x="4" y="15" width="66" height="22" rx="4" fill="#6d28d9"/>
        <rect x="20" y="8" width="28" height="14" rx="3" fill="#8b5cf6"/>
        <rect x="30" y="7" width="8" height="4" rx="1" fill="#fbbf24"/>
        <rect x="30" y="8" width="8" height="12" fill="#fbbf24" opacity="0.3"/>
        <line x1="34" y1="7" x2="34" y2="21" stroke="#f59e0b" strokeWidth="1.5"/>
        <circle cx="16" cy="36" r="5" fill="#111"/><circle cx="16" cy="36" r="2" fill="#9ca3af"/>
        <circle cx="58" cy="36" r="5" fill="#111"/><circle cx="58" cy="36" r="2" fill="#9ca3af"/>
        <text x="52" y="28" fontSize="10" fill="white">📦</text>
    </svg>
);

// ── Vehicle Data ──────────────────────────────────────────────────
const vehicles = [
    {
        type: 'car_ac',
        Icon: CarAcSvg,
        name: 'Car AC',
        capacity: 4,
        eta: '2 mins',
        desc: 'Air-conditioned comfort ride',
        badge: { text: 'AC', color: 'bg-blue-100 text-blue-700' }
    },
    {
        type: 'car_nonac',
        Icon: CarNonAcSvg,
        name: 'Car Non-AC',
        capacity: 4,
        eta: '3 mins',
        desc: 'Affordable non-AC car ride',
        badge: null
    },
    {
        type: 'moto_lite',
        Icon: MotoLiteSvg,
        name: 'Bike Lite',
        capacity: 1,
        eta: '2 mins',
        desc: 'Quick lightweight motorcycle',
        badge: { text: '⚡ Fast', color: 'bg-orange-100 text-orange-600' }
    },
    {
        type: 'moto_heavy',
        Icon: MotoHeavySvg,
        name: 'Bike Heavy',
        capacity: 1,
        eta: '4 mins',
        desc: 'Heavy motorcycle for long trips',
        badge: null
    },
    {
        type: 'erickshaw',
        Icon: ERikshawSvg,
        name: 'E-Rickshaw',
        capacity: 3,
        eta: '5 mins',
        desc: 'Eco-friendly electric rickshaw',
        badge: { text: '🌿 Eco', color: 'bg-green-100 text-green-700' }
    },
    {
        type: 'auto',
        Icon: AutoSvg,
        name: 'Auto',
        capacity: 3,
        eta: '3 mins',
        desc: 'Affordable auto-rickshaw ride',
        badge: null
    },
    {
        type: 'parcel',
        Icon: ParcelSvg,
        name: 'Parcel',
        capacity: null,
        eta: '4 mins',
        desc: 'Send packages & parcels fast',
        badge: { text: '📦 Delivery', color: 'bg-purple-100 text-purple-700' }
    },
];

// ── VehiclePanel Component ────────────────────────────────────────
const VehiclePanel = (props) => {
    return (
        <div>
            <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => props.setVehiclePanel(false)}>
                <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
            </h5>
            <h3 className='text-2xl font-bold mb-4'>Choose a Vehicle</h3>

            <div className="space-y-2">
                {vehicles.map(v => (
                    <div
                        key={v.type}
                        onClick={() => {
                            props.setVehiclePanel(false);
                            props.setConfirmRidePanel(true);
                            props.selectVehicle(v.type);
                        }}
                        className='flex border-2 border-gray-100 active:border-black hover:border-gray-300 mb-2 rounded-2xl w-full p-3 items-center justify-between cursor-pointer transition-all hover:shadow-sm'
                    >
                        {/* Vehicle SVG */}
                        <div className="flex-shrink-0 w-16 flex items-center justify-center">
                            <v.Icon />
                        </div>

                        {/* Info */}
                        <div className='flex-1 ml-3'>
                            <div className='flex items-center gap-2'>
                                <h4 className='font-bold text-sm text-gray-900'>{v.name}</h4>
                                {v.badge && (
                                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${v.badge.color}`}>{v.badge.text}</span>
                                )}
                                {v.capacity && (
                                    <span className='text-xs text-gray-400 flex items-center gap-0.5'>
                                        <i className="ri-user-3-fill text-[10px]"></i>{v.capacity}
                                    </span>
                                )}
                            </div>
                            <h5 className='text-xs text-gray-500'>{v.eta}</h5>
                            <p className='text-[10px] text-gray-400'>{v.desc}</p>
                        </div>

                        {/* Price */}
                        <h2 className='text-base font-black text-gray-900 ml-2 flex-shrink-0'>
                            ₹{props.fare[v.type] || '—'}
                        </h2>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VehiclePanel;
