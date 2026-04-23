import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const VerifiedGuides = () => {
    const { user, allUsers, allBookings, submitBooking, dismissBooking } = useAuth();
    const [activeCategory, setActiveCategory] = useState("All Categories");
    const [selectedGuide, setSelectedGuide] = useState(null);
    const [requestMessage, setRequestMessage] = useState("");
    const [dispatchStatus, setDispatchStatus] = useState("idle");
    const [visiblePhones, setVisiblePhones] = useState({});

    const categories = ["All Categories", "Egyptology", "Adventure & Safari", "Modern Culture", "Coptic & Islamic Heritage"];

    const myBookings = allBookings ? allBookings.filter(b => b.touristId === user?.id) : [];

    const activeGuides = allUsers.filter(u => u.role === 'tour_guide' && u.status === 'verified');

    const filteredGuides = activeCategory === "All Categories" 
        ? activeGuides 
        : activeGuides.filter(guide => guide.specialization === activeCategory);

    return (
        <React.Fragment>
            <div className="p-8 space-y-12">
                <section className="max-w-4xl">
                    <h3 className="text-display-md font-headline text-on-surface mb-4">Egypt's Finest Curators</h3>
                    <p className="text-lg text-on-surface-variant leading-relaxed font-medium">Every guide listed here holds an active license from the Egyptian Ministry of Tourism & Antiquities. Authenticity is our priority, heritage is our passion.</p>
                </section>

                <div className="flex flex-wrap gap-4 items-center">
                    {categories.map((category) => (
                        <button 
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors outline-none flex items-center gap-2 ${
                                activeCategory === category 
                                ? 'bg-primary text-white font-semibold shadow-md' 
                                : 'bg-surface-container-highest text-on-surface hover:bg-surface-bright'
                            }`}
                        >
                            {category === "All Categories" && <span className="material-symbols-outlined text-sm">filter_list</span>}
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredGuides.map(guide => {
                        const booking = myBookings.find(b => b.guideId === guide.id);
                        let cardStyle = "border-slate-100 bg-surface-container-lowest hover:shadow-xl";
                        if (booking?.status === 'pending') cardStyle = "border-blue-300 bg-blue-50/50 shadow-md";
                        if (booking?.status === 'accepted') cardStyle = "border-emerald-400 bg-emerald-50/80 shadow-lg";
                        if (booking?.status === 'rejected') cardStyle = "border-red-300 bg-red-50/30";

                        return (
                        <div key={guide.id} className={`guide-card group p-6 rounded-3xl transition-all duration-300 shadow-sm border-2 flex flex-col relative ${cardStyle}`}>
                            {booking?.status === 'accepted' && (
                                <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden pointer-events-none z-10">
                                    <div className="bg-emerald-500 text-white text-[10px] uppercase font-extrabold tracking-widest text-center py-2 shadow-sm transform rotate-45 absolute top-6 -right-8 w-40">
                                        Approved
                                    </div>
                                </div>
                            )}
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md border-4 border-white bg-slate-100 shrink-0">
                                    {guide.photo ? (
                                        <img alt={guide.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={guide.photo}/>
                                    ) : (
                                        <span className="material-symbols-outlined text-4xl text-slate-400 w-full h-full flex items-center justify-center">person_search</span>
                                    )}
                                </div>
                                
                                <div className="relative group/badge">
                                    <div className="bg-secondary-container/30 text-on-secondary-container px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-secondary/20 cursor-default">
                                        <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                                        <span className="text-[10px] font-extrabold tracking-widest uppercase">CERTIFIED {guide.verifiedAt || new Date().getFullYear()}</span>
                                    </div>
                                    <div className="absolute w-48 right-0 -top-12 opacity-0 group-hover/badge:opacity-100 group-hover/badge:-translate-y-2 transition-all duration-300 pointer-events-none z-10 bg-[#001736] text-white text-[10px] uppercase tracking-wider font-bold p-2 rounded-lg text-center shadow-xl after:content-[''] after:absolute after:top-full after:right-8 after:-ml-2 after:border-4 after:border-solid after:border-transparent after:border-t-[#001736]">
                                        Identity & License Verified by the Egyptian Ministry of Tourism & Antiquities.
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col flex-1">
                                <h4 className="text-xl font-headline font-extrabold text-primary mb-1">{guide.name}</h4>
                                <p className="text-sm text-slate-500 font-bold mb-4 flex items-center gap-1 uppercase tracking-wider">
                                    <span className="material-symbols-outlined text-sm text-secondary">workspace_premium</span> {guide.specialization || "Sovereign Guide"}
                                </p>
                                <div className="space-y-3 flex-1">
                                    <div className="flex flex-wrap gap-2">
                                        <span className="bg-slate-100 border border-slate-200 px-2 py-1 rounded text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">LICENSE {guide.licenseId || guide.id.split('_')[1] || "MTA-000"}</span>
                                        {guide.languages && guide.languages.length > 0 ? guide.languages.map(lang => (
                                            <span key={lang} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-[10px] font-extrabold tracking-wider uppercase">{lang}</span>
                                        )) : (
                                            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-[10px] font-extrabold tracking-wider uppercase">Arabic</span>
                                        )}
                                    </div>
                                    <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3 font-medium mt-3">
                                        {guide.description || `Certified expert specializing in ${guide.specialization || "Tourism"}, dedicated to providing a secure and authentic Egyptian experience.`}
                                    </p>
                                </div>
                                <div className="mt-6 pt-5 border-t border-surface-container flex items-center justify-between">
                                    <span className="text-primary font-extrabold text-lg flex items-center gap-1 shrink-0 mr-4">
                                        <span className="material-symbols-outlined text-yellow-500 text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                                        {guide.rating || "5.0"}
                                    </span>
                                    
                                    {user?.role === "tourist" ? (
                                        booking ? (
                                            booking.status === 'pending' ? (
                                                <div className="bg-blue-100 text-blue-700 px-4 py-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2 w-full text-center uppercase tracking-widest shadow-sm">
                                                    <span className="material-symbols-outlined text-[16px] animate-spin opacity-80">sync</span> Waiting for Guide
                                                </div>
                                            ) : booking.status === 'accepted' ? (
                                                <button onClick={() => setVisiblePhones(prev => ({...prev, [guide.id]: !prev[guide.id]}))} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md active:scale-95 flex items-center gap-2 justify-center w-full">
                                                    {visiblePhones[guide.id] ? booking.guidePhone : "View Phone Number"}
                                                    <span className="material-symbols-outlined text-[16px]">{visiblePhones[guide.id] ? 'visibility_off' : 'call'}</span>
                                                </button>
                                            ) : (
                                                <div className="flex gap-2 items-center w-full">
                                                    <div className="bg-red-100 text-red-700 px-4 py-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 flex-1 outline-none text-center shadow-sm">
                                                        <span className="material-symbols-outlined text-[16px]">cancel</span> Request Declined
                                                    </div>
                                                    <button onClick={() => dismissBooking(booking.id)} className="w-10 h-10 flex items-center justify-center bg-white text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-xl transition-all shadow-sm shrink-0" title="Dismiss Rejection">
                                                        <span className="material-symbols-outlined text-[18px]">delete</span>
                                                    </button>
                                                </div>
                                            )
                                        ) : (
                                            <button onClick={() => setSelectedGuide(guide)} className="bg-[#002B5C] hover:bg-[#001736] text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 w-full">
                                                Request Services
                                            </button>
                                        )
                                    ) : (
                                        <div className="bg-slate-100 text-slate-400 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-not-allowed justify-center w-full" title="Booking locked to Tourist role only">
                                            <span className="material-symbols-outlined text-sm">lock</span> Read-Only
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )})}
                    
                </div>
            </div>

            {selectedGuide && user?.role === "tourist" && (
                <div className="fixed inset-0 bg-[#001736]/80 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setSelectedGuide(null)}>
                    <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl relative border-4 border-[#002B5C]/30 animate-in fade-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                        
                        <div className="bg-[#001736] p-8 text-center relative overflow-hidden shrink-0">
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white mb-3 shadow-lg bg-white">
                                    {selectedGuide.photo ? (
                                        <img src={selectedGuide.photo} alt={selectedGuide.name} className="w-full h-full object-cover"/>
                                    ) : (
                                        <span className="material-symbols-outlined text-4xl text-slate-300 w-full h-full flex items-center justify-center">person</span>
                                    )}
                                </div>
                                <h3 className="font-extrabold text-white font-headline text-2xl">{selectedGuide.name}</h3>
                                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mt-1">Official Ministry Request</p>
                            </div>
                            <div className="absolute inset-0 opacity-10">
                                <span className="material-symbols-outlined text-[200px] absolute -top-10 -right-10 pointer-events-none">approval</span>
                            </div>
                        </div>
                        
                        <div className="p-8 text-center bg-white flex-1 overflow-y-auto">
                            <div className="flex bg-slate-50 border border-slate-100 p-4 rounded-xl mb-6 items-center justify-between text-left gap-4">
                                <div>
                                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Standard Rate</p>
                                    <p className="text-secondary font-bold">{selectedGuide.price || "EGP 1,200"}</p>
                                </div>
                                <div className="h-8 w-px bg-slate-200"></div>
                                <div className="text-right">
                                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Languages Array</p>
                                    <p className="text-[#001736] font-bold text-xs">{(selectedGuide.languages || []).join(", ") || "Arabic"}</p>
                                </div>
                            </div>
                            
                            <textarea 
                                className="w-full bg-surface-container-lowest border border-slate-200 rounded-xl p-4 text-sm font-medium text-slate-700 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none mb-6" 
                                rows="4" 
                                value={requestMessage}
                                onChange={(e) => setRequestMessage(e.target.value)}
                                placeholder={`Briefly describe your route requirements, dates, and what you wish to see with ${selectedGuide.name.split(" ")[0]}...`}
                            ></textarea>

                            <button onClick={() => {
                                submitBooking(user, selectedGuide.id, requestMessage);
                                setDispatchStatus("success");
                                setTimeout(() => {
                                    setSelectedGuide(null);
                                    setRequestMessage("");
                                    setDispatchStatus("idle");
                                }, 1800);
                            }} className="w-full bg-[#002B5C] text-white font-bold py-4 rounded-xl hover:bg-[#001736] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-wide text-xs relative overflow-hidden">
                                {dispatchStatus === 'success' ? (
                                    <React.Fragment>
                                        <div className="absolute inset-0 bg-emerald-500 z-0"></div>
                                        <span className="material-symbols-outlined text-[16px] relative z-10 text-white">done_all</span> <span className="relative z-10 text-white">Request Sent Successfully</span>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <span className="material-symbols-outlined text-sm">send</span> Dispatch Official Request
                                    </React.Fragment>
                                )}
                            </button>
                            <p className="text-[10px] font-medium text-slate-400 mt-4 px-4 text-center">
                                By dispatching this request, you agree to the Supreme Council's Tourist-Guide liability framework. The guide will be alerted via standard secure routing.
                            </p>
                        </div>

                        <button onClick={() => setSelectedGuide(null)} className="absolute top-4 right-4 z-50 w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all outline-none">
                            <span className="material-symbols-outlined text-white text-lg">close</span>
                        </button>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

export default VerifiedGuides;
