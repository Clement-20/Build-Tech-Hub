import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 bg-stone-950 text-stone-400 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xl font-bold text-white font-display tracking-tight block">
              BuildTech
            </span>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Direct structural building materials supply and crane logistics hub serving commercial contractors and civil engineers across Nigeria.
            </p>
          </div>

          {/* Materials (3 Cols) */}
          <div className="lg:col-span-3 text-xs space-y-2.5">
            <h4 className="font-semibold text-white tracking-wide">Core Specifications</h4>
            <p className="text-stone-400">Dangote &amp; BUA Grade 42.5N Cement</p>
            <p className="text-stone-400">High-Yield Deformed Steel Rebar (Y12–Y25)</p>
            <p className="text-stone-400">Kiln-Dried 2x6 Structural Hardwood</p>
            <p className="text-stone-400">0.55mm Longspan Aluminum Roofing</p>
          </div>

          {/* Engineering Tools (2 Cols) */}
          <div className="lg:col-span-2 text-xs space-y-2.5">
            <h4 className="font-semibold text-white tracking-wide">Capabilities</h4>
            <p className="text-stone-400">Slab &amp; Framing Estimator</p>
            <p className="text-stone-400">AI Quantity Takeoff</p>
            <p className="text-stone-400">Boom Crane Offloading</p>
            <p className="text-stone-400">Corporate Net-30 Credit</p>
          </div>

          {/* Central Depot (3 Cols) */}
          <div className="lg:col-span-3 text-xs space-y-2.5">
            <h4 className="font-semibold text-white tracking-wide">Central Logistics Depot</h4>
            <p className="text-stone-400">Plot 14 Commercial Avenue, Ikeja, Lagos</p>
            <p className="text-stone-400 font-mono tabular-nums">+234 800 284 5348</p>
            <p className="text-stone-400">orders@buildtechhub.ng</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {new Date().getFullYear()} BuildTech Hub Nigeria Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>SONCAP Certified</span>
            <span aria-hidden="true">·</span>
            <span>NIS ISO 9001 Compliant</span>
            <span aria-hidden="true">·</span>
            <span>Direct Site Dispatch</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
