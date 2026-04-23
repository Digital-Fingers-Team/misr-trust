import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
    const { user, allComplaints, allUsers, allPlaces, resolveComplaint, verifyGuide, addPlace, deletePlace } = useAuth();
    
    // Derived Analytics arrays
    const guides = allUsers.filter(u => u.role === 'tour_guide');
    const pendingGuides = guides.filter(g => g.status === 'pending');
    const activeComplaints = allComplaints.filter(c => c.status !== 'Resolved');

    // UI state toggles
    const [complaintFilter, setComplaintFilter] = useState("ALL");
    const [showAddPlace, setShowAddPlace] = useState(false);
    const [newPlace, setNewPlace] = useState({
        name: "", city: "", category: "Ancient", trustScore: "95.0%", rating: "4.5",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Luxor%2C_Tal_der_K%C3%B6nige_%281995%2C_860x605%29.jpg/960px-thumbnail.jpg",
        description: "", badge: "Verified Heritage", lat: 30.0444, lng: 31.2357
    });

    const handleAddPlace = (e) => {
        e.preventDefault();
        addPlace(newPlace);
        setShowAddPlace(false);
        setNewPlace({
            name: "", city: "", category: "Ancient", trustScore: "95.0%", rating: "4.5",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Luxor%2C_Tal_der_K%C3%B6nige_%281995%2C_860x605%29.jpg/960px-thumbnail.jpg",
            description: "", badge: "Verified Heritage", lat: 30.0444, lng: 31.2357
        });
    };

    const displayedComplaints = complaintFilter === "ALL" 
        ? allComplaints 
        : allComplaints.filter(c => c.senderRole.toUpperCase() === complaintFilter);

    return (
        <div className="space-y-8 pb-12">
            <div className="mb-8 flex justify-between items-start">
                <div>
                    <span className="text-sm font-bold text-secondary uppercase tracking-widest">Command Center</span>
                    <h1 className="text-4xl font-headline font-extrabold text-primary mt-2">Welcome, {user?.name || "Admin"}</h1>
                    <p className="text-on-surface-variant mt-2 max-w-2xl">Manage platform integrity, resolve active reports, and monitor verified places securely from this command center.</p>
                </div>
                <button 
                    onClick={() => setShowAddPlace(true)}
                    className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg active:scale-95"
                >
                    <span className="material-symbols-outlined">add_location</span>
                    Add New Place
                </button>
            </div>

            {showAddPlace && (
                <div className="fixed inset-0 bg-[#001736]/80 backdrop-blur-md z-[1000] flex items-center justify-center p-4" onClick={() => setShowAddPlace(false)}>
                    <div className="bg-white rounded-[2rem] w-full max-w-2xl overflow-hidden shadow-2xl relative border-4 border-[#002B5C]/30 flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
                        <div className="bg-[#001736] p-6 text-white flex justify-between items-center shrink-0">
                            <h3 className="text-2xl font-bold font-headline">Add Verified Destination</h3>
                            <button onClick={() => setShowAddPlace(false)} className="text-white/60 hover:text-white transition-colors">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleAddPlace} className="p-8 space-y-6 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Place Name</label>
                                    <input 
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none" 
                                        value={newPlace.name} onChange={e => setNewPlace({...newPlace, name: e.target.value})} required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">City / Governorate</label>
                                    <input 
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none" 
                                        value={newPlace.city} onChange={e => setNewPlace({...newPlace, city: e.target.value})} required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Category</label>
                                    <select 
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none"
                                        value={newPlace.category} onChange={e => setNewPlace({...newPlace, category: e.target.value})}
                                    >
                                        <option>Ancient</option>
                                        <option>Hotels</option>
                                        <option>Culture</option>
                                        <option>Dining</option>
                                        <option>Shopping</option>
                                        <option>Entertainment</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Trust Score (%)</label>
                                    <input 
                                        className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none" 
                                        value={newPlace.trustScore} onChange={e => setNewPlace({...newPlace, trustScore: e.target.value})} required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Image URL</label>
                                <input 
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none" 
                                    value={newPlace.image} onChange={e => setNewPlace({...newPlace, image: e.target.value})} required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</label>
                                <textarea 
                                    className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm focus:ring-2 focus:ring-primary/10 outline-none h-24" 
                                    value={newPlace.description} onChange={e => setNewPlace({...newPlace, description: e.target.value})} required
                                />
                            </div>
                            <button type="submit" className="w-full bg-[#002B5C] text-white font-bold py-4 rounded-xl hover:bg-[#001736] transition-all shadow-lg uppercase tracking-widest text-xs">
                                Add to Sovereign Directory
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Top Level Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border-l-4 border-error hover:-translate-y-1 transition-transform relative overflow-hidden">
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <span className="material-symbols-outlined text-error">warning</span>
                        <h3 className="font-bold text-on-surface">Active Complaints</h3>
                    </div>
                    <div className="text-4xl font-headline font-extrabold text-primary mb-2 relative z-10">{activeComplaints.length}</div>
                    <span className="text-xs font-bold text-slate-400 relative z-10">Awaiting Resolution</span>
                    <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[100px] text-error/5" style={{fontVariationSettings: "'FILL' 1"}}>report</span>
                </div>
                
                <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border-l-4 border-secondary hover:-translate-y-1 transition-transform relative overflow-hidden">
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                        <h3 className="font-bold text-on-surface">Pending Verifications</h3>
                    </div>
                    <div className="text-4xl font-headline font-extrabold text-primary mb-2 relative z-10">{pendingGuides.length}</div>
                    <span className="text-xs font-bold text-slate-400 relative z-10">Guides requiring audit</span>
                    <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[100px] text-secondary/5" style={{fontVariationSettings: "'FILL' 1"}}>how_to_reg</span>
                </div>
                
                <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border-l-4 border-primary hover:-translate-y-1 transition-transform relative overflow-hidden">
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <span className="material-symbols-outlined text-primary">map</span>
                        <h3 className="font-bold text-on-surface">Verified Places</h3>
                    </div>
                    <div className="text-4xl font-headline font-extrabold text-primary mb-2 relative z-10">{allPlaces.length}</div>
                    <Link to="/trust-map" className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-1 relative z-10">
                        Open Map <span className="material-symbols-outlined text-xs">arrow_forward</span>
                    </Link>
                    <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[100px] text-primary/5" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
                </div>
            </div>
            
            {/* Split layout for the massive functional matrices */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
                
                {/* Verification Hub */}
                <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
                        <div>
                            <h3 className="text-xl font-headline font-extrabold text-primary">Guide Verification Hub</h3>
                            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Entity Enrollment Queue</span>
                        </div>
                        <Link to="/verified-guides" className="p-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors" title="Audit Public Directory">
                            <span className="material-symbols-outlined">open_in_new</span>
                        </Link>
                    </div>
                    <div className="p-0 flex-1 overflow-auto bg-slate-50/50 min-h-[400px]">
                        {guides.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2 p-8 text-center">
                                <span className="material-symbols-outlined text-4xl">folder_off</span>
                                <p className="text-sm font-bold">No guide profiles registered.</p>
                            </div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-100/50 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest border-b border-slate-200">
                                        <th className="p-4">Applicant</th>
                                        <th className="p-4">Submission ID</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {guides.map((guide) => (
                                        <tr key={guide.id} className="border-b border-slate-100 hover:bg-white transition-colors">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200">
                                                        {guide.photo ? <img src={guide.photo} className="w-full h-full object-cover" alt="Avatar"/> : <span className="material-symbols-outlined text-slate-400 text-sm flex items-center justify-center w-full h-full">person</span>}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-extrabold text-primary">{guide.name}</p>
                                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider hidden sm:block">{guide.specialization || "Pending Papers"}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className="font-mono text-xs font-medium text-slate-600">{guide.id}</span>
                                            </td>
                                            <td className="p-4">
                                                {guide.status === 'verified' ? (
                                                    <span className="px-2 py-1 bg-secondary-container/30 text-secondary-fixed-dim rounded text-[10px] font-extrabold uppercase tracking-widest border border-secondary/20 flex items-center gap-1 w-max">
                                                        <span className="material-symbols-outlined text-[12px] " style={{fontVariationSettings: "'FILL' 1"}}>verified</span> Verified
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-[10px] font-extrabold uppercase tracking-widest border border-yellow-200 flex items-center gap-1 w-max">
                                                        <span className="material-symbols-outlined text-[12px]">schedule</span> Pending
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4 text-right">
                                                {guide.status === 'pending' ? (
                                                    <button onClick={() => verifyGuide(guide)} className="bg-primary hover:bg-primary-fixed-dim active:scale-95 text-white p-2 rounded-lg transition-transform text-xs font-bold" title="Approve Guide">
                                                        Check
                                                    </button>
                                                ) : (
                                                    <span className="text-[10px] font-extrabold text-slate-300 uppercase tracking-widest">Locked</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Unified Operations Inbox */}
                <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white flex-wrap gap-4">
                        <div>
                            <h3 className="text-xl font-headline font-extrabold text-primary">Unified Operations Inbox</h3>
                            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Cross-Sector Communications</span>
                        </div>
                        <div className="flex bg-slate-100 p-1 rounded-xl">
                            {["ALL", "TOURIST", "CITIZEN", "TOUR_GUIDE"].map(filter => (
                                <button key={filter} onClick={() => setComplaintFilter(filter)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${complaintFilter === filter ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                                    {filter.replace("_", " ")}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="p-0 flex-1 overflow-auto bg-slate-50/50 min-h-[400px]">
                         {displayedComplaints.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2 p-8 text-center">
                                <span className="material-symbols-outlined text-4xl">inbox</span>
                                <p className="text-sm font-bold">No operational broadcasts found.</p>
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {displayedComplaints.map(c => (
                                    <div key={c.id} className="p-5 hover:bg-white transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                                    c.priority === 'HIGH' ? 'bg-error/10 text-error' :
                                                    c.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-slate-100 text-slate-500'
                                                }`}>
                                                    Lvl {c.priority === 'HIGH' ? '1' : c.priority === 'MEDIUM' ? '2' : '3'}
                                                </span>
                                                <span className="text-xs font-bold text-slate-400">{c.date}</span>
                                            </div>
                                            <span className="font-mono text-xs font-bold text-primary">{c.id}</span>
                                        </div>
                                        <h4 className="text-primary font-bold text-sm mb-1">{c.subject}</h4>
                                        <p className="text-xs text-slate-500 font-medium mb-4 line-clamp-2">{c.description || "No localized description provided."}</p>
                                        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded bg-slate-200 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-[12px] text-slate-500">
                                                        {c.senderRole === "citizen" ? "person_pin" : c.senderRole === "tourist" ? "travel_explore" : "tour"}
                                                    </span>
                                                </div>
                                                <span className="text-xs font-extrabold text-slate-600 truncate max-w-[120px]">{c.senderName}</span>
                                            </div>
                                            {c.status !== "Resolved" ? (
                                                <button onClick={() => resolveComplaint(c.id)} className="text-[10px] font-bold uppercase tracking-widest text-primary hover:text-[#002B5C] bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                                                    Resolve <span className="material-symbols-outlined text-[12px]">done_all</span>
                                                </button>
                                            ) : (
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#2e7d32] bg-[#e8f5e9] px-3 py-1.5 rounded-lg flex items-center gap-1">
                                                    Case Closed
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
