import React, { useMemo } from 'react'

// ── Vehicle SVGs (inline, always renders) ────────────────────────
const VEHICLES = {
    car_ac: {
        label: 'Car AC',
        svg: (
            <svg viewBox="0 0 80 40" className="w-20 h-12" fill="none">
                <rect x="4" y="16" width="72" height="18" rx="4" fill="#1e3a5f"/>
                <rect x="14" y="7" width="46" height="15" rx="3" fill="#2563eb"/>
                <rect x="18" y="9" width="18" height="9" rx="1.5" fill="#bfdbfe"/>
                <rect x="39" y="9" width="16" height="9" rx="1.5" fill="#bfdbfe"/>
                <circle cx="17" cy="34" r="5" fill="#111"/><circle cx="17" cy="34" r="2.5" fill="#6b7280"/>
                <circle cx="63" cy="34" r="5" fill="#111"/><circle cx="63" cy="34" r="2.5" fill="#6b7280"/>
                <text x="8" y="27" fontSize="5" fill="#60a5fa" fontWeight="bold">AC</text>
            </svg>
        )
    },
    car_nonac: {
        label: 'Car Non-AC',
        svg: (
            <svg viewBox="0 0 80 40" className="w-20 h-12" fill="none">
                <rect x="4" y="16" width="72" height="18" rx="4" fill="#374151"/>
                <rect x="14" y="7" width="46" height="15" rx="3" fill="#6b7280"/>
                <rect x="18" y="9" width="18" height="9" rx="1.5" fill="#d1d5db"/>
                <rect x="39" y="9" width="16" height="9" rx="1.5" fill="#d1d5db"/>
                <circle cx="17" cy="34" r="5" fill="#111"/><circle cx="17" cy="34" r="2.5" fill="#9ca3af"/>
                <circle cx="63" cy="34" r="5" fill="#111"/><circle cx="63" cy="34" r="2.5" fill="#9ca3af"/>
            </svg>
        )
    },
    car: {
        label: 'Car',
        svg: (
            <svg viewBox="0 0 80 40" className="w-20 h-12" fill="none">
                <rect x="4" y="16" width="72" height="18" rx="4" fill="#374151"/>
                <rect x="14" y="7" width="46" height="15" rx="3" fill="#6b7280"/>
                <rect x="18" y="9" width="18" height="9" rx="1.5" fill="#d1d5db"/>
                <rect x="39" y="9" width="16" height="9" rx="1.5" fill="#d1d5db"/>
                <circle cx="17" cy="34" r="5" fill="#111"/><circle cx="17" cy="34" r="2.5" fill="#9ca3af"/>
                <circle cx="63" cy="34" r="5" fill="#111"/><circle cx="63" cy="34" r="2.5" fill="#9ca3af"/>
            </svg>
        )
    },
    moto_lite: {
        label: 'Bike Lite',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <circle cx="18" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
                <circle cx="18" cy="33" r="4" fill="#f97316"/>
                <circle cx="62" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
                <circle cx="62" cy="33" r="4" fill="#f97316"/>
                <rect x="22" y="24" width="30" height="6" rx="3" fill="#f97316"/>
                <rect x="30" y="14" width="14" height="10" rx="3" fill="#fbbf24"/>
                <rect x="14" y="22" width="6" height="8" rx="2" fill="#9a3412"/>
            </svg>
        )
    },
    moto_heavy: {
        label: 'Bike Heavy',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <circle cx="16" cy="34" r="10" stroke="#dc2626" strokeWidth="3.5" fill="none"/>
                <circle cx="16" cy="34" r="4" fill="#dc2626"/>
                <circle cx="64" cy="34" r="10" stroke="#dc2626" strokeWidth="3.5" fill="none"/>
                <circle cx="64" cy="34" r="4" fill="#dc2626"/>
                <rect x="20" y="23" width="34" height="8" rx="3" fill="#dc2626"/>
                <rect x="28" y="12" width="18" height="12" rx="3" fill="#7f1d1d"/>
                <rect x="12" y="21" width="8" height="10" rx="2" fill="#991b1b"/>
            </svg>
        )
    },
    moto: {
        label: 'Moto',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <circle cx="18" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
                <circle cx="18" cy="33" r="4" fill="#f97316"/>
                <circle cx="62" cy="33" r="10" stroke="#f97316" strokeWidth="3" fill="none"/>
                <circle cx="62" cy="33" r="4" fill="#f97316"/>
                <rect x="22" y="24" width="30" height="6" rx="3" fill="#f97316"/>
                <rect x="30" y="14" width="14" height="10" rx="3" fill="#fbbf24"/>
            </svg>
        )
    },
    erickshaw: {
        label: 'E-Rickshaw',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <rect x="6" y="14" width="60" height="24" rx="5" fill="#16a34a"/>
                <rect x="14" y="6" width="36" height="14" rx="3" fill="#22c55e"/>
                <rect x="18" y="8" width="14" height="8" rx="1.5" fill="#bbf7d0"/>
                <rect x="34" y="8" width="12" height="8" rx="1.5" fill="#bbf7d0"/>
                <circle cx="16" cy="36" r="6" fill="#111"/><circle cx="16" cy="36" r="2.5" fill="#6b7280"/>
                <circle cx="58" cy="36" r="6" fill="#111"/><circle cx="58" cy="36" r="2.5" fill="#6b7280"/>
                <text x="60" y="26" fontSize="7" fill="#86efac" fontWeight="bold">⚡</text>
            </svg>
        )
    },
    auto: {
        label: 'Auto',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <rect x="8" y="16" width="58" height="22" rx="5" fill="#f59e0b"/>
                <rect x="16" y="8" width="36" height="14" rx="3" fill="#fbbf24"/>
                <rect x="20" y="10" width="14" height="8" rx="1.5" fill="#fef9c3"/>
                <rect x="36" y="10" width="12" height="8" rx="1.5" fill="#fef9c3"/>
                <circle cx="18" cy="37" r="5" fill="#111"/><circle cx="18" cy="37" r="2" fill="#6b7280"/>
                <circle cx="58" cy="37" r="5" fill="#111"/><circle cx="58" cy="37" r="2" fill="#6b7280"/>
            </svg>
        )
    },
    parcel: {
        label: 'Parcel',
        svg: (
            <svg viewBox="0 0 80 45" className="w-20 h-12" fill="none">
                <rect x="4" y="15" width="66" height="22" rx="4" fill="#6d28d9"/>
                <rect x="20" y="8" width="28" height="14" rx="3" fill="#8b5cf6"/>
                <rect x="30" y="7" width="8" height="4" rx="1" fill="#fbbf24"/>
                <line x1="34" y1="7" x2="34" y2="21" stroke="#f59e0b" strokeWidth="1.5"/>
                <circle cx="16" cy="36" r="5" fill="#111"/><circle cx="16" cy="36" r="2" fill="#9ca3af"/>
                <circle cx="58" cy="36" r="5" fill="#111"/><circle cx="58" cy="36" r="2" fill="#9ca3af"/>
            </svg>
        )
    },
};

// ── Driver Pool with unique color & initials ──────────────────────
const DRIVER_POOL = [
    { name: 'Arjun Sharma',    initials: 'AS', bg: ['#667eea','#764ba2'], rating: 4.8, plate: 'RJ 14 AB 1234' },
    { name: 'Rohit Verma',     initials: 'RV', bg: ['#f093fb','#f5576c'], rating: 4.6, plate: 'UP 32 CD 5678' },
    { name: 'Vikram Singh',    initials: 'VS', bg: ['#4facfe','#00f2fe'], rating: 4.9, plate: 'HR 26 EF 9012' },
    { name: 'Suresh Yadav',    initials: 'SY', bg: ['#43e97b','#38f9d7'], rating: 4.5, plate: 'MH 12 GH 3456' },
    { name: 'Manish Gupta',    initials: 'MG', bg: ['#fa709a','#fee140'], rating: 4.7, plate: 'DL 01 IJ 7890' },
    { name: 'Deepak Patel',    initials: 'DP', bg: ['#a18cd1','#fbc2eb'], rating: 4.8, plate: 'GJ 05 KL 2345' },
    { name: 'Rahul Chauhan',   initials: 'RC', bg: ['#ffecd2','#fcb69f'], rating: 4.4, plate: 'PB 08 MN 6789' },
    { name: 'Amit Rajput',     initials: 'AR', bg: ['#ff9a9e','#fecfef'], rating: 4.6, plate: 'RJ 45 OP 1122' },
    { name: 'Nitin Bhardwaj',  initials: 'NB', bg: ['#a1c4fd','#c2e9fb'], rating: 4.7, plate: 'UP 80 QR 3344' },
    { name: 'Sanjay Meena',    initials: 'SM', bg: ['#fd7743','#fda085'], rating: 4.5, plate: 'HR 55 ST 5566' },
    { name: 'Pankaj Tiwari',   initials: 'PT', bg: ['#30cfd0','#330867'], rating: 4.9, plate: 'MP 09 UV 7788' },
    { name: 'Gaurav Joshi',    initials: 'GJ', bg: ['#f6d365','#fda085'], rating: 4.6, plate: 'RJ 19 WX 9900' },
    { name: 'Hemant Soni',     initials: 'HS', bg: ['#89f7fe','#66a6ff'], rating: 4.8, plate: 'DL 07 YZ 1357' },
    { name: 'Yash Agarwal',    initials: 'YA', bg: ['#fddb92','#d1fdff'], rating: 4.7, plate: 'MH 43 AA 2468' },
    { name: 'Kuldeep Rawat',   initials: 'KR', bg: ['#96fbc4','#f9f586'], rating: 4.5, plate: 'UP 15 BB 1324' },
];

function pickRandom(arr) {
    // Use sessionStorage so same driver shows throughout the session
    const stored = sessionStorage.getItem('rideDriverIdx');
    if (stored !== null) return arr[parseInt(stored)];
    const idx = Math.floor(Math.random() * arr.length);
    sessionStorage.setItem('rideDriverIdx', idx);
    return arr[idx];
}

// ── Inline Avatar — always renders, no external dependency ────────
const DriverAvatar = ({ driver, size = 84 }) => {
    const [c1, c2] = driver.bg;
    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '4px solid white',
                boxShadow: `0 8px 24px ${c1}55`,
                flexShrink: 0,
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Face illustration using SVG */}
            <svg viewBox="0 0 100 100" width={size - 8} height={size - 8}>
                {/* Face */}
                <circle cx="50" cy="42" r="28" fill="rgba(255,255,255,0.25)" />
                {/* Initials */}
                <text
                    x="50" y="52"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontFamily="'Arial Rounded MT Bold', Arial, sans-serif"
                    fontWeight="900"
                    fontSize="26"
                    letterSpacing="1"
                >
                    {driver.initials}
                </text>
                {/* Bottom body hint */}
                <ellipse cx="50" cy="95" rx="28" ry="16" fill="rgba(255,255,255,0.15)" />
            </svg>
        </div>
    );
};

// ── LookingForDriver ──────────────────────────────────────────────
const LookingForDriver = (props) => {
    const driver = useMemo(() => pickRandom(DRIVER_POOL), []);

    return (
        <div className="pb-2">
            <h5
                className='p-1 text-center w-[93%] absolute top-0'
                onClick={() => {
                    sessionStorage.removeItem('rideDriverIdx');
                    props.setVehicleFound(false);
                }}
            >
                <i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i>
            </h5>

            <h3 className='text-2xl font-bold mb-5'>Looking for a Driver</h3>

            {/* Driver info card */}
            <div className='flex items-center gap-4 bg-gray-50 rounded-2xl p-4 mb-5 border border-gray-100'>
                {/* Pulsing avatar wrapper */}
                <div className="relative flex-shrink-0">
                    <div
                        className="absolute inset-0 rounded-full animate-ping opacity-20"
                        style={{
                            background: `linear-gradient(135deg, ${driver.bg[0]}, ${driver.bg[1]})`,
                            transform: 'scale(1.2)'
                        }}
                    ></div>
                    <DriverAvatar driver={driver} size={76} />
                </div>

                <div className="flex-1 min-w-0">
                    <p className="font-black text-gray-900 text-base">{driver.name}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                        <i className="ri-star-fill text-yellow-400 text-xs"></i>
                        <span className="text-xs font-bold text-gray-700">{driver.rating}</span>
                        <span className="text-xs text-gray-400">· Expert Driver</span>
                    </div>
                    {/* Vehicle Number Plate */}
                    <div className="flex items-center gap-1.5 mt-1.5">
                        <div className="flex items-center gap-1 bg-yellow-400 border-2 border-black rounded px-2 py-0.5">
                            <span className="text-[11px] font-black text-black tracking-widest font-mono">{driver.plate}</span>
                        </div>
                    </div>
                    {/* Searching indicator */}
                    <div className="flex items-center gap-1 mt-1.5">
                        <span className="text-xs text-gray-500">Searching nearby</span>
                        <span className="flex gap-0.5 ml-1">
                            {[0,150,300].map(delay => (
                                <span
                                    key={delay}
                                    className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce"
                                    style={{ animationDelay: `${delay}ms` }}
                                ></span>
                            ))}
                        </span>
                    </div>
                </div>

                {/* Driver badge */}
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                        <i className="ri-steering-2-line text-white text-lg"></i>
                    </div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase">Driver</span>
                </div>
            </div>

            {/* Vehicle display — shows the selected vehicle */}
            {(() => {
                const v = VEHICLES[props.vehicleType] || VEHICLES['car'];
                return (
                    <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3 mb-4 border border-gray-100">
                        <div className="flex items-center justify-center w-24 h-14 bg-white rounded-xl shadow-sm border border-gray-100 p-1 flex-shrink-0">
                            {v.svg}
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Your Vehicle</p>
                            <p className="font-black text-gray-900 text-base">{v.label}</p>
                            <p className="text-xs text-gray-400">Driver is heading your way</p>
                        </div>
                    </div>
                );
            })()}

            {/* Trip details */}
            <div className='w-full bg-gray-50 rounded-2xl overflow-hidden border border-gray-100'>
                <div className='flex items-center gap-3 p-3.5 border-b border-gray-100'>
                    <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <i className="ri-map-pin-user-fill text-blue-600 text-sm"></i>
                    </div>
                    <div className="min-w-0">
                        <p className='text-[10px] text-gray-400 font-bold uppercase tracking-wide'>Pickup</p>
                        <p className='text-sm text-gray-700 truncate'>{props.pickup}</p>
                    </div>
                </div>

                <div className='flex items-center gap-3 p-3.5 border-b border-gray-100'>
                    <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <i className="ri-map-pin-2-fill text-red-500 text-sm"></i>
                    </div>
                    <div className="min-w-0">
                        <p className='text-[10px] text-gray-400 font-bold uppercase tracking-wide'>Destination</p>
                        <p className='text-sm font-semibold text-gray-900 truncate'>{props.destination}</p>
                    </div>
                </div>

                <div className='flex items-center gap-3 p-3.5'>
                    <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <i className="ri-currency-line text-green-600 text-sm"></i>
                    </div>
                    <div>
                        <p className='text-[10px] text-gray-400 font-bold uppercase tracking-wide'>Fare</p>
                        <p className='text-lg font-black text-gray-900'>₹{props.fare[props.vehicleType]}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LookingForDriver;