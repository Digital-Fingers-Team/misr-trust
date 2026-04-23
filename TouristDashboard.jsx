import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import jsQR from "jsqr";

const TouristDashboard = () => {
    const { user, verifyGuide, allBookings, allPlaces, acceptBooking, rejectBooking } = useAuth();
    const [showScanner, setShowScanner] = useState(false);
    const [acceptingId, setAcceptingId] = useState(null);
    const [phoneInput, setPhoneInput] = useState("");
    
    // Scanner States: 'idle', 'scanning', 'success', 'error'
    const [scanState, setScanState] = useState('idle');
    const [scanResult, setScanResult] = useState(null);
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);

    const guideRequests = allBookings ? allBookings.filter(b => b.guideId === user?.id && b.status === 'pending') : [];

    
    // Fetch top 3 verified places with high trust scores
    const verifiedPlaces = allPlaces
        .filter(place => parseFloat(place.trustScore) > 95)
        .slice(0, 3);

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setScanState('scanning');
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = canvasRef.current;
                const context = canvas.getContext("2d", { willReadFrequently: true });
                
                canvas.width = img.width;
                canvas.height = img.height;
                context.drawImage(img, 0, 0, img.width, img.height);
                
                const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                
                const code = jsQR(imageData.data, imageData.width, imageData.height, {
                    inversionAttempts: "dontInvert",
                });
                
                setTimeout(() => {
                    verifyEngine(code);
                }, 1500);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    const verifyEngine = (qrCode) => {
        if (qrCode) {
            const decodedText = qrCode.data;
            const matchedPlace = allPlaces.find(p => decodedText.includes(p.name));
            
            if (matchedPlace) {
                setScanResult({
                    status: 'success',
                    message: `Verification Successful: This is an Official Ministry of Tourism Ticket for ${matchedPlace.name}.`
                });
                setScanState('success');
            } else {
                setScanResult({
                    status: 'error',
                    message: "Alert: Unverified Ticket Detected. This document does not match our sovereign security records. Potential fraud detected."
                });
                setScanState('error');
            }
        } else {
            setScanResult({
                status: 'error',
                message: "Alert: No structural QR data detected. Submission rejected by sovereign verification matrix."
            });
            setScanState('error');
        }
    };

    const resetScanner = () => {
        setScanState('idle');
        setScanResult(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    // --- CONDITIONAL VIEW FOR PENDING TOUR GUIDES ---
    if (user?.role === 'tour_guide') {
        if (user.status === 'unverified') {
            return (
                <div className="max-w-3xl mx-auto mt-20 p-12 bg-white rounded-[2rem] shadow-xl border-4 border-error/20 text-center">
                    <span className="material-symbols-outlined text-6xl text-error mb-4">gavel</span>
                    <h2 className="text-3xl font-extrabold text-[#001736] font-headline mb-4">Access Restricted</h2>
                    <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                        To activate your account on the sovereign network, you must submit your active Government License payload.
                    </p>
                    <button onClick={() => verifyGuide(user)} className="bg-[#002B5C] text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-secondary active:scale-95 transition-all shadow-lg">
                        Execute Verification Request
                    </button>
                </div>
            );
        }
        
        if (user.status === 'pending') {
            return (
                <div className="max-w-3xl mx-auto mt-20 p-12 bg-white rounded-[2rem] shadow-xl border-4 border-secondary/20 text-center">
                    <span className="material-symbols-outlined text-6xl text-secondary mb-4">hourglass_empty</span>
                    <h2 className="text-3xl font-extrabold text-[#001736] font-headline mb-4">Application Status: Pending Review</h2>
                    <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                        Your application is under review. Our administrative sovereign network is currently verifying your identity. You will be granted access upon verification.
                    </p>
                    <div className="inline-block bg-slate-100 text-slate-500 font-bold px-6 py-3 rounded-xl border border-slate-200">
                        Awaiting Administrative Approval
                    </div>
                </div>
            );
        }
    }

    // --- STANDARD HUB FOR VERIFIED GUIDES, CITIZENS, AND TOURISTS ---
    return (
        <React.Fragment>
            <header className="mb-12 flex items-center justify-between">
                <div>
                    <span className="text-secondary font-semibold tracking-widest text-xs uppercase mb-2 block flex items-center gap-1">
                        {user?.role === 'tour_guide' ? <><span className="material-symbols-outlined text-[14px]">how_to_reg</span> Verified Curator </> : "Welcome Back," } {user?.name || "Citizen"}
                    </span>
                    <h1 className="text-5xl font-extrabold text-[#001736] mb-4 tracking-tight leading-tight">
                        Your Sovereign Network <br/>Starts Here.
                    </h1>
                    <p className="text-slate-500 max-w-xl font-body leading-relaxed font-medium">
                        Access the centralized operations hub. Every destination and coordinate in this portal is strictly audited by the Ministry of Tourism.
                    </p>
                </div>
                {user?.photo && (
                    <div className="hidden md:block">
                        <img src={user.photo} alt="Citizen Profile" className="w-24 h-24 rounded-[2rem] object-cover border-4 border-white shadow-[0_10px_30px_-10px_rgba(0,23,54,0.3)] bg-slate-100"/>
                    </div>
                )}
            </header>

            {user?.role === 'tour_guide' && user?.status === 'verified' && (
                <section className="mb-16">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-[#001736] font-headline">New Booking Requests</h2>
                            <p className="text-slate-500 text-sm mt-1 font-medium">Verify incoming protocols and establish secure communication lines.</p>
                        </div>
                        <div className="text-[#002B5C] font-bold flex items-center gap-1 bg-blue-50 border border-blue-100 px-4 py-2 rounded-xl shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">inbox</span> {guideRequests.length} Pending
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {guideRequests.length === 0 ? (
                            <div className="col-span-full text-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">forum</span>
                                <p className="text-slate-500 font-bold tracking-wide">No pending requests in your queue.</p>
                            </div>
                        ) : (
                            guideRequests.map(req => (
                                <div key={req.id} className="bg-surface-container-lowest p-6 rounded-3xl transition-all shadow-sm border border-slate-200 flex flex-col hover:shadow-lg">
                                    <div className="flex items-start justify-between mb-4 gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-slate-100">
                                                {req.touristPhoto ? (
                                                    <img src={req.touristPhoto} alt={req.touristName} className="w-full h-full object-cover"/>
                                                ) : (
                                                    <span className="material-symbols-outlined text-slate-400 w-full h-full flex items-center justify-center bg-slate-50">person</span>
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-extrabold text-[#001736]">{req.touristName}</h4>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{req.date}</p>
                                            </div>
                                        </div>
                                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-extrabold uppercase tracking-wider">Awaiting Reply</span>
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6 flex-1">
                                        <p className="text-sm font-medium text-slate-600 italic">"{req.message}"</p>
                                    </div>
                                    
                                    <div className="mt-auto">
                                        {acceptingId === req.id ? (
                                            <div className="flex flex-col gap-3 animate-in fade-in zoom-in duration-200">
                                                <div className="bg-emerald-50 px-4 py-3 rounded-xl border border-emerald-100">
                                                    <p className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest mb-2 text-center">Secure Contact Link</p>
                                                    <input 
                                                        type="tel" 
                                                        placeholder="Enter Phone (+20 ...)"
                                                        value={phoneInput}
                                                        onChange={(e) => setPhoneInput(e.target.value)}
                                                        className="w-full border border-emerald-200 bg-white rounded-lg px-4 py-2.5 text-sm font-bold text-center outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
                                                        autoFocus
                                                    />
                                                </div>
                                                <div className="flex gap-2">
                                                    <button 
                                                        onClick={() => {
                                                            if(phoneInput.length > 5) {
                                                                acceptBooking(req.id, phoneInput);
                                                                setAcceptingId(null);
                                                                setPhoneInput("");
                                                            }
                                                        }}
                                                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-3 text-xs font-bold transition-all shadow-sm active:scale-95 flex items-center justify-center gap-1 uppercase tracking-wider">
                                                        <span className="material-symbols-outlined text-[14px]">how_to_reg</span> Send Approval
                                                    </button>
                                                    <button 
                                                        onClick={() => { setAcceptingId(null); setPhoneInput(""); }}
                                                        className="px-4 bg-white hover:bg-slate-50 text-slate-500 rounded-xl py-3 border border-slate-200 text-xs font-bold transition-all active:scale-95">
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex gap-3">
                                                <button 
                                                    onClick={() => setAcceptingId(req.id)}
                                                    className="flex-1 bg-[#002B5C] hover:bg-[#001736] text-white rounded-xl py-3 text-sm font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2">
                                                    <span className="material-symbols-outlined text-[18px]">check_circle</span> Accept
                                                </button>
                                                <button 
                                                    onClick={() => rejectBooking(req.id)}
                                                    className="flex-1 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-xl py-3 text-sm font-bold transition-all active:scale-95 flex items-center justify-center gap-2">
                                                    <span className="material-symbols-outlined text-[18px]">disabled_by_default</span> Decline
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            )}

            <section className="mb-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link to="/emergency" className="col-span-1 md:col-span-2 group relative overflow-hidden bg-gradient-to-br from-[#b3261e] to-[#8c1d18] text-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 block outline-none border border-red-900/20">
                        <div className="relative z-10">
                            <span className="material-symbols-outlined text-5xl mb-4" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>emergency</span>
                            <h3 className="text-2xl font-bold mb-2 font-headline">Emergency Hub</h3>
                            <p className="text-white/80 text-sm font-medium">Immediate encrypted connection to Tourist Police, digital identity retrieval, and dispatched medical grids.</p>
                        </div>
                        <div className="absolute right-[-30px] bottom-[-40px] opacity-[0.07] group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                            <span className="material-symbols-outlined text-[200px]" style={{fontVariationSettings: "'FILL' 1"}}>health_and_safety</span>
                        </div>
                        <div className="absolute top-6 right-6">
                            <div className="bg-black/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-white/10">
                                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
                                <span className="text-[10px] font-bold tracking-widest text-white uppercase">Active</span>
                            </div>
                        </div>
                    </Link>
                    
                    <button onClick={() => setShowScanner(true)} className="bg-gradient-to-bl from-[#f9d976] to-[#e8b538] p-8 rounded-3xl flex flex-col justify-between transition-all hover:-translate-y-1 text-left outline-none group sticky-button shadow-xl hover:shadow-2xl border border-yellow-600/20">
                        <div className="flex justify-between items-start">
                            <span className="material-symbols-outlined text-[#5e430d] text-4xl group-hover:scale-110 group-hover:rotate-[-5deg] transition-all">qr_code_scanner</span>
                            <span className="material-symbols-outlined text-[#5e430d]/40 group-hover:text-[#5e430d]/80 transition-colors">open_in_new</span>
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-extrabold text-[#5e430d] font-headline text-xl">Ticket Authenticator</h3>
                            <p className="text-[#5e430d]/80 text-xs mt-1 font-bold">Cross-check official site registries</p>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                            <span className="material-symbols-outlined text-[120px] -mr-8 -mb-8">domain_verification</span>
                        </div>
                    </button>
                </div>
            </section>

            <section>
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-[#001736] font-headline">Audited Destinations</h2>
                        <p className="text-slate-500 text-sm mt-1 font-medium">Ministry-approved historic sites maintaining active security parameters.</p>
                    </div>
                    <Link to="/discover" className="text-[#002B5C] font-bold flex items-center gap-1 group bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-all shadow-sm">
                        View Network <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward_ios</span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {verifiedPlaces.map(place => (
                        <Link key={place.id} to={`/place/${place.id}`} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 outline-none border border-slate-200 block flex flex-col">
                            <div className="relative h-64 w-full overflow-hidden shrink-0 border-b border-slate-100">
                                <img alt={place.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" src={place.image}/>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#001736]/80 via-transparent to-transparent opacity-80"></div>
                                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-md border border-slate-200">
                                    <span className="material-symbols-outlined text-secondary text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>
                                    <span className="text-[10px] font-extrabold text-[#001736] tracking-widest uppercase">Verified: {place.trustScore}</span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex justify-between items-start mb-2 gap-2">
                                    <h3 className="text-xl font-extrabold text-[#001736] font-headline leading-tight">{place.name}</h3>
                                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100 shrink-0 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[14px]">star</span> {place.rating}
                                    </span>
                                </div>
                                <p className="text-slate-500 text-sm flex items-center gap-1 font-medium mb-3">
                                    <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span> {place.city}, {place.country}
                                </p>
                                <p className="text-slate-600 text-[13px] leading-relaxed line-clamp-2 font-medium flex-1">
                                    {place.description}
                                </p>
                                <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
                                    <span className="text-[9px] px-2.5 py-1.5 bg-slate-100 rounded-lg text-slate-600 font-bold uppercase tracking-wider">{place.category}</span>
                                    <span className="text-[9px] px-2.5 py-1.5 bg-blue-50 rounded-lg text-blue-700 border border-blue-100 font-bold uppercase tracking-wider flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px]">security</span> SECURED ZONE
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Ticket Scanner Modal */}
            {showScanner && (
                <div className="fixed inset-0 bg-[#001736]/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => { setShowScanner(false); resetScanner(); }}>
                    <div className="bg-white rounded-[2rem] w-full max-w-sm overflow-hidden shadow-2xl relative border-4 border-[#e8b538]/30 animate-in fade-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()}>
                        
                        <canvas ref={canvasRef} className="hidden" />
                        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />

                        <div className="bg-gradient-to-br from-[#f9d976] to-[#e8b538] p-8 text-center border-b border-[#c89823]">
                            <div className="w-16 h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-3">
                                <span className="material-symbols-outlined text-4xl text-[#5e430d]">qr_code_scanner</span>
                            </div>
                            <h3 className="font-extrabold text-[#5e430d] font-headline text-2xl">Ticket Authenticator</h3>
                            <p className="text-sm font-bold text-[#5e430d]/80 mt-1">Sovereign Validation Matrix</p>
                        </div>
                        
                        <div className="p-8 text-center bg-slate-50 min-h-[280px] flex flex-col justify-center">
                            
                            {scanState === 'idle' && (
                                <>
                                    <div onClick={triggerFileInput} className="w-48 h-48 mx-auto border-4 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center bg-white gap-3 cursor-pointer hover:border-[#002B5C] hover:bg-blue-50 transition-colors group">
                                        <span className="material-symbols-outlined text-5xl text-slate-300 group-hover:text-[#002B5C] transition-colors">cloud_upload</span>
                                        <span className="text-xs font-bold text-slate-500 group-hover:text-[#002B5C]">Tap to upload Stub</span>
                                    </div>
                                    <button onClick={triggerFileInput} className="mt-8 w-full bg-[#002B5C] text-white font-bold py-3.5 rounded-xl hover:bg-[#001736] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined">verified</span> Validate File
                                    </button>
                                </>
                            )}

                            {scanState === 'scanning' && (
                                <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in py-8">
                                    <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                                        <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                                        <div className="absolute inset-0 border-4 border-[#002B5C] border-t-transparent rounded-full animate-spin"></div>
                                        <span className="material-symbols-outlined text-[#002B5C] text-4xl animate-pulse">radar</span>
                                    </div>
                                    <h4 className="text-[#001736] font-bold text-lg mb-1">Querying Central Database</h4>
                                    <p className="text-slate-500 text-xs font-medium">Executing high-security handshake...</p>
                                </div>
                            )}

                            {scanState === 'success' && (
                                <div className="flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 py-4">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-5 border-4 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                                        <span className="material-symbols-outlined text-emerald-600 text-4xl">task_alt</span>
                                    </div>
                                    <h4 className="text-emerald-700 font-extrabold text-xl mb-3 leading-tight text-center">Status: VERIFIED</h4>
                                    <p className="text-slate-700 text-sm font-medium leading-relaxed bg-emerald-50 p-4 rounded-xl border border-emerald-200 shadow-sm text-center">
                                        {scanResult?.message}
                                    </p>
                                    <button onClick={resetScanner} className="mt-6 w-full text-emerald-700 font-bold py-3.5 rounded-xl hover:bg-emerald-50 active:scale-95 transition-all border border-emerald-200 shadow-sm">
                                        Scan Another Ticket
                                    </button>
                                </div>
                            )}

                            {scanState === 'error' && (
                                <div className="flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 py-4">
                                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-5 border-4 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                                        <span className="material-symbols-outlined text-red-600 text-4xl">warning</span>
                                    </div>
                                    <h4 className="text-red-700 font-extrabold text-xl mb-3 leading-tight text-center">FRAUD DETECTED</h4>
                                    <p className="text-slate-700 text-sm font-medium leading-relaxed bg-red-50 p-4 rounded-xl border border-red-200 shadow-sm text-center">
                                        {scanResult?.message}
                                    </p>
                                    <button onClick={resetScanner} className="mt-6 w-full text-red-700 font-bold py-3.5 rounded-xl hover:bg-red-50 active:scale-95 transition-all border border-red-200 shadow-sm">
                                        Upload Valid Document
                                    </button>
                                </div>
                            )}

                        </div>
                        <button onClick={() => { setShowScanner(false); resetScanner(); }} className="absolute top-4 right-4 z-50 w-8 h-8 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center transition-all outline-none">
                            <span className="material-symbols-outlined text-[#5e430d] text-lg">close</span>
                        </button>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

export default TouristDashboard;
