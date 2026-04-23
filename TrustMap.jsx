import React, { useMemo, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useAuth } from "../../context/AuthContext";

// Fix Leaflet's default icon path resolving issues in React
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

const MapBoundsUpdater = ({ places }) => {
    const map = useMap();
    useEffect(() => {
        if (!places || places.length === 0) return;
        const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }, [places, map]);
    return null;
};

const TrustMap = () => {
    const location = useLocation();
    const { allComplaints, allPlaces } = useAuth();
    
    const filterCity = location.state?.filterCity || "All Cities";
    const filterCategory = location.state?.filterCategory || "All";

    const filteredMapPlaces = useMemo(() => {
        return allPlaces.filter(place => {
            const matchesCity = filterCity === "All Cities" || place.city.toLowerCase() === filterCity.toLowerCase();
            const matchesCategory = filterCategory === "All" || place.category === filterCategory;
            return matchesCity && matchesCategory;
        });
    }, [filterCity, filterCategory, allPlaces]);

    const topLandmarks = useMemo(() => {
        return [...allPlaces].sort((a,b) => parseFloat(b.trustScore) - parseFloat(a.trustScore)).slice(0, 4);
    }, [allPlaces]);
    
    const highPriorityComplaints = allComplaints.filter(c => c.priority === 'HIGH').length;

    return (
        <React.Fragment>
            <div className="mb-10">
                <h2 className="text-4xl font-extrabold text-on-surface font-headline tracking-tight mb-2">Trust Map Dashboard</h2>
                <p className="text-on-surface-variant max-w-2xl">Official dashboard tailored for local citizens. Visual intelligence summary of tourism integrity and verified establishment performance across the Republic.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border-l-4 border-primary hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-4">
                        <span className="p-3 bg-primary-fixed text-primary rounded-lg material-symbols-outlined">inbox</span>
                        <span className="text-primary font-bold text-sm">Live System</span>
                    </div>
                    <div className="text-3xl font-bold text-on-surface font-headline mb-1">{allComplaints.length}</div>
                    <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">Total Complaints</div>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border-l-4 border-error hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-4">
                        <span className="p-3 bg-error-container text-error rounded-lg material-symbols-outlined">warning</span>
                        <span className="text-error font-bold text-sm">Action Required</span>
                    </div>
                    <div className="text-3xl font-bold text-on-surface font-headline mb-1">{highPriorityComplaints}</div>
                    <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">High Priority Alerts</div>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border-l-4 border-secondary hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-4">
                        <span className="p-3 bg-secondary-container text-on-secondary-container rounded-lg material-symbols-outlined">stars</span>
                        <span className="text-secondary font-bold text-sm">Active Shield</span>
                    </div>
                    <div className="text-3xl font-bold text-on-surface font-headline mb-1">{allPlaces.length}</div>
                    <div className="text-sm font-medium text-on-surface-variant uppercase tracking-wider">Verified Places</div>
                </div>
            </div>

            {/* FULL WIDTH MAP SECTION */}
            <section className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 mb-12">
                <div className="px-8 py-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-blue-900 bg-blue-100 p-2 rounded-lg">public</span>
                        <h3 className="font-headline font-extrabold text-blue-900 text-xl tracking-tight">Geographic Integrity Map</h3>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-4 py-1.5 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Live Sync
                        </span>
                    </div>
                </div>
                <div className="p-1">
                    <div className="relative h-[600px] w-full rounded-b-xl overflow-hidden z-0 bg-slate-100">
                        <MapContainer center={[26.8206, 30.8025]} zoom={6} scrollWheelZoom={true} className="w-full h-full z-0">
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <MapBoundsUpdater places={filteredMapPlaces} />
                            {filteredMapPlaces.map((place) => (
                                <Marker key={place.id} position={[place.lat, place.lng]}>
                                    <Popup className="rounded-xl overflow-hidden shadow-lg border-none">
                                        <div className="w-48 text-left">
                                            <img src={place.image} alt={place.name} className="w-full h-24 object-cover rounded-t-lg" />
                                            <div className="p-3">
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#a88235] mb-1 block">{place.city}</span>
                                                <h4 className="font-bold text-[#0d2a5a] mb-1 leading-tight">{place.name}</h4>
                                                <div className="flex justify-between items-center mt-3 mb-2 pt-2 border-t border-slate-100">
                                                    <span className="font-bold text-[#a88235] text-xs flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-[14px]">shield</span>
                                                        {place.trustScore}
                                                    </span>
                                                    <Link to={`/place/${place.id}`} className="text-[#0d2a5a] hover:underline text-[10px] font-bold">Verify Data</Link>
                                                </div>
                                                <a href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`} target="_blank" rel="noreferrer" className="bg-[#0d2a5a] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg mt-1 w-full flex items-center justify-center gap-1 hover:bg-blue-800 transition-colors shadow-sm active:scale-95">
                                                    <span className="material-symbols-outlined text-[12px]">directions</span>
                                                    View on Google Maps
                                                </a>
                                            </div>
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>

                        {(filterCity !== "All Cities" || filterCategory !== "All") && (
                            <div className="absolute top-4 right-4 bg-[#0d2a5a] text-white p-3 rounded-xl shadow-xl border border-blue-800 z-[1000]">
                                <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest block mb-2">Active Map Filters</span>
                                <div className="flex gap-2">
                                    <span className="bg-yellow-500 text-[#0d2a5a] text-xs font-bold px-2 py-1 rounded">{filterCity}</span>
                                    <span className="bg-blue-800 text-white border border-blue-600 text-xs font-bold px-2 py-1 rounded">{filterCategory}</span>
                                </div>
                                <div className="mt-3 text-xs font-bold text-blue-100">
                                    Displaying <span className="text-yellow-500">{filteredMapPlaces.length}</span> sites
                                </div>
                            </div>
                        )}
                        
                        {/* Map Sub-Stats Overlay */}
                        <div className="absolute bottom-6 left-6 flex flex-col gap-3 z-[1000] w-64">
                            <div className="flex items-center justify-between p-4 bg-white/95 backdrop-blur-sm shadow-lg rounded-xl border border-slate-200">
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-[#0d2a5a] rounded-full"></div>
                                    <div>
                                        <div className="font-bold text-slate-800 text-sm">Cairo Zone</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase">{Math.floor(allPlaces.length * 0.4)} Verified Sites</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-white/95 backdrop-blur-sm shadow-lg rounded-xl border border-slate-200">
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-yellow-500 rounded-full"></div>
                                    <div>
                                        <div className="font-bold text-slate-800 text-sm">Luxor District</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase">{Math.floor(allPlaces.length * 0.25)} Verified Sites</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* NEW TOP-RATED INTEGRITY LANDMARKS */}
            <section className="mb-16">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-3xl font-bold text-[#0d2a5a] font-headline tracking-tight">Top-Rated Integrity Landmarks</h3>
                        <p className="text-sm text-slate-600 mt-2">Verified tourist spots with the absolute highest safety, honesty, and satisfaction scores.</p>
                    </div>
                    <span className="px-4 py-2 bg-[#0d2a5a] text-yellow-500 text-xs font-bold uppercase tracking-widest rounded-lg flex items-center gap-2 shadow-lg">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        Official Certification
                    </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {topLandmarks.map((landmark) => (
                        <Link to={`/place/${landmark.id}`} key={landmark.id} className="bg-[#0d2a5a] rounded-2xl overflow-hidden shadow-xl shadow-blue-900/20 border border-blue-900/50 hover:-translate-y-2 hover:shadow-2xl transition-all flex flex-col group relative">
                            {/* Score Badge */}
                            <div className="absolute top-4 right-4 bg-yellow-500 text-[#0d2a5a] text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-lg z-10 flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">stars</span>
                                {landmark.trustScore}
                            </div>
                            
                            <div className="h-44 overflow-hidden relative">
                                <img src={landmark.image} alt={landmark.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 sepia-[.2]" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d2a5a] via-[#0d2a5a]/50 to-transparent"></div>
                            </div>
                            
                            <div className="p-6 flex flex-col flex-1 bg-[#0d2a5a] relative">
                                <div className="mt-[-1rem]">
                                    <h4 className="text-xl font-bold text-white leading-tight mb-2 font-headline">{landmark.name}</h4>
                                    <p className="text-xs text-yellow-500 font-bold uppercase tracking-widest mb-4 flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px]">location_on</span>
                                        {landmark.city}
                                    </p>
                                </div>
                                <div className="mt-auto pt-4 border-t border-blue-800/50 flex items-center justify-between">
                                    <span className="text-blue-100 text-[10px] font-bold uppercase tracking-wider bg-blue-900/80 px-2 py-1 rounded">High Integrity</span>
                                    <span className="material-symbols-outlined text-yellow-500 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <section className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="material-symbols-outlined text-primary p-2 bg-primary-fixed rounded-lg">psychology</span>
                        <h3 className="font-headline font-bold text-on-surface text-xl">Command AI Insights</h3>
                    </div>
                    <div className="space-y-6">
                        <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d2a5a]">Complaints Delta</span>
                                <span className="text-xs font-semibold text-[#0d2a5a]">Live Sync</span>
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed font-medium">System identified <span className="font-bold text-error">{highPriorityComplaints} active high-priority flags</span>. Overall trust scores in Giza remain remarkably stable despite seasonal volume.</p>
                        </div>
                        <div className="p-4 rounded-xl bg-yellow-50/50 border border-yellow-200/50">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#a88235]">Sentiment Shift</span>
                                <span className="text-xs font-semibold text-[#a88235]">82% Conf.</span>
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed font-medium">Luxor reviews trending 15% more positive following the recent 'Trust Shield' certification rollout for local guides.</p>
                        </div>
                    </div>
                </section>

                <section className="bg-gradient-to-br from-[#0d2a5a] to-[#1a3f7a] p-10 rounded-2xl shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10 h-full flex flex-col justify-center">
                        <h4 className="text-2xl font-headline font-bold mb-4 flex items-center gap-3 text-yellow-500">
                            <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: '\'FILL\' 1'}}>shield</span>
                            National Trust Shield
                        </h4>
                        <p className="text-blue-100 text-sm mb-8 leading-relaxed max-w-md">Currently <strong>{placesData.length}</strong> establishments are fully verified and monitored. Real-time data ensures tourist safety and preserves the integrity of Egyptian heritage sites across all governorates.</p>
                        <div className="flex -space-x-3 overflow-hidden ml-2">
                            <img alt="Admin 1" className="inline-block h-12 w-12 rounded-full ring-4 ring-[#0d2a5a]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-BqMKiXoRzLH1_DJP0y24DYUjyVE2pIa8KJupER1DsQ9aXGrpBrF7E49wFDn3U8ylBgNqJlnRUlDTiZiTXXr-Jrn8cfL4hxR48vinG_YJJkjgjM2TGxjzff73U0mVhtuI8qg6hEZqTskUO07eEnJPSpb6XkT9ix467QQJlB-0kd2pBVZPsN1X7wY4eZ1cbShxRTKYiA8hjlFJL2uHABe9HyfyxWNvV-_Bjm26pfMSaJseLJmhE28cSsr1sedhAPpsUyOyMigxNS92"/>
                            <img alt="Admin 2" className="inline-block h-12 w-12 rounded-full ring-4 ring-[#0d2a5a]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxY5qhIearGQufgu0q-nUsLedJqebmwDierZnlCs4KFzTezYDbxfmqsFBLYi9lzmr5aLuvxI-FD6aHdCeGXO8mjF9BFZQLVAzkFXX3ByMNAs_BMW1BFdvx6csXGicdUbIK_hW7Ha22IK55QNuqMyYG3hMG_afzVKoJiHvWuvLVw6hX8O4OVD9lPdP5RcukBOKvPZLz1gp0Rfhl4_AuuV8T5FWsx2iaY89s2TZ58mpeTy-8KsMg2JytUrJGfDnFMN4JuUjc6OUcEOyX"/>
                            <div className="h-12 w-12 rounded-full ring-4 ring-[#0d2a5a] bg-yellow-500 text-[#0d2a5a] flex items-center justify-center text-xs font-black shadow-inner">+24</div>
                        </div>
                    </div>
                    {/* Decorative Background Elements */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
                    <span className="material-symbols-outlined absolute -bottom-10 -right-10 text-[200px] text-white/5 pointer-events-none" style={{fontVariationSettings: '\'FILL\' 1'}}>verified_user</span>
                </section>
            </div>

        </React.Fragment>
    );
};

export default TrustMap;
