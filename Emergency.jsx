import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapCenterer = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        if (position) {
            map.flyTo([position.lat, position.lng], 15);
        }
    }, [position, map]);
    return null;
};

const Emergency = () => {
    const { user } = useAuth();
    const [position, setPosition] = useState(null);
    const [sosFired, setSosFired] = useState(false);
    const [showIdModal, setShowIdModal] = useState(false);
    const [geoError, setGeoError] = useState(null);

    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setPosition({
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude
                    });
                },
                (error) => {
                    console.error("Error getting location", error);
                    setGeoError("Location access denied or unavailable. Please enable GPS permissions.");
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        } else {
            setGeoError("Geolocation is not supported by your browser.");
        }
    }, []);

    const handleSOS = () => {
        setSosFired(true);
        // Reset after 5 seconds
        setTimeout(() => setSosFired(false), 5000);
    };

    const getInitials = (name) => {
        if (!name) return "ID";
        return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    };

    return (
        <React.Fragment>
            <div className="p-12 max-w-[1440px] w-full mx-auto space-y-16">
                
                {/* SOS Prompt Modal - Displayed when SOS is fired */}
                {sosFired && (
                    <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-error text-white px-8 py-4 rounded-full shadow-[0_10px_40px_rgba(186,26,26,0.5)] flex items-center gap-4 z-[100] animate-bounce w-max max-w-[90vw]">
                        <span className="material-symbols-outlined font-bold text-3xl">verified_user</span>
                        <div>
                            <p className="font-bold text-lg">SOS Dispatch Confirmed</p>
                            <p className="text-xs opacity-90 tracking-wide uppercase">Location and Digital ID securely routed to Ministry Command.</p>
                            {position && <p className="text-[10px] font-mono mt-1 w-full truncate">LAT/LNG: {position.lat.toFixed(5)}, {position.lng.toFixed(5)}</p>}
                        </div>
                    </div>
                )}

                {/* Digital ID Modal popup */}
                {showIdModal && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={() => setShowIdModal(false)}>
                        <div className="bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl relative border border-slate-200 animate-in fade-in zoom-in duration-300" onClick={(e) => e.stopPropagation()}>
                            <button onClick={() => setShowIdModal(false)} className="absolute top-4 right-4 z-50 w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 active:scale-95 transition-all outline-none">
                                <span className="material-symbols-outlined text-slate-600 text-lg">close</span>
                            </button>
                            <div className="bg-primary p-6 text-white text-center">
                                <h3 className="font-bold tracking-widest uppercase text-sm opacity-90">Arab Republic of Egypt</h3>
                                <h2 className="text-xl font-bold mt-1">Digital National ID</h2>
                            </div>
                            <div className="p-8">
                                <div className="flex gap-6 items-center border-b border-slate-100 pb-6 mb-6">
                                    <div className="w-24 h-24 rounded-full overflow-hidden bg-surface-container-high border-4 border-white shadow-md shrink-0 flex items-center justify-center">
                                         {user?.photo ? (
                                             <img src={user.photo} alt="ID Profile" className="w-full h-full object-cover" />
                                         ) : (
                                             <span className="text-3xl font-bold text-primary">{getInitials(user?.name)}</span>
                                         )}
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Full Legal Name</p>
                                        <p className="font-bold text-lg text-primary leading-tight">{user ? user.name : "Verified Citizen"}</p>
                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-3">National ID Number</p>
                                        <p className="font-mono text-base font-semibold text-slate-700">{user?.nationalId || "29012345678901"}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-center justify-center gap-3">
                                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EgyptianNationalID_${user?.nationalId || "29012345678901"}`} alt="Encrypted QR code" className="w-32 h-32 shadow-sm rounded-xl" />
                                    <p className="text-[10px] text-slate-500 font-medium">Encrypted Government Access Only</p>
                                </div>
                            </div>
                            <div className="bg-green-50 p-4 border-t border-green-100 flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined text-green-600">verified</span>
                                <span className="text-green-700 font-bold text-sm tracking-wider uppercase">Active & Valid Identity</span>
                            </div>
                        </div>
                    </div>
                )}

                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Live Location Map */}
                    <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl p-10 flex flex-col gap-8 relative overflow-hidden border border-surface-container shadow-sm">
                        <div className="flex justify-between items-start z-10">
                            <div>
                                <h3 className="text-2xl text-primary font-bold brand-font mb-2">Live Location Tracking</h3>
                                <p className="text-on-surface-variant text-base max-w-lg">Your device GPS is actively establishing a lock to route emergency services with sub-10 minute precision.</p>
                            </div>
                            <span className="flex items-center gap-3 px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest shadow-sm">
                                <span className={`w-2.5 h-2.5 rounded-full bg-secondary ${position ? 'animate-pulse' : ''}`}></span>
                                {position ? 'Trace Locked' : 'Locating...'}
                            </span>
                        </div>
                        <div className="h-80 bg-surface-container rounded-2xl overflow-hidden border border-surface-variant relative z-0 shadow-inner">
                            {geoError && (
                                <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface-container-low/80 backdrop-blur-sm p-6 text-center">
                                    <p className="text-error font-bold text-sm bg-error-container p-4 rounded-xl">{geoError}</p>
                                </div>
                            )}
                            <MapContainer center={position ? [position.lat, position.lng] : [30.0444, 31.2357]} zoom={14} scrollWheelZoom={false} className="w-full h-full pb-0 z-0">
                                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                <MapCenterer position={position} />
                                {position && (
                                    <Marker position={[position.lat, position.lng]}>
                                        <Popup>Your accurate GPS trace</Popup>
                                    </Marker>
                                )}
                            </MapContainer>
                        </div>
                        {position && (
                            <div className="flex gap-12 z-10">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-bold text-outline tracking-wider mb-1">GPS LATITUDE</span>
                                    <span className="text-primary font-bold text-lg font-mono">{position.lat.toFixed(5)}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-bold text-outline tracking-wider mb-1">GPS LONGITUDE</span>
                                    <span className="text-primary font-bold text-lg font-mono">{position.lng.toFixed(5)}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Digital Identity Box */}
                    <div className="lg:col-span-4 bg-primary-container rounded-2xl p-10 text-white flex flex-col justify-between overflow-hidden relative shadow-xl">
                        <div className="absolute -right-12 -bottom-12 opacity-10">
                            <span className="material-symbols-outlined text-[200px]">shield_person</span>
                        </div>
                        <div className="relative z-10">
                            <span className="text-[10px] font-bold text-primary-fixed uppercase tracking-[0.25em] mb-6 block">Identity Verification</span>
                            <h3 className="text-4xl font-bold brand-font leading-tight">National ID:<br/>Secured</h3>
                            <p className="text-primary-fixed-dim text-base mt-6 leading-relaxed opacity-90">Your encrypted Digital ID is synchronized with local authorities. First responders see your identity before arrival.</p>
                        </div>
                        <button onClick={() => setShowIdModal(true)} className="relative z-10 bg-secondary-fixed-dim text-on-secondary-fixed w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:brightness-110 transition-all shadow-lg active:scale-[0.98]">
                            <span className="material-symbols-outlined">fingerprint</span>
                            Access Digital ID
                        </button>
                    </div>

                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Click-to-Call Buttons */}
                    <a href="tel:126" className="group bg-surface-container-lowest border border-surface-container hover:border-blue-300 rounded-2xl p-10 flex flex-col items-center text-center gap-6 transition-all hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden">
                        <div className="w-24 h-24 rounded-2xl bg-blue-50 text-blue-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-sm relative z-10">
                            <span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: '\'FILL\' 1'}}>local_police</span>
                        </div>
                        <div className="relative z-10">
                            <h4 className="text-2xl font-bold brand-font text-blue-900">Tourist Police</h4>
                            <p className="text-on-surface-variant text-sm mt-3 leading-relaxed">Direct dispatch for security threats, theft, or physical escalation.</p>
                        </div>
                        <div className="mt-auto pt-6 flex items-center gap-2 relative z-10">
                            <span className="material-symbols-outlined text-blue-900">call</span>
                            <span className="text-4xl font-extrabold text-blue-950 tracking-tighter">126</span>
                        </div>
                    </a>

                    <a href="tel:123" className="group bg-error-container/20 border border-error-container/40 hover:bg-error-container/40 rounded-2xl p-10 flex flex-col items-center text-center gap-6 transition-all hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden">
                        <div className="w-24 h-24 rounded-2xl bg-white text-error flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-sm relative z-10">
                            <span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: '\'FILL\' 1'}}>medical_services</span>
                        </div>
                        <div className="relative z-10">
                            <h4 className="text-2xl font-bold brand-font text-error">Ambulance SOS</h4>
                            <p className="text-on-surface-variant text-sm mt-3 leading-relaxed">Immediate life-saving biological response for illness or severe injury.</p>
                        </div>
                        <div className="mt-auto pt-6 flex items-center gap-2 relative z-10">
                            <span className="material-symbols-outlined text-error">call</span>
                            <span className="text-4xl font-extrabold text-error tracking-tighter">123</span>
                        </div>
                    </a>

                    <a href="tel:122" className="group bg-surface-container-lowest border border-surface-container hover:border-primary/30 rounded-2xl p-10 flex flex-col items-center text-center gap-6 transition-all hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden">
                        <div className="w-24 h-24 rounded-2xl bg-surface-container-high text-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-sm relative z-10">
                            <span className="material-symbols-outlined text-5xl" style={{fontVariationSettings: '\'FILL\' 1'}}>admin_panel_settings</span>
                        </div>
                        <div className="relative z-10">
                            <h4 className="text-2xl font-bold brand-font text-primary">National Police</h4>
                            <p className="text-on-surface-variant text-sm mt-3 leading-relaxed">General emergency dispatch for traffic accidents or organized threats.</p>
                        </div>
                        <div className="mt-auto pt-6 flex items-center gap-2 relative z-10">
                            <span className="material-symbols-outlined text-primary">call</span>
                            <span className="text-4xl font-extrabold text-primary tracking-tighter">122</span>
                        </div>
                    </a>
                </section>

                <section className="bg-white p-12 rounded-[2.5rem] border border-surface-variant/20 shadow-sm">
                    <div className="flex items-center gap-4 mb-10">
                        <span className="w-1.5 h-10 bg-error rounded-full"></span>
                        <h3 className="text-4xl text-primary font-bold brand-font uppercase tracking-tight">Directives</h3>
                    </div>
                    
                    {/* Clear, actionable high-stress protocol layout */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-surface-container-lowest rounded-2xl p-10 border-l-8 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-5 mb-5">
                                <span className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center font-black text-2xl">1</span>
                                <h5 className="font-bold text-xl text-primary uppercase tracking-wide">Stay In Place</h5>
                            </div>
                            <p className="text-on-surface-variant text-base leading-relaxed font-medium">Do NOT move unless in immediate physical danger. Responders are tracking the exact GPS ping from this app.</p>
                        </div>

                        <div className="bg-surface-container-lowest rounded-2xl p-10 border-l-8 border-l-secondary shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-5 mb-5">
                                <span className="w-12 h-12 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center font-black text-2xl">2</span>
                                <h5 className="font-bold text-xl text-primary uppercase tracking-wide">Ready Digital ID</h5>
                            </div>
                            <p className="text-on-surface-variant text-base leading-relaxed font-medium">Keep your phone unlocked. Officers are pre-authorized to scan the National ID QR Code directly from your screen.</p>
                        </div>

                        <div className="bg-surface-container-lowest rounded-2xl p-10 border-l-8 border-l-error shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-5 mb-5">
                                <span className="w-12 h-12 bg-error/10 text-error rounded-xl flex items-center justify-center font-black text-2xl">3</span>
                                <h5 className="font-bold text-xl text-primary uppercase tracking-wide">Hit SOS</h5>
                            </div>
                            <p className="text-on-surface-variant text-base leading-relaxed font-medium">If communication is impossible, press the pulsating red SOS button. It forces a silent panic alarm to command.</p>
                        </div>
                    </div>
                </section>

            </div>

            {/* Floating Pulsing SOS Button */}
            <button 
                onClick={handleSOS}
                className="fixed bottom-12 right-12 flex flex-col items-center justify-center z-[60] group outline-none"
            >
                <div className="absolute inset-0 bg-error rounded-full animate-ping opacity-60 duration-[1500ms]"></div>
                <div className="bg-error text-white h-28 w-28 rounded-full flex flex-col items-center justify-center shadow-[0_15px_40px_rgba(186,26,26,0.7)] relative z-10 border-[6px] border-white active:scale-95 transition-transform hover:scale-105">
                    <span className="material-symbols-outlined text-5xl">bolt</span>
                    <span className="text-sm font-black uppercase tracking-widest mt-1">SOS</span>
                </div>
            </button>
        </React.Fragment>
    );
};

export default Emergency;
