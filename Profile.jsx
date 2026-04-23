import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');
    const [editPhoto, setEditPhoto] = useState(null);

    // Provide safe defaults to prevent app crash if loading delays
    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-surface-container-lowest dark:bg-slate-900 transition-colors">
                <p className="text-xl text-slate-500 font-bold dark:text-slate-400">Please log in to view your secure profile.</p>
            </div>
        );
    }

    const getInitials = (name) => {
        if (!name) return "ID";
        return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    };

    const handleSave = () => {
        if (editPhoto) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateProfile({ name: editName, photo: reader.result });
                setIsEditing(false);
            };
            reader.readAsDataURL(editPhoto);
        } else {
            updateProfile({ name: editName });
            setIsEditing(false);
        }
    };

    return (
        <section className="px-10 pt-28 pb-12 min-h-screen bg-surface-container-lowest dark:bg-slate-900 transition-colors">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm p-10 border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-8 mb-8 pb-8 border-b border-slate-100 dark:border-slate-700">
                        <div className="h-28 w-28 rounded-full overflow-hidden bg-primary-fixed dark:bg-primary-fixed-dim flex items-center justify-center text-4xl font-black text-primary dark:text-slate-900 border-4 border-white dark:border-slate-800 shadow-md relative group shrink-0">
                            {user.photo || editPhoto ? (
                                <img src={editPhoto ? URL.createObjectURL(editPhoto) : user.photo} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <span>{getInitials(user.name)}</span>
                            )}
                            {isEditing && (
                                <label className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="material-symbols-outlined mb-1">photo_camera</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest border-b border-white">Update</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={(e) => setEditPhoto(e.target.files[0])} />
                                </label>
                            )}
                        </div>
                        <div className="flex-1">
                            {isEditing ? (
                                <input 
                                    type="text" 
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="text-3xl font-extrabold text-slate-900 dark:text-white capitalize mb-4 w-full max-w-md bg-slate-50 dark:bg-slate-900 border-none ring-2 ring-primary/50 focus:ring-primary rounded-xl px-4 py-2 block"
                                />
                            ) : (
                                <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white capitalize mb-3 block">{user.name}</h1>
                            )}
                            <span className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary-fixed text-primary dark:text-primary-fixed-dim px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mt-1">
                                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                                {user.role.replace('_', ' ')} Account
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {(user.role === 'citizen' || user.role === 'government') && (
                            <div className="bg-surface-container-low dark:bg-slate-900/50 p-6 rounded-2xl border border-surface-variant relative overflow-hidden group col-span-1 md:col-span-2 md:max-w-md shadow-inner">
                                <div className="absolute right-[-15px] top-[-15px] opacity-10 pointer-events-none">
                                    <span className="material-symbols-outlined text-8xl" style={{fontVariationSettings: "'FILL' 1"}}>badge</span>
                                </div>
                                <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-2">
                                    National ID Number <span className="material-symbols-outlined text-[13px]">lock</span>
                                </h3>
                                <p className="text-2xl font-mono font-bold text-slate-800 dark:text-slate-200 tracking-wider">
                                    {user.nationalId || "29012345678901"}
                                </p>
                                <p className="text-[9px] font-bold text-error mt-2 uppercase tracking-widest">Strictly Immutable Government Record</p>
                            </div>
                        )}
                        <div>
                            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Email Address</h3>
                            <p className="text-base font-semibold text-slate-900 dark:text-slate-200">{user.email || 'Not provided'}</p>
                        </div>
                        <div>
                            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Clearance Level</h3>
                            <p className="text-base font-semibold text-slate-900 dark:text-slate-200 capitalize">{user.role === 'government' ? 'Admin Access' : 'Standard Access'}</p>
                        </div>
                        <div>
                            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">Date Registered</h3>
                            <p className="text-base font-semibold text-slate-900 dark:text-slate-200">October 12, 2023</p>
                        </div>
                        <div>
                            <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">System Status</h3>
                            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                <span className="material-symbols-outlined text-[16px] font-bold">verified</span>
                                <span className="font-bold text-sm tracking-wide">Valid Identity</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-700 flex gap-4">
                        {isEditing ? (
                            <>
                                <button onClick={handleSave} className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary/90 transition-colors shadow-lg active:scale-95 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">save</span> Confirm Changes
                                </button>
                                <button onClick={() => { setIsEditing(false); setEditPhoto(null); setEditName(user.name); }} className="bg-surface-container text-on-surface-variant font-bold px-8 py-3.5 rounded-xl hover:bg-surface-container-high transition-colors active:scale-95 flex items-center gap-2">
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button onClick={() => setIsEditing(true)} className="bg-primary-fixed text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-primary-fixed-dim transition-colors shadow-sm active:scale-95 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">edit</span> Edit Display Profile
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Profile;
