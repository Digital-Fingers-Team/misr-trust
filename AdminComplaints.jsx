import React from "react";
import { useAuth } from "../../context/AuthContext";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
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

const AdminComplaints = () => {
    const { complaints, resolveComplaint } = useAuth();

    return (
        <div className="space-y-8">
            <div className="mb-8">
                <span className="text-sm font-bold text-error uppercase tracking-widest">Command Center</span>
                <h1 className="text-4xl font-headline font-extrabold text-primary mt-2">Complaints Management</h1>
                <p className="text-on-surface-variant mt-2 max-w-2xl">Review, investigate, and resolve user-submitted reports. Resolved complaints are securely marked as complete and their status is updated on individual citizen feeds.</p>
            </div>

            {complaints.length === 0 ? (
                <div className="bg-surface-container-lowest p-16 rounded-3xl text-center shadow-sm border border-outline-variant/30">
                    <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 opacity-50" style={{fontVariationSettings: '\'FILL\' 1'}}>task_alt</span>
                    <h3 className="text-2xl font-bold text-primary font-headline mb-2">Zero Active Complaints</h3>
                    <p className="text-on-surface-variant max-w-md mx-auto">All reports have been successfully cleared and resolved by the administrative team.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {complaints.map((c) => (
                        <div key={c.id} className={`bg-white rounded-2xl p-8 shadow-sm border border-surface-variant/20 hover:shadow-lg transition-all relative overflow-hidden group ${c.status === 'Resolved' ? 'opacity-70' : ''}`}>
                            {/* Priority Banner */}
                            <div className={`absolute top-0 left-0 w-2 h-full ${c.status === 'Resolved' ? 'bg-tertiary' : c.priority === 'HIGH' ? 'bg-error' : c.priority === 'MEDIUM' ? 'bg-secondary' : 'bg-surface-container-highest'}`}></div>
                            {c.hasEvidence && (
                                <div className="absolute top-6 right-6 bg-primary-fixed/30 text-primary text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1 border border-primary-fixed/50">
                                    <span className="material-symbols-outlined text-[14px]">attachment</span> Evidence
                                </div>
                            )}
                            
                            <div className="ml-4">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="bg-primary-fixed/30 text-primary text-[10px] font-bold px-2 py-1 rounded-md mb-2 inline-block">Tracking: {c.id}</span>
                                        <h4 className="text-xl font-bold text-primary">{c.subject}</h4>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${c.priority === 'HIGH' ? 'bg-error-container text-on-error-container' : 'bg-surface-container text-on-surface'}`}>
                                        {c.priority} PRIORITY
                                    </span>
                                </div>
                                
                                <div className="space-y-3 mb-8">
                                    <div className="flex items-start gap-3 text-sm flex-1 w-full">
                                        <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">location_on</span>
                                        </div>
                                        <div className="w-full">
                                            <div className="flex justify-between items-center w-full">    
                                                <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider">Location</p>
                                                {c.coords && <span className="text-[8px] font-mono text-on-surface-variant bg-surface-container-low px-1.5 py-0.5 rounded">{c.coords.lat.toFixed(4)}, {c.coords.lng.toFixed(4)}</span>}
                                            </div>
                                            <p className="font-semibold text-primary mb-2 line-clamp-1">{c.location}</p>
                                            {c.coords && (
                                                <div className="h-32 w-full rounded-xl overflow-hidden border border-outline-variant/30 relative z-0 mt-1 pointer-events-none">
                                                    <MapContainer center={[c.coords.lat, c.coords.lng]} zoom={15} scrollWheelZoom={false} dragging={false} className="w-full h-full" zoomControl={false}>
                                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                                        <Marker position={[c.coords.lat, c.coords.lng]} />
                                                    </MapContainer>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center">
                                            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">psychology</span>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider">AI Classification</p>
                                            <p className="font-semibold text-primary">{c.ai}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center">
                                            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">person</span>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider">Submitted By</p>
                                            <p className="font-semibold text-primary">{c.citizenName || "Verified Citizen Profile"}</p>
                                            {c.citizenId && <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">{c.citizenId}</p>}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    {c.status === 'Resolved' ? (
                                        <div className="flex-1 bg-surface-container-low text-on-surface-variant font-bold py-3 rounded-xl flex items-center justify-center gap-2 border border-outline-variant/30">
                                            <span className="material-symbols-outlined text-[18px]">done_all</span>
                                            Marked Resolved
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={() => resolveComplaint(c.id)}
                                            className="flex-1 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors shadow-md active:scale-95 flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined text-[18px]">check_circle</span>
                                            Mark as Resolved
                                        </button>
                                    )}
                                    <button className="px-6 py-3 border-2 border-outline-variant text-on-surface-variant font-bold rounded-xl hover:bg-surface-container-low transition-colors">
                                        Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminComplaints;
