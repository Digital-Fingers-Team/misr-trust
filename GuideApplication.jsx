import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GuideApplication = () => {
    const { user, updateProfile } = useAuth();
    const navigate = useNavigate();

    const [guideForm, setGuideForm] = useState({
        specialization: "Egyptology",
        languages: "Arabic, English",
        bio: "",
        phone: "+20 "
    });

    const handleGuideSubmit = (e) => {
        e.preventDefault();
        
        // Form submits specifically converting ONLY to "pending". 
        // We do NOT use verifyGuide() here because Admin needs to approve it.
        updateProfile({
            specialization: guideForm.specialization,
            languages: guideForm.languages.split(",").map(l => l.trim()),
            description: guideForm.bio,
            phone: guideForm.phone,
            status: 'pending'
        });

        // After submit, bounce them back to their blocked dashboard viewing pending status
        navigate("/tour_guide-dashboard");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12 pt-8">
            <Link to="/tour_guide-dashboard" className="text-secondary font-bold text-sm flex items-center gap-1 mb-8 hover:opacity-80 transition-opacity w-fit">
                <span className="material-symbols-outlined text-[16px]">arrow_back</span> Return to Hub
            </Link>

            <header className="mb-10 text-center">
                <span className="material-symbols-outlined text-6xl text-secondary mb-4">how_to_reg</span>
                <h1 className="text-4xl font-extrabold text-[#001736] font-headline mb-2 tracking-tight">Official Authority Gate</h1>
                <p className="text-slate-500 font-medium max-w-lg mx-auto">Your basic access credentials are valid. You must submit your active Government License payload before rendering publicly in the Sovereign Directory.</p>
            </header>

            <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="relative z-10">
                    <form onSubmit={handleGuideSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Authority Specialization</label>
                                <select 
                                    value={guideForm.specialization}
                                    onChange={(e) => setGuideForm({...guideForm, specialization: e.target.value})}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-primary outline-none focus:border-secondary transition-all"
                                >
                                    <option value="Egyptology">Egyptology</option>
                                    <option value="Modern Culture">Modern Culture</option>
                                    <option value="Adventure & Safari">Adventure & Safari</option>
                                    <option value="Coptic & Islamic Heritage">Coptic & Islamic Heritage</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Fluent Languages</label>
                                <input 
                                    type="text" 
                                    value={guideForm.languages}
                                    onChange={(e) => setGuideForm({...guideForm, languages: e.target.value})}
                                    placeholder="Arabic, English, French"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-primary outline-none focus:border-secondary transition-all"
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Official Contact Number</label>
                            <input 
                                type="tel" 
                                value={guideForm.phone}
                                onChange={(e) => setGuideForm({...guideForm, phone: e.target.value})}
                                placeholder="+20 10 0000 0000"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-primary outline-none focus:border-secondary transition-all"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Professional Dossier Text (Bio)</label>
                            <textarea 
                                value={guideForm.bio}
                                onChange={(e) => setGuideForm({...guideForm, bio: e.target.value})}
                                placeholder="Enter your authorized bio highlighting your security and heritage capabilities..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium text-slate-600 outline-none focus:border-secondary transition-all resize-none"
                                rows="4"
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full bg-[#002B5C] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-secondary active:scale-95 transition-all text-sm tracking-wider uppercase flex items-center justify-center gap-2">
                            Submit Formal Audit Request <span className="material-symbols-outlined text-[16px]">verified</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default GuideApplication;
