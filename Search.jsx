import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Search = () => {
    const { allPlaces } = useAuth();
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const results = useMemo(() => {
        if (!query.trim()) return [];
        const lowerQ = query.toLowerCase();
        return allPlaces.filter(p => 
            p.name.toLowerCase().includes(lowerQ) || 
            p.description.toLowerCase().includes(lowerQ) ||
            p.city.toLowerCase().includes(lowerQ) ||
            p.category.toLowerCase().includes(lowerQ)
        );
    }, [query, allPlaces]);

    return (
        <React.Fragment>
            <section className="px-10 pt-28 pb-12 min-h-screen bg-surface-container-lowest dark:bg-slate-900 transition-colors">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-primary dark:text-white mb-2">Search Results</h2>
                    <p className="text-slate-500 mb-8 dark:text-slate-400">
                        Showing results for <span className="font-bold text-slate-800 dark:text-slate-200">"{query}"</span>
                    </p>

                    {results.length === 0 ? (
                        <div className="text-center py-20 bg-slate-50 dark:bg-slate-800 rounded-3xl">
                            <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-600 mb-4">search_off</span>
                            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">No results found</h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-2">We couldn't find anything matching your search terms.</p>
                            <Link to="/verified-places" className="mt-8 inline-block px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">
                                Browse all places
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {results.map((place) => (
                                <div key={place.id} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col border border-slate-100 dark:border-slate-700">
                                    <div className="relative h-64 overflow-hidden">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                                        <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                                            <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-primary dark:text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider">
                                                {place.city}
                                            </span>
                                            <span className="bg-secondary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                                                {place.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{place.name}</h3>
                                            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-1 rounded-lg">
                                                <span className="material-symbols-outlined text-sm font-fill">star</span>
                                                <span className="text-sm font-bold">{place.rating}</span>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{place.description}</p>
                                        <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                                            <span className="text-xs font-bold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">verified</span>
                                                {place.badge}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </React.Fragment>
    );
};

export default Search;
