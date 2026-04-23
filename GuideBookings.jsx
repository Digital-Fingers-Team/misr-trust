import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const GuideBookings = () => {
    const { user, allBookings, updateBookingStatus } = useAuth();

    if (user?.status !== 'verified') {
        return <Navigate to="/tour_guide-dashboard" />;
    }

    const myRequests = allBookings.filter(b => b.guideId === user.id);
    const pendingRequests = myRequests.filter(b => b.status === "pending");
    const pastRequests = myRequests.filter(b => b.status !== "pending");

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <header className="mb-10 block">
                <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">forum</span> Priority Inbox
                </span>
                <h1 className="text-4xl font-extrabold text-[#001736] font-headline mb-2 tracking-tight">New Requests</h1>
                <p className="text-slate-500 font-medium max-w-2xl">
                    Review and manage incoming sovereign tour requests. Approving a request instantly secures a private connection transferring your verified Authority Contact details to the Citizen/Tourist.
                </p>
            </header>

            <section className="mb-12">
                <h2 className="text-xl font-bold font-headline text-primary mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
                    Pending Action <span className="text-xs bg-red-100 text-red-700 px-2.5 py-0.5 rounded-full">{pendingRequests.length}</span>
                </h2>
                {pendingRequests.length === 0 ? (
                     <div className="bg-slate-50 rounded-[2rem] p-12 text-center border-2 border-dashed border-slate-200">
                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">inbox</span>
                        <p className="text-slate-500 font-bold">No pending requests.</p>
                     </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {pendingRequests.map(req => (
                            <div key={req.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
                                <div className="flex justify-between items-start mb-4">
                                     <div className="flex items-center gap-4">
                                         <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-100">
                                            {req.touristPhoto ? (
                                                <img src={req.touristPhoto} alt={req.touristName} className="object-cover w-full h-full" />
                                            ) : (
                                                <span className="material-symbols-outlined w-full h-full flex items-center justify-center text-slate-400">person</span>
                                            )}
                                         </div>
                                         <div>
                                             <h3 className="font-extrabold text-[#001736]">{req.touristName}</h3>
                                             <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                                                 <span className="material-symbols-outlined text-[12px]">calendar_today</span> {req.date}
                                             </div>
                                         </div>
                                     </div>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 relative">
                                    <span className="material-symbols-outlined absolute text-[80px] text-slate-200/50 right-0 top-0 -mr-4 -mt-4 rotate-12">format_quote</span>
                                    <p className="text-sm text-slate-600 font-medium leading-relaxed relative z-10">{req.message || "No specific instructions explicitly provided."}</p>
                                </div>
                                <div className="flex gap-3 mt-auto">
                                    <button onClick={() => updateBookingStatus(req.id, "rejected")} className="flex-1 py-3 bg-red-50 text-red-700 font-bold rounded-xl text-sm border border-red-100 hover:bg-red-100 active:scale-95 transition-all">
                                        Decline
                                    </button>
                                    <button onClick={() => updateBookingStatus(req.id, "accepted")} className="flex-1 py-3 bg-[#002B5C] text-white font-bold rounded-xl text-sm hover:bg-secondary active:scale-95 transition-all flex items-center justify-center gap-1 shadow-md">
                                        <span className="material-symbols-outlined text-[16px]">check_circle</span> Accept 
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {pastRequests.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold font-headline text-primary mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
                        Archived Requests
                    </h2>
                    <div className="space-y-4">
                        {pastRequests.map(req => (
                            <div key={req.id} className={`flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl border bg-white ${req.status === 'accepted' ? 'border-emerald-200' : 'border-slate-200'}`}>
                                <div className="flex items-center gap-4 mb-4 md:mb-0">
                                     <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 opacity-80 border border-slate-200 flex-shrink-0">
                                         {req.touristPhoto ? (
                                                <img src={req.touristPhoto} alt={req.touristName} className="object-cover w-full h-full" />
                                            ) : (
                                                <span className="material-symbols-outlined w-full h-full flex items-center justify-center text-slate-400 text-sm">person</span>
                                            )}
                                     </div>
                                     <div>
                                         <h4 className="font-bold text-sm text-[#001736]">{req.touristName}</h4>
                                         <p className="text-xs text-slate-500 font-medium truncate max-w-sm">{req.message}</p>
                                     </div>
                                </div>
                                <div className="flex items-center justify-between gap-6 md:w-auto w-full border-t md:border-none border-slate-100 pt-4 md:pt-0">
                                     <span className="text-xs font-bold text-slate-400">{req.date}</span>
                                     {req.status === "accepted" ? (
                                         <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-extrabold uppercase tracking-widest border border-emerald-100 flex items-center gap-1">
                                             <span className="material-symbols-outlined text-[12px]">done_all</span> Accepted
                                         </span>
                                     ) : (
                                          <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                                             Rejected
                                         </span>
                                     )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default GuideBookings;
