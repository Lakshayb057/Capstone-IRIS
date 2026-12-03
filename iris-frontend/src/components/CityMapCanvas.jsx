import React, { useState } from 'react';
import { Plus, Minus, Layers, Bus, AlertTriangle, Wind, AlertCircle } from 'lucide-react';

export default function CityMapCanvas({
  cityName = 'Jalandhar',
  vehicles = [],
  incidents = [],
  layers = { vehicles: true, routes: true, incidents: true, hazards: true, airQuality: true },
  selectedVehicleId = null,
  focusedIncidentId = null,
  onSelectVehicle,
  onSelectIncident,
  showControls = true,
  onToggleLayersDrawer,
}) {
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)));

  // Filter incidents by active layers
  const visibleIncidents = incidents.filter((inc) => {
    if (inc.category === 'Traffic') return layers.incidents;
    if (inc.category === 'Road') return layers.hazards;
    if (inc.category === 'Environment') return layers.airQuality;
    return true;
  });

  // Show top 4 representative incidents on the map unless focused
  const mapIncidents = visibleIncidents.slice(0, 4);

  return (
    <div className="relative w-full h-full min-h-[380px] rounded-2xl overflow-hidden bg-[#F1F3F6] border border-slate-200/80 select-none">
      {/* Zoomable SVG Map Layer */}
      <div
        className="w-full h-full transition-transform duration-300 ease-out origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
        >
          {/* Base Map Background */}
          <rect width="800" height="500" fill="#F2F4F7" />

          {/* Subtle Parks & Water Features */}
          <path d="M0 160 L85 155 L95 235 L0 245 Z" fill="#DDF0F8" opacity="0.85" />
          <path d="M510 10 L610 10 L590 85 L495 75 Z" fill="#E3F2E6" opacity="0.8" />
          <path d="M180 340 L260 330 L275 410 L195 420 Z" fill="#E3F2E6" opacity="0.7" />
          <path d="M650 310 L760 290 L785 390 L670 405 Z" fill="#E3F2E6" opacity="0.65" />

          {/* Dense Secondary Street Grid */}
          <g stroke="#FFFFFF" strokeWidth="3.5" opacity="0.9">
            <line x1="0" y1="65" x2="800" y2="115" />
            <line x1="0" y1="145" x2="800" y2="95" />
            <line x1="0" y1="220" x2="800" y2="265" />
            <line x1="0" y1="325" x2="800" y2="295" />
            <line x1="0" y1="415" x2="800" y2="390" />
            <line x1="95" y1="0" x2="140" y2="500" />
            <line x1="210" y1="0" x2="175" y2="500" />
            <line x1="330" y1="0" x2="365" y2="500" />
            <line x1="465" y1="0" x2="430" y2="500" />
            <line x1="590" y1="0" x2="640" y2="500" />
            <line x1="705" y1="0" x2="680" y2="500" />
          </g>

          {/* Fine Tertiary Streets */}
          <g stroke="#E5E9F0" strokeWidth="1.5">
            <line x1="40" y1="0" x2="320" y2="500" />
            <line x1="260" y1="0" x2="540" y2="500" />
            <line x1="520" y1="0" x2="290" y2="500" />
            <line x1="0" y1="280" x2="800" y2="180" />
            <line x1="0" y1="460" x2="800" y2="350" />
          </g>

          {/* Ring Road & Arterial Highways */}
          <path
            d="M 0 360 Q 190 295 310 340 T 595 310 L 800 205"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Active Monitored Routes (when Routes layer is enabled) */}
          {layers.routes && (
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Green Northern Corridor */}
              <path d="M 0 325 L 180 265 L 330 0" stroke="#4ADE80" strokeWidth="4" />
              {/* Green-Yellow-Green Southern Loop */}
              <path d="M 110 500 L 210 365 L 285 355" stroke="#A3E635" strokeWidth="4" />
              <path d="M 285 355 Q 380 395 545 360 L 800 215" stroke="#22C55E" strokeWidth="4" />
              {/* Purple Active Bus Route R-12 */}
              <path d="M 285 355 L 335 330 L 335 235 L 305 180" stroke="#7C3AED" strokeWidth="4.5" />
              {/* Blue-Green Connector */}
              <path d="M 465 0 L 515 190 L 580 265" stroke="#38BDF8" strokeWidth="3.5" opacity="0.85" />
              {/* Traffic Bottleneck Red/Orange Segment */}
              <path d="M 595 310 L 665 450 L 705 500" stroke="#FB923C" strokeWidth="3.5" opacity="0.8" />
              <path d="M 245 260 L 245 355" stroke="#F87171" strokeWidth="2.5" opacity="0.8" />
            </g>
          )}

          {/* City Center Label */}
          <text
            x="415"
            y="292"
            textAnchor="middle"
            className="fill-[#1E293B] text-[22px] font-bold tracking-tight"
            style={{ paintOrder: 'stroke', stroke: '#FFFFFF', strokeWidth: 5, strokeLinejoin: 'round' }}
          >
            {cityName}
          </text>
        </svg>

        {/* Interactive Vehicle Pin Markers */}
        {layers.vehicles &&
          vehicles.map((v) => {
            const isSelected = selectedVehicleId === v.id;
            return (
              <button
                key={v.id}
                onClick={() => onSelectVehicle && onSelectVehicle(v)}
                title={`${v.name} — ${v.speed}`}
                style={{ left: `${v.coords.x}%`, top: `${v.coords.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer z-20 focus:outline-none"
              >
                {/* Halo Ring for Selected Vehicle */}
                {isSelected && (
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-violet-500/20 ring-4 ring-violet-400/35 animate-pulse pointer-events-none" />
                )}

                <div
                  className={`relative flex items-center justify-center rounded-full shadow-lg border-2 border-white transition-transform duration-150 ${
                    isSelected
                      ? 'w-11 h-11 bg-[#6D28D9] scale-110'
                      : 'w-9 h-9 bg-[#7C3AED] group-hover:scale-110'
                  }`}
                >
                  <Bus className="w-4.5 h-4.5 text-white" strokeWidth={2.2} />
                  {/* Pin pointer */}
                  <span
                    className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-white ${
                      isSelected ? 'bg-[#6D28D9]' : 'bg-[#7C3AED]'
                    }`}
                  />
                </div>
              </button>
            );
          })}

        {/* Interactive Incident / Hazard / Air Quality Markers */}
        {mapIncidents.map((inc) => {
          const isFocused = focusedIncidentId === inc.id;
          let bgClass = 'bg-[#EF4444]';
          let Icon = AlertCircle;
          if (inc.category === 'Road') {
            bgClass = 'bg-[#F97316]';
            Icon = AlertTriangle;
          } else if (inc.category === 'Environment') {
            bgClass = 'bg-[#FACC15] text-white';
            Icon = Wind;
          }

          return (
            <button
              key={inc.id}
              onClick={() => onSelectIncident && onSelectIncident(inc)}
              title={`${inc.title} (${inc.location})`}
              style={{ left: `${inc.coords.x}%`, top: `${inc.coords.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-full group cursor-pointer z-10 focus:outline-none"
            >
              {isFocused && (
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-rose-500/25 ring-4 ring-rose-400/40 animate-ping pointer-events-none" />
              )}
              <div
                className={`relative w-9 h-9 rounded-full ${bgClass} text-white shadow-md border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform ${
                  isFocused ? 'scale-115 ring-2 ring-violet-600' : ''
                }`}
              >
                <Icon className="w-4.5 h-4.5" strokeWidth={2.3} />
                <span
                  className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r-2 border-b-2 border-white ${bgClass}`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Map Floating Controls (+ / - and Layers) */}
      {showControls && (
        <>
          <div className="absolute top-3.5 left-3.5 flex flex-col bg-white/95 backdrop-blur-xs rounded-xl border border-slate-200/90 shadow-md overflow-hidden z-30">
            <button
              onClick={handleZoomIn}
              aria-label="Zoom in"
              className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-colors cursor-pointer border-b border-slate-100"
            >
              <Plus className="w-4.5 h-4.5" strokeWidth={2.3} />
            </button>
            <button
              onClick={handleZoomOut}
              aria-label="Zoom out"
              className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-colors cursor-pointer"
            >
              <Minus className="w-4.5 h-4.5" strokeWidth={2.3} />
            </button>
          </div>

          {onToggleLayersDrawer && (
            <button
              onClick={onToggleLayersDrawer}
              aria-label="Map layers"
              className="absolute top-3.5 right-3.5 w-10 h-10 bg-white/95 backdrop-blur-xs rounded-xl border border-slate-200/90 shadow-md flex items-center justify-center text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-colors cursor-pointer z-30"
            >
              <Layers className="w-5 h-5" strokeWidth={2} />
            </button>
          )}
        </>
      )}
    </div>
  );
}
