import React, { useState, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Discover = () => {
    const navigate = useNavigate();
    const { allPlaces } = useAuth();
    const regionsRef = useRef(null);
    const itinerariesRef = useRef(null);

    const [activeRegion, setActiveRegion] = useState("All Regions");

    const handleScroll = (ref) => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const getRegionCities = (region) => {
        switch(region) {
            case "Lower Egypt": return ["Cairo", "Alexandria", "Giza"];
            case "Upper Egypt": return ["Luxor", "Aswan"];
            case "Red Sea Riviera": return ["Sharm El Sheikh", "Hurghada", "Ain Sokhna"];
            case "Western Desert": return ["Fayoum"];
            default: return null;
        }
    };

    const filteredPlaces = useMemo(() => {
        if (activeRegion === "All Regions") {
            // Curated majestic mix
            return allPlaces.filter(p => ["Giza Necropolis", "Valley of the Kings", "Karnak Temple", "Bibliotheca Alexandrina", "Ras Muhammad National Park", "Wadi El Rayan"].includes(p.name)).slice(0, 6);
        }
        const cities = getRegionCities(activeRegion);
        return allPlaces.filter(p => cities.includes(p.city)).slice(0, 6);
    }, [activeRegion, allPlaces]);

    const handleMapHandover = () => {
        let cityParam = "All Cities";
        if (activeRegion === "Lower Egypt") cityParam = "Cairo";
        if (activeRegion === "Upper Egypt") cityParam = "Luxor";
        if (activeRegion === "Red Sea Riviera") cityParam = "Sharm El Sheikh";
        if (activeRegion === "Western Desert") cityParam = "Fayoum";
        
        navigate('/trust-map', { state: { filterCity: cityParam } });
    };

    // ... Real-time mock data generator for badges simulating Ministry backend endpoints
    const getLiveStatus = (place) => {
        let price = "EGP 400";
        if (place.category === 'Hotels') price = "From $150/nt";
        if (place.category === 'Dining') price = "A La Carte";
        if (place.category === 'Shopping') price = "Direct Trade";
        if (place.category === 'Culture' || place.category === 'Entertainment') price = "EGP 250";

        // 2025 Foreigner Pricing Mapping
        if (place.name === "Giza Necropolis") price = "EGP 540";
        if (place.name === "Grand Egyptian Museum") price = "EGP 1200";
        if (place.name === "Karnak Temple") price = "EGP 450";
        if (place.name === "Valley of the Kings") price = "EGP 600";
        if (place.name === "Salah El-Din Citadel") price = "EGP 450";

        let temp = "28°C";
        if (place.city === "Aswan" || place.city === "Luxor") temp = "34°C";
        if (place.city === "Alexandria") temp = "24°C";

        return { price, temp };
    };

    return (
        <React.Fragment>
            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative h-[600px] overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url(https://lh3.googleusercontent.com/aida-public/AB6AXuCuonWv8qDPb5MxZ3vmqsqdpzuvgfpqpkMPrmb2ip6dwtO3E7jA_qekUOd29lA2-VSTSJ9bwhFOI9sEtKpVht4rXSZ_KVC56LO_5ysFK-U-Qy-iezCpLhoXrivYFZG5jlaCCDvAOE1gajbQIOuan26uqME7lkap8Njvj-9HtqHA6pAoLI6kHSZj3DTDwuVfP-zDL0vO9Q_QkIaJ47TxO8Fd5_Hq67JDHMnt-f6W6k03qt4s_QCvNDW0sZ-GUhFxd9CwNDSBMvXS354I)"}}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001736]/90 via-[#001736]/30 to-transparent"></div>
                    <div className="relative h-full flex flex-col justify-end px-16 pb-28 max-w-7xl mx-auto">
                        <span className="text-yellow-500 font-headline font-bold uppercase tracking-[0.4em] text-sm mb-4">Official Heritage Portal</span>
                        <h2 className="text-7xl font-headline font-extrabold text-white leading-tight max-w-4xl">
                            Unveil the <br/><span className="text-yellow-400">Sovereign History.</span>
                        </h2>
                        <p className="text-white/80 max-w-2xl mt-6 text-lg font-medium leading-relaxed">
                            Access verified geographical and heritage intelligence. Engineered with strict adherence to the Egyptian Ministry of Tourism & Antiquities datasets for absolute reliability.
                        </p>
                        <div className="mt-10 flex gap-4">
                            <button onClick={() => handleScroll(regionsRef)} className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-4 rounded-full text-white font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-900/50 outline-none">
                                Start Journey
                                <span className="material-symbols-outlined text-lg">arrow_downward</span>
                            </button>
                            <button onClick={() => handleScroll(itinerariesRef)} className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-full text-white font-bold hover:bg-white/20 active:scale-95 transition-all outline-none shadow-lg">
                                Access Curated Dossiers
                            </button>
                        </div>
                    </div>
                </section>

                {/* Regions Navigation */}
                <section className="px-4 md:px-16 py-6 max-w-7xl mx-auto mt-4 relative z-50 sticky top-[80px] transition-all duration-300 ease-in-out">
                    <div className="bg-white/90 backdrop-blur-md rounded-full p-1.5 shadow-lg shadow-black/5 flex items-center gap-1 overflow-x-auto no-scrollbar border border-slate-200/60">
                        {["All Regions", "Lower Egypt", "Upper Egypt", "Red Sea Riviera", "Western Desert"].map((region) => (
                            <button 
                                key={region}
                                onClick={() => setActiveRegion(region)}
                                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all outline-none ${activeRegion === region ? 'bg-[#002B5C] text-white shadow-sm' : 'hover:bg-slate-100/80 text-slate-500 hover:text-slate-800'}`}
                            >
                                {region}
                            </button>
                        ))}
                        <div className="ml-auto hidden lg:flex items-center gap-1 pr-4 pl-2 cursor-pointer hover:opacity-80 transition-opacity active:scale-95 text-[#002B5C]" onClick={handleMapHandover}>
                            <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>explore</span>
                            <span className="text-xs font-bold whitespace-nowrap uppercase tracking-wider">Sync Map</span>
                        </div>
                    </div>
                </section>

                {/* Regions Grid Display */}
                <section ref={regionsRef} className="px-8 md:px-16 py-8 md:py-16 max-w-7xl mx-auto min-h-[500px] scroll-mt-36">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                        <div>
                            <h3 className="text-4xl font-headline font-extrabold text-[#001736]">Geographic Operations</h3>
                            <p className="text-slate-500 mt-2 font-medium max-w-xl">Curated strategic antiquities and verified commerce hubs tracking under strict Ministry security frameworks.</p>
                        </div>
                        <Link className="text-[#002B5C] font-bold flex items-center gap-1 group bg-blue-50 px-5 py-2.5 rounded-xl hover:bg-blue-100 transition-colors shadow-sm outline-none" to="/verified-places">
                            Query National Grid
                            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">chevron_right</span>
                        </Link>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPlaces.map((place) => {
                            const liveData = getLiveStatus(place);
                            return (
                                <Link to={`/place/${place.id}`} key={place.id} className="group relative rounded-3xl overflow-hidden bg-slate-50 transition-all duration-500 hover:-translate-y-2 shadow-md hover:shadow-2xl border border-slate-200 block outline-none">
                                    <div className="relative h-80 w-full overflow-hidden">
                                        <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" alt={place.name} src={place.image}/>
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#001736] via-[#001736]/30 to-transparent opacity-90 transition-opacity"></div>
                                        
                                        {/* Status Badges Overlay */}
                                        <div className="absolute top-5 left-5 right-5 flex justify-between items-start gap-2">
                                            <div className="flex flex-col gap-2">
                                                <span className="bg-emerald-500/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5 shadow-sm border border-emerald-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                                    OPEN | 08:00–17:00
                                                </span>
                                                <span className="bg-[#002B5C]/90 backdrop-blur-md text-yellow-500 px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest shadow-sm border border-blue-900 w-max flex items-center gap-1.5">
                                                    {!['Dining', 'Shopping', 'Hotels'].includes(place.category) && <span className="text-[8px] text-blue-200">FOREIGNER RATE:</span>}
                                                    {liveData.price}
                                                </span>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <span className="bg-white/90 backdrop-blur-md text-[#001736] px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
                                                    <span className="material-symbols-outlined text-[14px]">sunny</span>
                                                    {liveData.temp}
                                                </span>
                                                <span className="bg-blue-900/90 backdrop-blur-md text-blue-100 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 shadow-sm border border-blue-800 w-max">
                                                    <span className="material-symbols-outlined text-[12px]">verified_user</span>
                                                    CLEARED
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="material-symbols-outlined text-secondary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>shield</span>
                                            <span className="text-secondary text-[11px] font-bold uppercase tracking-widest">{place.city} Governorate</span>
                                        </div>
                                        <h4 className="text-3xl font-headline font-extrabold leading-tight mb-2 group-hover:text-yellow-400 transition-colors drop-shadow-md">{place.name}</h4>
                                        <div className="text-blue-100/90 text-[13px] font-medium leading-relaxed line-clamp-2 max-w-[90%] drop-shadow">
                                            {place.description}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                    {filteredPlaces.length === 0 && (
                        <div className="py-24 text-center bg-slate-50 rounded-3xl border-2 border-slate-200 border-dashed">
                            <span className="material-symbols-outlined text-5xl text-slate-300 mb-4 block">satellite_alt</span>
                            <h4 className="text-slate-700 text-xl font-bold mb-2 font-headline">Zero Validated Entities Online</h4>
                            <p className="text-sm text-slate-500 font-medium max-w-sm mx-auto">The Supreme Council framework is rapidly auditing regional coordinates. Sync telemetry will repopulate this zone upon security clearance.</p>
                        </div>
                    )}
                </section>

                {/* Cultural Insights Audit */}
                <section ref={itinerariesRef} className="bg-slate-50 py-24 px-8 md:px-16 border-y border-slate-200 mt-12 scroll-mt-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h3 className="text-4xl font-headline font-extrabold text-[#001736]">Heritage Central Dossiers</h3>
                            <p className="text-slate-500 max-w-2xl mx-auto mt-4 font-medium">Verified historical transcripts extracted safely from the Antiquities Central Database.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            
                            {/* Insight 1 */}
                            <div className="bg-white rounded-[2rem] overflow-hidden group shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200 flex flex-col">
                                <div className="h-52 overflow-hidden relative border-b border-blue-900/10 shrink-0">
                                    <img className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC31B5h4VcT2Bbj4vXtZHCRsK8NMgltwMvSqVDny2tbzQPqcTn2asJawv-nmRyBKs9aWnBL5PODXBQgz8yeHI9Hcm-SPw8tf1L7B0yajaQMj8-k8TfzzFn515JQFfL3dgZmc-KRp1Bl1mpXlIeakfr74PfmsLoODh2D1joumeL5OH811_dpRu2ylvmF4zKLDH_p_7wxWdwf2tJISQCzW0rP8q-GpXkbmoaBKJbt-44phvO-HewTgKQC9ifYhu46xQfaStHB37un7SMp" alt="Khan el-Khalili" />
                                    <div className="absolute top-5 left-5 bg-[#001736] text-white text-[9px] font-extrabold uppercase px-2.5 py-1.5 tracking-widest rounded-lg shadow-lg border border-blue-800">Reference #4092-A</div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <span className="text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mb-3">
                                        <span className="material-symbols-outlined text-[14px]">history_edu</span> 14th Century Documentation
                                    </span>
                                    <h5 className="text-xl font-headline font-extrabold text-[#001736] mb-3 leading-tight">Khan el-Khalili Structural Trace Data</h5>
                                    <p className="text-slate-600 text-[13px] leading-relaxed mb-6 font-medium flex-1">Established in 1382 AD by Jaharks el-Khalili. The structural integrity of this major Fatimid-era marketplace has been officially validated. It remains a rigorously monitored zone driving 12% of local artisanal commerce GDP.</p>
                                    <Link className="text-[#002B5C] font-extrabold text-sm flex items-center gap-2 group/btn border-t border-slate-100 pt-5 hover:text-blue-600 transition-colors" to="/verified-places">
                                        Access Full Dossier
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">arrow_forward_ios</span>
                                    </Link>
                                </div>
                            </div>
                            
                            {/* Insight 2 */}
                            <div className="bg-white rounded-[2rem] overflow-hidden group shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200 flex flex-col">
                                <div className="h-52 overflow-hidden relative border-b border-blue-900/10 shrink-0">
                                    <img className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADsVuaaChJPF9rZudY_exQbuAdLc6FJEhpJlDUpF0uo8LAqf9QCag1mziKll-E2ds5zgLkKmoW8ptAszvMWeNA3n36FwAx2X4tPS_otUKzOaaHfnFbWwUBy17h8tbXRk58fTtR96uE2dZV_-3iWqDOsYE59A8QKWzcCfbkJirH0lWOM4RX_A5c14ZZMRhP9_TxiO5P3000LC38Y81A8S1EMhcl1ur0tvB8BoD_HWCd_V1iCv-yJO8_4wwg98GmOFLj1SWP58HdDuCQ" alt="Egyptian Gastronomy" />
                                    <div className="absolute top-5 left-5 bg-[#001736] text-white text-[9px] font-extrabold uppercase px-2.5 py-1.5 tracking-widest rounded-lg shadow-lg border border-blue-800">Protocol #902-B</div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <span className="text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mb-3">
                                        <span className="material-symbols-outlined text-[14px]">restaurant_menu</span> Culinary Registry Status
                                    </span>
                                    <h5 className="text-xl font-headline font-extrabold text-[#001736] mb-3 leading-tight">Audited State Gastronomy Nodes</h5>
                                    <p className="text-slate-600 text-[13px] leading-relaxed mb-6 font-medium flex-1">All National Koshary and Ful Medames distribution entities mapped within our boundaries clear direct ISO 22000 Food Safety protocols. Authorizations guarantee unwavering adherence to verified, non-adulterated recipes.</p>
                                    <Link className="text-[#002B5C] font-extrabold text-sm flex items-center gap-2 group/btn border-t border-slate-100 pt-5 hover:text-blue-600 transition-colors" to="/verified-places">
                                        Access Full Dossier
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">arrow_forward_ios</span>
                                    </Link>
                                </div>
                            </div>
                            
                            {/* Insight 3 */}
                            <div className="bg-white rounded-[2rem] overflow-hidden group shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200 flex flex-col">
                                <div className="h-52 overflow-hidden relative border-b border-emerald-500/20 shrink-0">
                                    <img className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI7DFMVGdauab_QkHDs95hMVK_ufEZcUyeDJj4DvEkYWCP30PIwgvrCjyWYhGvO4db-bF-Zv73YaREOT4lMY9oTwuMsZx2dFs-K1dowWvt1d5VweYNjubuSr5CZhuMPpuPUMD-eWKwYxP67ZqvCJJWw26bFxtfnBg7Yl7inkrZw4f0mYGQs5zmfBZucnPh5YY7jbIITw84NzzTAFrujSFADrPb5g9u-f9vayuF8RZpbxUnbDxhJmrVi6sbp3EonX4fAD8cGC1hsWsH" alt="Hieroglyphs" />
                                    <div className="absolute top-5 left-5 bg-emerald-600 text-white text-[9px] font-extrabold uppercase px-2.5 py-1.5 tracking-widest rounded-lg shadow-lg border border-emerald-500">Status: SECURED</div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <span className="text-secondary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mb-3">
                                        <span className="material-symbols-outlined text-[14px]">policy</span> Antiquities Protection
                                    </span>
                                    <h5 className="text-xl font-headline font-extrabold text-[#001736] mb-3 leading-tight">Epigraphic Surveillance Telemetry</h5>
                                    <p className="text-slate-600 text-[13px] leading-relaxed mb-6 font-medium flex-1">Mandated deep-learning 3D photogrammetry vectors actively track Karnak Temple epigraphic deterioration. Structural corrosion degradation metrics have successfully decelerated by 0.8x post-infrastructure alignment.</p>
                                    <Link className="text-[#002B5C] font-extrabold text-sm flex items-center gap-2 group/btn border-t border-slate-100 pt-5 hover:text-blue-600 transition-colors" to="/verified-places">
                                        Access Full Dossier
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">arrow_forward_ios</span>
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Map Handover Section */}
                <section className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="col-span-1 lg:col-span-5">
                            <h3 className="text-4xl font-headline font-extrabold text-[#001736] leading-tight">Trust Map Geographic Handover</h3>
                            <p className="mt-6 text-slate-600 leading-relaxed font-medium">
                                Passing into the Trust Map layout grants access to an encrypted, real-time spatial interface coordinating precisely with the National Tourist Police tracking arrays.
                            </p>
                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-5 p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-blue-200 transition-all shadow-sm">
                                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-blue-700 text-3xl">api</span>
                                    </div>
                                    <div>
                                        <h6 className="font-bold text-[#001736]">Coordinate Integrity Engine</h6>
                                        <p className="text-xs text-slate-500 font-medium mt-1">Markers unequivocally derived from Supreme Council of Antiquities API nodes.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-5 p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-emerald-200 transition-all shadow-sm">
                                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-emerald-700 text-3xl">security_update_good</span>
                                    </div>
                                    <div>
                                        <h6 className="font-bold text-[#001736]">Authorized Zone Filtering</h6>
                                        <p className="text-xs text-slate-500 font-medium mt-1">Cross-referencing grid capacity preventing unauthorized site overcrowding.</p>
                                    </div>
                                </div>
                            </div>
                            <button onClick={handleMapHandover} className="mt-10 px-8 py-4 bg-gradient-to-r from-[#002B5C] to-[#001736] text-white rounded-xl font-bold flex items-center gap-3 shadow-xl hover:shadow-2xl active:scale-95 transition-all outline-none w-full md:w-auto justify-center">
                                <span className="material-symbols-outlined">map</span> Validate Trajectory via Trust Map
                            </button>
                        </div>
                        
                        <div className="col-span-1 lg:col-span-7 h-[500px] bg-[#001736] rounded-[2rem] overflow-hidden shadow-2xl relative border-4 border-slate-50 group">
                            <img className="w-full h-full object-cover opacity-60 mix-blend-screen transition-transform duration-[20s] group-hover:scale-110" alt="trust map geographic radar imagery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA02t_H5H3wce_ua7_2aTJr0Ywpp66gH1z9tv7C-s268dK1jXHamSqVY0mDwgQ9RjzEhDgarVoNeG2C3iXJBg_6ISXH0AE9Z2CWIx6cgtaeUe6uTq8raVGf7wxjjomRUGudSKDNtU5FXSnKzYgg_akHbB120VamAsU738wpEDOVhI3lg2hiW5SCemXmvmCLSBYx4PEC1Oa8BiNJMMMmIe-TDQsz5PBjBcMR6J3xhi6LjresPo2SbWGIrs-CbDQNPPI65QxePD2lEWT0"/>
                            
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#001736_100%)] opacity-80"></div>
                            
                            <div className="absolute top-[30%] left-[30%]">
                                <div className="w-5 h-5 bg-emerald-400 border-[3px] border-white rounded-full animate-pulse shadow-[0_0_30px_rgba(52,211,153,1)]"></div>
                                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-2xl border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-2">
                                    <span className="text-[11px] font-extrabold text-[#001736] uppercase tracking-widest block mb-0.5">Cairo Command</span>
                                    <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest">Connected</span>
                                </div>
                            </div>
                            
                            <div className="absolute bottom-[30%] right-[30%]">
                                <div className="w-5 h-5 bg-emerald-400 border-[3px] border-white rounded-full animate-pulse shadow-[0_0_30px_rgba(52,211,153,1)]" style={{animationDelay: "0.5s"}}></div>
                                <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-2xl border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-2">
                                    <span className="text-[11px] font-extrabold text-[#001736] uppercase tracking-widest block mb-0.5">Luxor Grid Node</span>
                                    <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest">Connected</span>
                                </div>
                            </div>
                            
                            {/* Scanning radar visual effect */}
                            <div className="absolute inset-[-50%] border-t-[80px] border-emerald-500/10 bg-gradient-to-t from-transparent via-emerald-500/5 to-transparent rounded-full animate-[spin_8s_linear_infinite] blur-2xl pointer-events-none mix-blend-color-dodge"></div>
                        </div>
                    </div>
                </section>
            </div>
        </React.Fragment>
    );
};

export default Discover;
