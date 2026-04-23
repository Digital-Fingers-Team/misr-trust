import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PlaceDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, allPlaces } = useAuth();
    
    const place = useMemo(() => {
        return allPlaces.find(p => p.id === parseInt(id));
    }, [id, allPlaces]);

    if (!place) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-surface-container-lowest dark:bg-slate-900 transition-colors">
                <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">location_off</span>
                <p className="text-xl text-slate-500 font-bold dark:text-slate-400">Place not found.</p>
                <button onClick={() => navigate('/verified-places')} className="mt-6 px-6 py-2 bg-primary text-white font-bold rounded-xl">Return to Registry</button>
            </div>
        );
    }

    // Generate random mock trust metrics based on the overall score
    const scoreVal = parseFloat(place.trustScore);
    const safetyScore = (scoreVal - (Math.random() * 2)).toFixed(1);
    const pricingScore = (scoreVal - (Math.random() * 5)).toFixed(1);

    return (
        <section className="min-h-screen bg-surface-container-lowest dark:bg-slate-900 transition-colors pt-20">
            {/* Hero Image Header */}
            <div className="relative w-full h-[50vh] min-h-[400px]">
                <div className="absolute inset-0 bg-black/40 z-10 dark:bg-black/60"></div>
                <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 w-full z-20 p-10 pb-16 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="bg-primary px-3 py-1 text-white text-xs font-bold rounded-full uppercase tracking-wider">{place.city}</span>
                                <span className="bg-white/20 backdrop-blur-md px-3 py-1 text-white text-xs font-bold rounded-full uppercase tracking-wider border border-white/30">{place.category}</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tight">{place.name}</h1>
                            <div className="flex items-center gap-2 text-emerald-400">
                                <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                                <span className="font-bold tracking-widest uppercase text-sm">Official verified selection</span>
                            </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center min-w-[200px]">
                            <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">Global Trust Score</p>
                            <div className="text-5xl font-black text-white">{place.trustScore}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-6xl mx-auto px-10 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12 -mt-8 relative z-30">
                {/* Left Column: Description & Details */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <h2 className="text-2xl font-extrabold text-primary dark:text-white mb-6 font-headline tracking-tight">About this destination</h2>
                        <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">{place.description}</p>
                        
                        <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-slate-100 dark:border-slate-700">
                            <div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Rating</span>
                                <div className="flex items-center gap-1 text-amber-500">
                                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                                    <span className="font-bold text-xl text-slate-800 dark:text-white">{place.rating} / 5.0</span>
                                </div>
                            </div>
                            <div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 block">Status</span>
                                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                    <span className="material-symbols-outlined">how_to_reg</span>
                                    <span className="font-bold text-lg">Active & Monitored</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-extrabold text-primary dark:text-white font-headline tracking-tight">Integrity Breakdown</h2>
                            <span className="px-3 py-1 bg-surface-container-low dark:bg-slate-900 text-xs font-bold rounded-md">Last updated: Today</span>
                        </div>
                        
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">
                                    <span>Physical Safety Index</span>
                                    <span>{safetyScore}%</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                                    <div className="bg-primary dark:bg-blue-500 h-full rounded-full" style={{width: `${safetyScore}%`}}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">
                                    <span>Pricing Transparency</span>
                                    <span>{pricingScore}%</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full rounded-full" style={{width: `${pricingScore}%`}}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">
                                    <span>Accessibility</span>
                                    <span>92.4%</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
                                    <div className="bg-indigo-400 h-full rounded-full" style={{width: `92.4%`}}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Actions & Map Preview */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <h3 className="font-bold text-slate-800 dark:text-white mb-4">Location Summary</h3>
                        <div className="h-48 rounded-xl bg-slate-100 dark:bg-slate-700 mb-4 overflow-hidden relative border border-slate-200 dark:border-slate-600 flex items-center justify-center">
                            <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-500 mb-2">map</span>
                            <span className="absolute bottom-2 text-xs font-bold text-slate-400">Map Interface Ready</span>
                        </div>
                        <button onClick={() => navigate('/trust-map', {state: { filterCity: place.city }})} className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-sm">location_on</span> View on Heatmap
                        </button>
                    </div>

                    <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-900/50">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400" style={{fontVariationSettings: "'FILL' 1"}}>security</span>
                            <h3 className="font-bold text-indigo-900 dark:text-indigo-300">Government Guarantee</h3>
                        </div>
                        <p className="text-sm text-indigo-800 dark:text-indigo-400/80 leading-relaxed">
                            This establishment operates under the strict regulations of the Egyptian Ministry of Tourism. Any anomalies in service can be submitted directly through your portal.
                        </p>
                        {user?.role === 'government' && (
                            <button className="mt-4 w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg uppercase tracking-wider">
                                View Full Audit Log
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlaceDetails;
