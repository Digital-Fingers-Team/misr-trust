import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const VerifiedPlaces = () => {
    const { allPlaces, savedPlaces, savePlace, removePlace } = useAuth();
    const navigate = useNavigate();
    const [selectedCity, setSelectedCity] = useState("All Cities");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [visibleCount, setVisibleCount] = useState(6);
    const categories = ["All", "Hotels", "Ancient", "Culture", "Dining", "Shopping", "Entertainment"];

    const filteredPlaces = useMemo(() => {
        return allPlaces.filter(place => {
            const matchesCity = selectedCity === "All Cities" || place.city.toLowerCase() === selectedCity.toLowerCase();
            const matchesCategory = selectedCategory === "All" || place.category === selectedCategory;
            const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) || place.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCity && matchesCategory && matchesSearch;
        });
    }, [allPlaces, selectedCity, selectedCategory, searchQuery]);

    // Reset visible count when filters change
    React.useEffect(() => {
        setVisibleCount(6);
    }, [selectedCity, selectedCategory, searchQuery]);

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    return (
        <React.Fragment>
            <section className="px-10 pt-12 pb-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <nav className="flex items-center gap-2 text-xs font-bold text-secondary mb-4 tracking-widest uppercase">
                                <span>Egypt</span>
                                <span className="material-symbols-outlined text-[10px]">chevron_right</span>
                                <span>Sovereign Curation</span>
                            </nav>
                            <h2 className="text-5xl font-extrabold text-primary mb-4 tracking-tight">Verified Places</h2>
                            <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">
                                Discover the crown jewels of Egypt, each strictly vetted by the Ministry of Tourism &amp; Antiquities for authenticity, safety, and cultural integrity.
                            </p>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Total Verified Listings</span>
                            <div className="text-4xl font-black text-primary">{allPlaces.length}</div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 py-6 px-8 bg-surface-container-lowest rounded-2xl shadow-sm">
                        <div className="flex flex-wrap items-center gap-4">
                            <button 
                                onClick={() => setShowSearch(!showSearch)}
                                className={`flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-colors ${showSearch ? 'bg-primary text-white' : 'text-primary bg-primary/5 hover:bg-primary/10'}`}
                            >
                                <span className="material-symbols-outlined text-lg">filter_list</span>
                                <span>Filters</span>
                            </button>
                            <div className="h-6 w-px bg-slate-200"></div>

                            <div className="relative">
                                <select 
                                    value={selectedCity} 
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                    className="appearance-none bg-surface-container-low border-none rounded-xl py-2 px-6 pr-10 text-sm font-medium focus:ring-2 focus:ring-primary/10 text-on-surface cursor-pointer"
                                >
                                    <option value="All Cities">All Cities</option>
                                    {[...new Set(allPlaces.map(p => p.city))].map(city => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                            </div>

                            <div className="flex items-center gap-2">
                                {categories.map(cat => (
                                    <button 
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm ${selectedCategory === cat ? 'bg-primary text-white' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                            
                            <button 
                                onClick={() => navigate('/trust-map', { state: { filterCity: selectedCity, filterCategory: selectedCategory } })}
                                className="ml-auto flex items-center gap-2 text-sm font-bold text-secondary-container bg-primary px-6 py-2.5 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap"
                            >
                                <span className="material-symbols-outlined text-lg">map</span>
                                View on Map
                            </button>
                        </div>
                        
                        {/* Expandable Search Filter */}
                        {showSearch && (
                            <div className="w-full pt-4 border-t border-slate-100 flex items-center mt-2 animate-fadeIn">
                                <div className="relative w-full max-w-md">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                                    <input 
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-surface-container-low border-none rounded-full py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-primary/20" 
                                        placeholder="Search places by name or description..." 
                                    />
                                    {searchQuery && (
                                        <button 
                                            onClick={() => setSearchQuery("")}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            <span className="material-symbols-outlined text-sm">close</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="px-10 pb-20">
                <div className="max-w-7xl mx-auto">
                    {filteredPlaces.length === 0 ? (
                        <div className="text-center py-20 bg-surface-container-lowest rounded-3xl">
                            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                            <h3 className="text-2xl font-bold text-primary mb-2">No places found</h3>
                            <p className="text-on-surface-variant">Try adjusting your filters or search query.</p>
                            <button 
                                onClick={() => { setSelectedCategory("All"); setSelectedCity("All Cities"); setSearchQuery(""); }}
                                className="mt-6 px-6 py-2 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20 transition-colors"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredPlaces.slice(0, visibleCount).map(place => (
                                <div key={place.id} className="group bg-surface-container-lowest rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5">
                                    <div className="relative h-64 overflow-hidden">
                                        <img 
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                            alt={place.name}
                                            src={place.image}
                                        />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                                            <span className="material-symbols-outlined text-secondary text-base" style={{fontVariationSettings: '\'FILL\' 1'}}>verified</span>
                                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{place.badge}</span>
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                                            <span className="bg-primary/80 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">{place.city}</span>
                                            <button 
                                                onClick={() => savedPlaces.includes(place.id) ? removePlace(place.id) : savePlace(place.id)}
                                                className={`w-10 h-10 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transition-colors overflow-hidden relative z-20 ${savedPlaces.includes(place.id) ? 'bg-[#002B5C] text-white hover:bg-error/10 hover:text-error border border-[#001736]' : 'bg-white/90 text-primary hover:text-[#002B5C] hover:bg-white'}`}
                                                title={savedPlaces.includes(place.id) ? "Remove from Itinerary" : "Add to My Trip"}
                                            >
                                                <span className="material-symbols-outlined">{savedPlaces.includes(place.id) ? 'bookmark_added' : 'bookmark_add'}</span>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="text-2xl font-bold text-primary">{place.name}</h3>
                                            <div className="flex items-center gap-1">
                                                <span className="material-symbols-outlined text-secondary-container" style={{fontVariationSettings: '\'FILL\' 1'}}>star</span>
                                                <span className="text-sm font-bold text-primary">{place.rating}</span>
                                            </div>
                                        </div>
                                        <p className="text-on-surface-variant text-sm mb-8 leading-relaxed line-clamp-2">
                                            {place.description}
                                        </p>
                                        <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trust Score</span>
                                                <span className="text-lg font-black text-primary">{place.trustScore}</span>
                                            </div>
                                            <button 
                                                onClick={() => navigate(`/place/${place.id}`)}
                                                className="px-6 py-3 bg-secondary-container text-on-secondary-container font-bold rounded-xl text-xs hover:brightness-95 transition-all outline-none"
                                            >
                                                Get Trust Score
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                
                {filteredPlaces.length > visibleCount && (
                    <div className="flex justify-center mt-16">
                        <button 
                            onClick={handleLoadMore}
                            className="flex items-center gap-3 px-10 py-4 bg-surface-container-high rounded-2xl text-primary font-bold hover:bg-surface-dim transition-colors"
                        >
                            <span>Explore More Verified Destinations</span>
                            <span className="material-symbols-outlined animate-bounce">keyboard_arrow_down</span>
                        </button>
                    </div>
                )}
            </section>
        </React.Fragment>
    );
};

export default VerifiedPlaces;
