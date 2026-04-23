import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[921px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" alt="Great Pyramids of Giza" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBpCgHVJ60MkWmVD3chjwqMzTdXm-CqSW8WllpeW5l5SRKFy3X0Hc3UB1GAjhNPsA8FSUew5a1QcuuwqI9aWfsxNsXtw5OGvedSKqdFsjPNS8NV29rwl-BIYF4W2nng15XtAhaocRHi3QxTJQLMhNU3mlw-OSvy7FAeE_qLDJIlJMT9Wa64uSXlBwgCosbB3DYXCZ9SH8BAs9Od8OGPZPSGIY84XsPGJMi9OLnZbASXPwOYJ20imOLSW3kde0bXsV72mKBOLX3OA6M"/>
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 container mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-secondary-container px-4 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-on-secondary-container text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              <span className="text-xs font-bold text-on-secondary-container tracking-wider uppercase font-label">Official Ministry of Tourism Platform</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-white font-headline leading-tight tracking-tighter">
              Egypt Smart <br/><span className="text-secondary-fixed-dim">Tourism Platform</span>
            </h1>
            <p className="text-xl text-white/80 max-w-lg leading-relaxed font-light">
              Your digital gateway to a secure, verified, and premium Egyptian experience. Managed by the Ministry of Tourism & Antiquities.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/login?role=tourist" className="primary-cta-gradient text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 trust-shadow hover:scale-105 transition-transform">
                Enter as Tourist <span className="material-symbols-outlined">explore</span>
              </Link>
              <Link to="/login?role=citizen" className="bg-secondary-fixed-dim text-on-secondary-fixed px-8 py-4 rounded-xl font-bold flex items-center gap-3 trust-shadow hover:scale-105 transition-transform">
                Register as Citizen <span className="material-symbols-outlined">person_add</span>
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 trust-shadow">
              <h3 className="text-white font-bold text-xl mb-6 font-headline">Platform Status</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Verified Providers</span>
                  <span className="text-secondary-fixed font-bold">12,450+</span>
                </div>
                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                  <div className="bg-secondary-fixed-dim h-full w-4/5"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Active Trust Score</span>
                  <span className="text-secondary-fixed font-bold">98.4%</span>
                </div>
                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                  <div className="bg-secondary-fixed-dim h-full w-[94%]"></div>
                </div>
              </div>
              <Link to="/login?role=tour_guide" className="w-full mt-8 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-base">account_balance</span>
                Official Guide Portal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="container mx-auto px-12">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <div className="relative">
                <img className="rounded-3xl object-cover w-full h-[500px] trust-shadow" alt="Modern architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYz074NzbUeGrgcIYRZC2UXA-gsgFIgv2BP8eb2xRPIgAaRJnBRCkuWi-bbACfznZoslMK9KEANRPrBgv5PLDrYIGX_8D1aQrIVVKCl_zs0RXMJ-ldxq5jpFIeGZyOQYFd7b9DKAz66RIIhh-gLRe0BL40jkpvgzWh0QAH45qwyrXA7yNbXo-fMVze-6ajISLQigwTY7zIboyRMpmArvII38toGHg7CYo7RPVoRVK14-nWSyYTVg5N9p0sR2Q8jEw1r2wzIOzvbXwf"/>
                <div className="absolute -bottom-8 -right-8 bg-primary p-12 rounded-3xl trust-shadow max-w-sm hidden lg:block">
                  <h4 className="text-white text-3xl font-headline font-bold mb-4">Our Integrity Mission</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Misr Trust was founded to eliminate fraud, enhance tourist safety, and create a seamless digital bridge between visitors and legitimate Egyptian services.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-12">
              <div>
                <h2 className="text-primary font-headline text-4xl font-bold mb-6">Restoring Trust in the Heart of Heritage</h2>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  We are not just a portal; we are the Sovereign Curator of Egyptian hospitality. By digitizing every interaction, we ensure that every visitor feels protected and every provider is held to the highest standards of the Ministry.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-primary-fixed flex items-center justify-center rounded-xl">
                    <span className="material-symbols-outlined text-primary">verified</span>
                  </div>
                  <h5 className="font-bold text-primary">Reducing Fraud</h5>
                  <p className="text-sm text-on-surface-variant">Blockchain-backed verification for all licenses and service providers.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-secondary-container flex items-center justify-center rounded-xl">
                    <span className="material-symbols-outlined text-secondary">health_and_safety</span>
                  </div>
                  <h5 className="font-bold text-primary">Real-time Safety</h5>
                  <p className="text-sm text-on-surface-variant">Direct 24/7 link to emergency services and tourist police.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Bento Grid */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-12">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-primary font-headline text-5xl font-extrabold mb-6 tracking-tight">Ecosystem of Protection</h2>
            <p className="text-on-surface-variant font-medium">Experience Egypt with the confidence of official state protection and verified quality control.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Trust Map */}
            <div className="md:col-span-2 bg-surface-container-lowest rounded-3xl p-8 trust-shadow hover:-translate-y-1 transition-transform overflow-hidden relative group">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <span className="bg-primary/5 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest font-label mb-6 inline-block">Interactive Utility</span>
                  <h3 className="text-3xl font-headline font-bold text-primary mb-4">The Trust Map</h3>
                  <p className="text-on-surface-variant max-w-sm">Every hotel, guide, and shop on this map has been physically inspected and digitally verified by the Ministry.</p>
                </div>
                <Link to="/verified-places" className="mt-8 self-start px-6 py-2 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all flex items-center gap-2">
                  Launch Explorer <span className="material-symbols-outlined text-base">map</span>
                </Link>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 md:opacity-100 group-hover:scale-105 transition-transform">
                <img className="w-full h-full object-cover" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAywm5u8enX2Y6GdgZxlXk--FOIKFipRZZTRUogWGl6qmYIljUfWkc93OS9etT-VP8EFYQoOVbuQ0cOfy9GApkI4n3mWG5B3XIF5Mol4laBXwT2rszQBbsL4hvaHb0WX6tIQgj7NrIC5hptpHOKuvakqipnMr4hd7TtOJkibVdLvmd2DXEJsR0Bnb1lWQeeSjWiBEhFUI86Ovu7qV0ViGA4aCEfeVEMmxTp4ZJ5rXIkCF-m6A7I0QupAO_qdJXl2_jnXBVSRFTo0M6R"/>
              </div>
            </div>
            {/* Verified Places */}
            <div className="bg-primary-container text-white rounded-3xl p-8 trust-shadow hover:-translate-y-1 transition-transform flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-4xl text-secondary-fixed mb-6" style={{ fontVariationSettings: "'FILL' 1" }}>new_releases</span>
                <h3 className="text-2xl font-headline font-bold mb-4">Verified Places</h3>
                <p className="text-white/70 font-light">Browse the collection of "Platinum Certified" restaurants, landmarks, and transportation services.</p>
              </div>
              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 text-sm"><span className="material-symbols-outlined text-secondary-fixed text-base">check_circle</span> Quality Inspected</li>
                <li className="flex items-center gap-3 text-sm"><span className="material-symbols-outlined text-secondary-fixed text-base">check_circle</span> Price Protected</li>
                <li className="flex items-center gap-3 text-sm"><span className="material-symbols-outlined text-secondary-fixed text-base">check_circle</span> Tax Compliant</li>
              </ul>
            </div>
            {/* Safety & Complaints */}
            <div className="bg-white rounded-3xl p-8 trust-shadow hover:-translate-y-1 transition-transform flex flex-col md:flex-row gap-8 md:col-span-3">
              <div className="md:w-1/3">
                <div className="w-16 h-16 bg-error-container text-on-error-container flex items-center justify-center rounded-2xl mb-6">
                  <span className="material-symbols-outlined text-3xl">gavel</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Safety & Complaints</h3>
                <p className="text-on-surface-variant font-light mb-6">Immediate arbitration for any service dispute. Your voice is directly heard by the Ministry of Antiquities.</p>
                <Link to="/complaints" className="bg-error text-white px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-red-700 transition-colors w-fit">
                  File Rapid Report <span className="material-symbols-outlined text-base">emergency</span>
                </Link>
              </div>
              <div className="md:w-2/3 grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-secondary">
                  <h4 className="font-bold text-primary text-lg mb-2">Escrow Protection</h4>
                  <p className="text-xs text-on-surface-variant">Payments made through the platform are held until service completion, ensuring full satisfaction.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-primary">
                  <h4 className="font-bold text-primary text-lg mb-2">Tourist Police</h4>
                  <p className="text-xs text-on-surface-variant">One-tap connection to dedicated tourism officers at your current GPS location.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-secondary">
                  <h4 className="font-bold text-primary text-lg mb-2">Fraud Detection</h4>
                  <p className="text-xs text-on-surface-variant">AI-powered monitoring of pricing patterns to detect and prevent price gouging.</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-2xl border-l-4 border-primary">
                  <h4 className="font-bold text-primary text-lg mb-2">Identity Shield</h4>
                  <p className="text-xs text-on-surface-variant">Verified profiles protect your personal data during interactions with local vendors.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-12">
          <h6 className="text-center text-slate-400 font-label uppercase tracking-widest text-xs mb-12">Integrated with National Systems</h6>
          <div className="flex flex-wrap justify-center gap-16 opacity-40 grayscale">
            <span className="text-2xl font-bold font-headline">GOV.EG</span>
            <span className="text-2xl font-bold font-headline">Ministry of Interior</span>
            <span className="text-2xl font-bold font-headline">Central Bank of Egypt</span>
            <span className="text-2xl font-bold font-headline">Civil Aviation</span>
            <span className="text-2xl font-bold font-headline">Supreme Council of Antiquities</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
