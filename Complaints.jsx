import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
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

const Complaints = () => {
    const { user, allComplaints, submitComplaint } = useAuth();
    
    const [name, setName] = useState('');
    const [nationalId, setNationalId] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [type, setType] = useState('Financial Scam');
    const [evidence, setEvidence] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    
    // Map State
    const [position, setPosition] = useState([30.0444, 31.2357]); // Default Cairo
    const [address, setAddress] = useState('Cairo, Egypt');
    const [isGeocoding, setIsGeocoding] = useState(false);
    const markerRef = useRef(null);

    const handleDragEnd = () => {
        const marker = markerRef.current;
        if (marker != null) {
            const newPos = marker.getLatLng();
            setPosition([newPos.lat, newPos.lng]);
            reverseGeocode(newPos.lat, newPos.lng);
        }
    };

    const reverseGeocode = async (lat, lng) => {
        setIsGeocoding(true);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await response.json();
            if (data && data.display_name) {
                const parts = data.display_name.split(',').slice(0, 3).join(',');
                setAddress(parts);
            }
        } catch (error) {
            console.error("Geocoding failed:", error);
            setAddress(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        } finally {
            setIsGeocoding(false);
        }
    };

    // Default prefill user name if available
    useEffect(() => {
        if (user) {
            setName(user.name);
        }
    }, [user]);

    if (!user) {
        return (
            <div className="max-w-7xl mx-auto px-10 py-32 text-center">
                <span className="material-symbols-outlined text-6xl text-outline mb-4">lock</span>
                <h2 className="text-3xl font-headline font-bold text-primary mb-2">Secure Portal</h2>
                <p className="text-on-surface-variant max-w-lg mx-auto">You must be logged in to access the highly secure citizen-to-government reporting platform.</p>
            </div>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !description || !name || !nationalId) return;

        let priority = "LOW";
        if (type === "Financial Scam" || type === "Harassment") priority = "HIGH";
        else if (type === "Lost Property" || type === "Facility Damage") priority = "MEDIUM";

        const newC = {
            id: "#MT-" + Math.floor(10000 + Math.random() * 90000),
            userId: user.id, // Binds securely to current user
            location: address,
            coords: { lat: position[0], lng: position[1] },
            subject: title,
            priority: priority,
            ai: type,
            status: "Pending Investigation",
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            citizenName: name,
            citizenId: nationalId,
            hasEvidence: !!evidence
        };
        
        submitComplaint(newC);
        setSubmitted(true);
        setTitle('');
        setDescription('');
        setNationalId('');
        setEvidence(null);
        
        setTimeout(() => setSubmitted(false), 3000);
    };

    // ONLY SHOW CURRENT USER'S COMPLAINTS
    const myComplaints = allComplaints.filter(c => c.userId === user.id);

    return (
        <React.Fragment>
            <div className="max-w-7xl mx-auto px-10 py-16">

                <div className="mb-16">
                    <div className="flex items-center justify-between max-w-4xl mx-auto">
                        <div className="flex flex-col items-center gap-3 relative group">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-primary bg-primary text-white shadow-xl shadow-primary/20 z-10">
                                <span className="material-symbols-outlined" data-icon="category">lock</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Identity</span>
                                <span className="text-[9px] text-on-surface-variant font-medium">Step 1</span>
                            </div>
                        </div>
                        <div className="h-[2px] flex-1 mx-4 bg-primary transition-all duration-500"></div>
                        <div className="flex flex-col items-center gap-3 relative group">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-primary-fixed bg-primary-fixed text-primary shadow-lg z-10 transition-all group-hover:scale-105">
                                <span className="material-symbols-outlined" data-icon="description">category</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Details</span>
                                <span className="text-[9px] text-on-surface-variant font-medium">Step 2</span>
                            </div>
                        </div>
                        <div className="h-[2px] flex-1 mx-4 bg-surface-variant"></div>
                        <div className="flex flex-col items-center gap-3 relative">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-surface-variant bg-white text-surface-dim z-10">
                                <span className="material-symbols-outlined" data-icon="location_on">attachment</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Evidence</span>
                                <span className="text-[9px] text-on-surface-variant font-medium">Step 3</span>
                            </div>
                        </div>
                        <div className="h-[2px] flex-1 mx-4 bg-surface-variant"></div>
                        <div className="flex flex-col items-center gap-3 relative">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-surface-variant bg-white text-surface-dim z-10">
                                <span className="material-symbols-outlined" data-icon="fact_check">fact_check</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Review</span>
                                <span className="text-[9px] text-on-surface-variant font-medium">Step 4</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    <section className="lg:col-span-8 bg-white rounded-3xl p-10 shadow-sm border border-surface-variant/10">
                        <div className="mb-10">
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-2xl font-headline font-bold text-primary">Secure Citizen Report</h3>
                                <span className="px-3 py-1 bg-error-container text-on-error-container text-[10px] font-bold uppercase rounded-full border border-error-container">Gov EXCLUSIVE</span>
                            </div>
                            <p className="text-on-surface-variant text-base leading-relaxed">This data is strictly confidental and routed EXCLUSIVELY to the Government Admin Dashboard. No other citizen can view this submission.</p>
                            {submitted && (
                                <div className="mt-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-2">
                                    <span className="material-symbols-outlined">check_circle</span>
                                    <span>Complaint submitted successfully. Your case is now filed.</span>
                                </div>
                            )}
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-8">
                            
                            {/* Personal Details */}
                            <div className="p-8 bg-surface-container-lowest border border-outline-variant rounded-2xl space-y-6">
                                <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px]">badge</span>
                                    Identity Verification
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Full Name</label>
                                        <input 
                                            className="w-full bg-surface-container-low border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary-fixed text-primary font-medium placeholder:text-surface-dim transition-all" 
                                            placeholder="Official Identity Name" 
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">National ID / Passport No.</label>
                                        <input 
                                            className="w-full bg-surface-container-low border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary-fixed text-primary font-medium placeholder:text-surface-dim transition-all" 
                                            placeholder="Identity Document Number" 
                                            type="text"
                                            value={nationalId}
                                            onChange={(e) => setNationalId(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Incident Type</label>
                                    <div className="relative">
                                        <select 
                                            value={type}
                                            onChange={(e) => setType(e.target.value)}
                                            className="w-full bg-surface-container-low border-none rounded-2xl py-5 px-6 text-primary font-semibold appearance-none focus:ring-2 focus:ring-primary-fixed transition-all"
                                        >
                                            <option value="Financial Scam">Financial Scam</option>
                                            <option value="Lost Property">Lost Property</option>
                                            <option value="Harassment">Harassment</option>
                                            <option value="Price Gouging">Price Gouging</option>
                                            <option value="Facility Damage">Facility Damage</option>
                                        </select>
                                        <span className="absolute right-6 top-1/2 -translate-y-1/2 material-symbols-outlined text-primary pointer-events-none">expand_more</span>
                                        <div className="mt-2 flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg w-fit">
                                            <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings: '\'FILL\' 1'}}>auto_awesome</span>
                                            <span className="text-[10px] font-bold uppercase tracking-tight">AI Route: {type.split(' ')[0]}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">System Priority</label>
                                    <div className="w-full bg-[#fed488]/20 border-2 border-[#fed488]/30 rounded-2xl py-5 px-6 flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#fed488]/40 rounded-xl flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[#775a19]" style={{fontVariationSettings: '\'FILL\' 1'}}>admin_panel_settings</span>
                                            </div>
                                            <div>
                                                <p className="text-[#775a19] font-bold text-sm">Gov Analysis</p>
                                                <p className="text-[#775a19]/70 text-[11px] font-semibold uppercase">{(type === "Financial Scam" || type === "Harassment") ? "High Priority Audit" : "Standard Review"}</p>
                                            </div>
                                        </div>
                                        <span className="material-symbols-outlined text-[#775a19] opacity-50">info</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Report Title</label>
                                <input 
                                    className="w-full bg-surface-container-low border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary-fixed text-primary font-medium placeholder:text-surface-dim transition-all" 
                                    placeholder="e.g., Excessive fees charged at Luxor West Bank" 
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Full Description</label>
                                <textarea 
                                    className="w-full bg-surface-container-low border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-primary-fixed text-primary font-medium placeholder:text-surface-dim transition-all resize-none" 
                                    placeholder="Describe the incident in detail, including names, dates, amounts, and specific context..." 
                                    rows="5"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Evidence Upload */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1 flex items-center gap-1">
                                    Upload Evidence (Photos/Videos) <span className="material-symbols-outlined text-[14px]">lock</span>
                                </label>
                                <div className="border-2 border-dashed border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center bg-primary-fixed/10 hover:bg-primary-fixed/20 transition-all group cursor-pointer relative mt-2">
                                    <input 
                                        type="file" 
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                                        onChange={(e) => setEvidence(e.target.files[0])} 
                                        accept="image/*,video/*" 
                                    />
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-primary text-2xl">cloud_upload</span>
                                    </div>
                                    <p className="text-sm font-bold text-primary mb-1 text-center">
                                        {evidence ? evidence.name : "Select from device or drag media securely here"}
                                    </p>
                                    <p className="text-xs text-on-surface-variant">PNG, JPG, MP4 up to 50MB. High-security vault encryption.</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant ml-1">Incident Location (Interactive)</label>
                                <div className="relative rounded-3xl overflow-hidden h-64 group shadow-inner border border-surface-variant/20 z-0">
                                    <MapContainer center={position} zoom={13} scrollWheelZoom={true} className="w-full h-full">
                                        <TileLayer
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        />
                                        <Marker
                                            draggable={true}
                                            position={position}
                                            ref={markerRef}
                                            eventHandlers={{ dragend: handleDragEnd }}
                                        >
                                            <Popup minWidth={150} className="rounded-xl">
                                                 <span className="font-bold text-slate-800 text-xs text-center block">Drag me to the exact<br/>incident spot!</span>
                                            </Popup>
                                        </Marker>
                                    </MapContainer>
                                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur px-4 py-3 rounded-xl flex items-center gap-3 border border-white/50 shadow-lg z-[1000] pointer-events-none transition-all">
                                        <span className={`material-symbols-outlined text-primary text-xl ${isGeocoding ? 'animate-spin opacity-50' : ''}`}>
                                            {isGeocoding ? 'sync' : 'location_on'}
                                        </span>
                                        <div>
                                            <span className="text-xs font-bold text-primary block leading-tight">{isGeocoding ? 'Detecting precise address...' : address}</span>
                                            <span className="text-[9px] font-bold text-on-surface-variant font-mono mt-0.5">{position[0].toFixed(5)}, {position[1].toFixed(5)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="pt-8 flex items-center justify-between border-t border-surface-variant/10">
                                <button className="px-8 py-4 text-on-surface-variant font-bold rounded-2xl hover:bg-surface-container-low transition-colors flex items-center gap-2" type="button">
                                    Cancel
                                </button>
                                <div className="flex gap-4">
                                    <button className="px-10 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:translate-y-[-2px] hover:shadow-2xl transition-all flex items-center gap-2" type="submit">
                                        <span className="material-symbols-outlined text-[18px]">verified_user</span>
                                        Submit Securely to Govt
                                    </button>
                                </div>
                            </div>
                        </form>
                    </section>

                    <aside className="lg:col-span-4 space-y-8 sticky top-32">
                        <div className="bg-primary text-white p-10 rounded-[2.5rem] shadow-2xl shadow-primary/30 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                            <div className="flex items-center gap-4 mb-6 relative">
                                <div className="w-12 h-12 bg-secondary-container rounded-2xl flex items-center justify-center">
                                    <span className="material-symbols-outlined text-secondary text-2xl" style={{fontVariationSettings: '\'FILL\' 1'}}>verified_user</span>
                                </div>
                                <h4 className="font-headline font-extrabold text-xl tracking-tight">Trust Protection</h4>
                            </div>
                            <p className="text-on-primary-container text-sm leading-relaxed mb-8 opacity-90">Your security is our sovereign priority. All reports are encrypted with military-grade protocols and directly accessible only to authorized Ministry of Tourism supervisors.</p>
                            <ul className="space-y-5 relative">
                                <li className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                                    <span className="text-xs font-bold leading-tight">Ministry-Exclusive Routing</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                                    <span className="text-xs font-bold leading-tight">Evidence Vault Encryption</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-secondary text-xl">check_circle</span>
                                    <span className="text-xs font-bold leading-tight">Complete Anonymity from Public</span>
                                </li>
                            </ul>
                        </div>
                    </aside>
                </div>

                <section className="mt-24">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-3xl font-headline font-extrabold text-primary tracking-tight">My Active Reports</h3>
                                <span className="bg-primary-fixed px-3 py-1 rounded-lg text-[10px] font-bold text-primary">{myComplaints.length} TRACKED</span>
                                <span className="border border-outline-variant px-3 py-1 rounded-lg text-[10px] font-bold text-on-surface-variant flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]">lock</span> Private
                                </span>
                            </div>
                            <p className="text-on-surface-variant text-base">Track your secure submissions and view direct status updates from the Ministry.</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-surface-variant/20">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface-container-low/50">
                                    <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Reference ID</th>
                                    <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Incident Details</th>
                                    <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Attached</th>
                                    <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Current Status</th>
                                    <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">Ministry Progress</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container-low">
                                {myComplaints.length > 0 ? myComplaints.map((c, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-8 py-7">
                                            <span className="font-mono text-xs font-bold text-primary bg-primary-fixed/30 px-3 py-1.5 rounded-lg">{c.id}</span>
                                            <p className="text-[9px] text-on-surface-variant mt-2 font-medium">Filed: {c.date || "Just now"}</p>
                                        </td>
                                        <td className="px-8 py-7">
                                            <p className="text-sm font-bold text-primary">{c.subject}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-[10px] text-on-surface-variant px-2 py-0.5 bg-surface-container rounded-md">{c.ai}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-7">
                                            {c.hasEvidence ? (
                                                 <span className="text-primary flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-primary-fixed/20 px-2 py-1 rounded w-fit">
                                                    <span className="material-symbols-outlined text-[14px]">attachment</span> Yes
                                                 </span>
                                            ) : (
                                                 <span className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">None</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-7">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                c.status === 'Resolved' ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant' : 
                                                c.priority === 'HIGH' ? 'bg-error-container text-on-error-container' :
                                                'bg-secondary-container text-on-secondary-container'
                                            }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${c.status === 'Resolved' ? 'bg-tertiary' : c.priority === 'HIGH' ? 'bg-error' : 'bg-secondary'}`}></span>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-7 min-w-[180px]">
                                            <div className="flex flex-col gap-2">
                                                <div className="flex justify-between text-[10px] font-bold text-primary">
                                                    <span>{c.status === 'Resolved' ? 'Completed & Closed' : 'Gov Analysis'}</span>
                                                    <span>{c.status === 'Resolved' ? '100%' : '15%'}</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                                                    <div className={`h-full rounded-full ${c.status === 'Resolved' ? 'bg-tertiary w-full' : 'bg-secondary w-[15%]'}`}></div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-12 text-center text-on-surface-variant">
                                            <span className="material-symbols-outlined text-4xl mb-3 opacity-50 text-slate-400">task</span>
                                            <p className="font-bold text-primary">No Reports Filed</p>
                                            <p className="text-xs">Your secure submission history will appear here.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </React.Fragment>
    );
};

export default Complaints;
