import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MyTrip = () => {
    const { user, allBookings, savedPlaces, allPlaces, removePlace } = useAuth();
    
    // Dynamic derivations
    const confirmedGuides = allBookings ? allBookings.filter(b => b.touristId === user?.id && b.status === "accepted") : [];
    const itineraryPlaces = savedPlaces ? savedPlaces.map(id => allPlaces.find(p => p.id === id)).filter(Boolean) : [];
    return (
        <React.Fragment>
            

<section className="mb-12 grid grid-cols-12 gap-8">
<div className="col-span-8 relative overflow-hidden rounded-full h-64 flex items-end p-10 group">
<img alt="Great Pyramids of Giza" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="majestic wide angle view of the Great Pyramids of Giza at sunrise with warm golden light and clear desert skies" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6S4nq5OgyVtrdxG63KCesdVmg6uPMQhLR0UFj_mE9JZjZjJLDSqOfUTQsaxBhpsO0km0Whg-OlHZIcLV-08UVw2IObvxb71gYtCA0Wqr0SguGwMdcgjkr8O6z7sFJ06c7l0xPdAPYuNLimMCRvXxus-NbWeDjsFWQTB7506iEgL7ps2Zs-oZr3eIFmPOKElvoftZA7ft_C6UZTWpBB_GSlgSDH62EP94IMB3Ju3LSa-ZBMEE3EQ9lPOu3B2GX3-0UeQkmYy1dK4RN"/>
<div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
<div className="relative z-10 text-white">
<span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-fixed text-xs font-bold rounded-full mb-4 uppercase tracking-widest">Active Trip</span>
<h2 className="text-4xl font-extrabold font-headline mb-2">Grand Egyptian Expedition</h2>
<p className="text-white/80 font-medium italic">Oct 12 - Oct 24, 2023 • Cairo, Luxor, Aswan</p>
</div>
</div>
<div className="col-span-4 bg-surface-container-lowest rounded-full p-8 flex flex-col justify-between shadow-sm">
<div>
<p className="text-sm font-bold text-primary mb-1 uppercase tracking-tighter">Budget Utilization</p>
<h3 className="text-3xl font-extrabold text-primary font-headline">$4,850 <span className="text-sm font-normal text-on-surface-variant">/ $6,000</span></h3>
</div>
<div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full w-[80%]"></div>
</div>
<div className="flex justify-between items-end">
<div className="space-y-1">
<p className="text-xs text-on-surface-variant font-medium">Daily Average</p>
<p className="text-lg font-bold text-primary">$404.16</p>
</div>
<button className="bg-primary hover:primary-container text-white px-6 py-2 rounded-full font-bold text-sm transition-all transform hover:-translate-y-1">
                        View Report
                    </button>
</div>
</div>
</section>

<div className="grid grid-cols-12 gap-8 items-start">

<div className="col-span-7 space-y-8">
<div className="flex justify-between items-center mb-4">
<h3 className="text-2xl font-bold font-headline text-primary">Active Itinerary</h3>
<div className="flex gap-2">
<button className="p-2 rounded-full hover:bg-surface-container-high text-outline transition-all"><span className="material-symbols-outlined" data-icon="calendar_month">calendar_month</span></button>
<button className="p-2 rounded-full hover:bg-surface-container-high text-outline transition-all"><span className="material-symbols-outlined" data-icon="share">share</span></button>
</div>
</div>
                        <div className="space-y-0 relative">
                            {itineraryPlaces.length === 0 ? (
                                <div className="text-center p-12 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                                    <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">account_tree</span>
                                    <h4 className="text-lg font-bold text-primary mb-2">Your itinerary is empty.</h4>
                                    <p className="text-slate-500 font-medium text-sm mb-6 max-w-sm mx-auto">Start adding verified places from the sovereign directory to plan your trip.</p>
                                    <Link to="/verified-places" className="inline-flex bg-primary hover:bg-[#001736] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md active:scale-95 items-center gap-2">
                                        <span className="material-symbols-outlined text-[18px]">explore</span> Discover Places
                                    </Link>
                                </div>
                            ) : (
                                <React.Fragment>
                                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-surface-container-high"></div>
                                    
                                    {itineraryPlaces.map((place, index) => (
                                        <div key={place.id} className="relative pl-16 pb-12 group">
                                            <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-secondary text-white border-4 border-surface shadow-sm z-10 transition-transform group-hover:scale-125 flex items-center justify-center"></div>
                                            <div className="bg-surface-container-lowest p-6 rounded-3xl transition-all group-hover:bg-surface-bright shadow-sm border border-slate-100 flex items-start gap-4">
                                                <img src={place.image} alt={place.name} className="w-24 h-24 rounded-2xl object-cover shrink-0 shadow-sm" />
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <span className="text-[10px] font-extrabold text-secondary uppercase tracking-widest bg-secondary/10 px-2 py-0.5 rounded">{place.city}</span>
                                                        <button onClick={() => removePlace(place.id)} className="text-slate-300 hover:text-red-500 transition-colors bg-white hover:bg-red-50 w-8 h-8 rounded-full flex items-center justify-center shadow-sm" title="Remove from Itinerary">
                                                            <span className="material-symbols-outlined text-[18px]">close</span>
                                                        </button>
                                                    </div>
                                                    <h4 className="text-xl font-bold text-primary font-headline leading-tight">{place.name}</h4>
                                                    <p className="text-on-surface-variant text-xs mt-2 leading-relaxed line-clamp-2">{place.description}</p>
                                                    
                                                    <div className="mt-4 flex gap-3">
                                                        <div className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-[9px] font-extrabold uppercase tracking-widest border border-emerald-100 flex items-center gap-1 w-max">
                                                            <span className="material-symbols-outlined text-[12px]">verified</span> Ministry Verified
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </React.Fragment>
                            )}
                        </div>
</div>

<div className="col-span-5 space-y-8">

<div className="bg-primary-container text-white rounded-full p-8 shadow-xl">
<div className="flex items-center gap-3 mb-6">
<span className="material-symbols-outlined text-secondary-container" data-icon="lock" data-weight="fill">lock</span>
<h3 className="text-xl font-bold font-headline">Trip Essentials</h3>
</div>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 bg-white/10 rounded-full border border-white/5 hover:bg-white/20 transition-all cursor-pointer">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="passport">travel</span>
<div>
<p className="text-sm font-bold">E-Passport Copy</p>
<p className="text-[10px] text-white/60 uppercase">Verified Government ID</p>
</div>
</div>
<span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
</div>
<div className="flex items-center justify-between p-4 bg-white/10 rounded-full border border-white/5 hover:bg-white/20 transition-all cursor-pointer">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="sticky_note_2">sticky_note_2</span>
<div>
<p className="text-sm font-bold">Entry Visa (Single Entry)</p>
<p className="text-[10px] text-white/60 uppercase">Valid until Dec 15</p>
</div>
</div>
<span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
</div>
<div className="flex items-center justify-between p-4 bg-white/10 rounded-full border border-white/5 hover:bg-white/20 transition-all cursor-pointer">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="health_and_safety">health_and_safety</span>
<div>
<p className="text-sm font-bold">Travel Insurance</p>
<p className="text-[10px] text-white/60 uppercase">Policy #MT-99201-X</p>
</div>
</div>
<span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
</div>
</div>
</div>

<div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm">
    <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold font-headline text-primary">Your Verified Guides</h3>
        <Link className="text-xs font-bold text-secondary uppercase tracking-widest hover:text-primary transition" to="/verified-guides">Find Guides</Link>
    </div>
    
    <div className="space-y-4">
        {confirmedGuides.length === 0 ? (
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="material-symbols-outlined text-3xl text-slate-300 mb-2">person_search</span>
                <p className="text-sm font-bold text-slate-500">No active guides secured.</p>
            </div>
        ) : (
            confirmedGuides.map(booking => (
                <div key={booking.id} className="flex items-center gap-5 p-4 bg-surface rounded-[2rem] transition-all border border-emerald-100 shadow-sm relative overflow-hidden">
                    <div className="absolute pointer-events-none top-0 right-0 w-32 h-32">
                        <div className="bg-emerald-500 text-white text-[8px] uppercase font-extrabold tracking-widest text-center py-1 shadow-sm transform rotate-45 absolute top-5 -right-10 w-40">
                            Approved
                        </div>
                    </div>
                    <img alt={booking.guideName} className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-sm bg-slate-100 z-10" src={booking.guidePhoto || "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"}/>
                    <div className="flex-1 z-10 w-full overflow-hidden">
                        <p className="text-sm font-extrabold text-primary hover:text-secondary cursor-pointer transition-colors w-max">{booking.guideName}</p>
                        <p className="text-[10px] text-on-surface-variant mb-2 uppercase tracking-widest font-extrabold">{booking.date} • Secured</p>
                        <div className="flex items-center gap-3">
                            <span className="text-[11px] font-extrabold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-200 shadow-inner flex items-center gap-1"><span className="material-symbols-outlined text-[12px] opacity-70">shield_locked</span> {booking.guidePhone}</span>
                            <button className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-white shadow-sm hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-xs">chat</span>
                            </button>
                        </div>
                    </div>
                </div>
            ))
        )}
    </div>
</div>

<div className="space-y-4">
<div className="flex items-center justify-between px-2">
<h3 className="text-lg font-bold font-headline text-primary">Next Stop</h3>
<Link className="text-xs font-bold text-secondary uppercase" to="#">All Bookings</Link>
</div>

<div className="relative overflow-hidden rounded-full h-40 group cursor-pointer shadow-lg">
<img alt="Luxor Hotel" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" data-alt="luxury hotel pool at dusk with illuminated palm trees and classical architecture in the background overlooking the Nile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0ChsYE9xEgBoKYmCHkBaYKs_wur9UqvnjmIhJjjUJRjU1WtGLBVKqejHfd4X6-b57kTVvG1p7onBjbYHbv2GfT3x7LTWubYVw9cWk_zAvSfh4H_qqu_Uvmq8R3-w3aV9XTcz7k9vSytBUMczGlQBrl6Zouk698s3GSrhUXYfNd1mqCq7T7T32HT7JQyiB3WLMSjUeb46QCUJJgNCFo1UCJhaWyPVg918uc9lVymtL093I73YKI6sX5--nlDTWR6r4NbBAd-gcJriL"/>
<div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent"></div>
<div className="relative z-10 h-full flex flex-col justify-center p-8">
<p className="text-secondary-container text-[10px] font-black uppercase tracking-widest mb-1">Luxor • Oct 16</p>
<h4 className="text-white text-xl font-bold font-headline">Winter Palace Heritage</h4>
<p className="text-white/70 text-xs">Royal Suite • 3 Nights</p>
</div>
</div>
</div>

<div className="bg-surface-container-high rounded-full p-8 border-none">
<div className="flex justify-between items-center mb-4">
<p className="font-bold text-primary">Expense Tracker</p>
<span className="material-symbols-outlined text-primary" data-icon="trending_up">trending_up</span>
</div>
<div className="space-y-3">
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Accommodation</span>
<span className="font-bold">$2,200</span>
</div>
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Tours &amp; Experiences</span>
<span className="font-bold">$1,450</span>
</div>
<div className="flex justify-between text-sm">
<span className="text-on-surface-variant">Fine Dining</span>
<span className="font-bold">$1,200</span>
</div>
</div>
<button className="w-full mt-6 py-3 bg-white text-primary font-bold text-sm rounded-full shadow-sm hover:shadow-md transition-all border border-slate-200 hover:bg-slate-50">
                        View Details
                    </button>
</div>
</div>
</div>

        </React.Fragment>
    );
};

export default MyTrip;
