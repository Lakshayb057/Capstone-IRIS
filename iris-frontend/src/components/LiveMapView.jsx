import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import CityMapCanvas from './CityMapCanvas';
import VehicleInspectionPanel from './VehicleInspectionPanel';

const LAYER_OPTIONS = [
  { key: 'vehicles', label: 'Vehicles' },
  { key: 'routes', label: 'Routes' },
  { key: 'incidents', label: 'Incidents' },
  { key: 'hazards', label: 'Hazards' },
  { key: 'airQuality', label: 'Air Quality' },
];

export default function LiveMapView({
  cityData,
  vehicles,
  incidents,
  focusedIncident,
  onClearFocusedIncident,
}) {
  const [layers, setLayers] = useState({
    vehicles: true,
    routes: true,
    incidents: true,
    hazards: true,
    airQuality: true,
  });
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [activeIncident, setActiveIncident] = useState(focusedIncident || null);

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
      {/* Map Area */}
      <div className="lg:col-span-8 xl:col-span-9 relative h-[340px] sm:h-[420px] lg:h-auto lg:min-h-[calc(100vh-145px)]">
        <CityMapCanvas
          cityName={cityData.centerLabel}
          vehicles={vehicles}
          incidents={incidents}
          layers={layers}
          selectedVehicleId={selectedVehicle?.id}
          focusedIncidentId={activeIncident?.id || focusedIncident?.id}
          onSelectVehicle={(v) => {
            setSelectedVehicle(v);
            setActiveIncident(null);
          }}
          onSelectIncident={(inc) => {
            setActiveIncident(inc);
            setSelectedVehicle(null);
          }}
          onToggleLayersDrawer={() => setSelectedVehicle(null)}
        />

        {/* Floating Focused Incident Banner */}
        {(activeIncident || focusedIncident) && (
          <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto sm:w-96 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-3.5 shadow-lg z-30 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <AlertCircle className="w-4.5 h-4.5" />
              </span>
              <div>
                <div className="text-[13.5px] font-bold text-slate-900">
                  {(activeIncident || focusedIncident).title}
                </div>
                <div className="text-[12px] text-slate-600">
                  {(activeIncident || focusedIncident).location} •{' '}
                  {(activeIncident || focusedIncident).timeAgo}
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveIncident(null);
                onClearFocusedIncident && onClearFocusedIncident();
              }}
              className="text-[12px] font-semibold text-violet-600 hover:text-violet-800 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Right Side Panel: Vehicle Inspection (if selected) OR Map Layers */}
      <div className="lg:col-span-4 xl:col-span-3">
        {selectedVehicle ? (
          <VehicleInspectionPanel
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
          />
        ) : (
          <div className="iris-card rounded-2xl p-5 h-full flex flex-col justify-between">
            <div>
              <h2 className="text-[17px] font-bold text-[#111827] mb-4">Map Layers</h2>
              <div className="space-y-3">
                {LAYER_OPTIONS.map((opt) => {
                  const checked = layers[opt.key];
                  return (
                    <button
                      key={opt.key}
                      onClick={() => toggleLayer(opt.key)}
                      className="w-full flex items-center gap-3 text-left group cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                          checked
                            ? 'bg-[#7C3AED] text-white shadow-xs'
                            : 'bg-white border-2 border-slate-300 group-hover:border-violet-400'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <span className="text-[14.5px] font-medium text-[#1F2937] group-hover:text-violet-700 transition-colors">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Legend */}
            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#EF4444] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                  !
                </span>
                <span className="text-[13.5px] font-medium text-[#1F2937]">
                  Traffic Bottleneck
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#F97316] flex-shrink-0" />
                <span className="text-[13.5px] font-medium text-[#1F2937]">Road Hazard</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-[#FACC15] flex-shrink-0" />
                <span className="text-[13.5px] font-medium text-[#1F2937]">High Pollution</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
