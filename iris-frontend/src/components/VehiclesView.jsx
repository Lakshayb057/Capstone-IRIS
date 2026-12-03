import React, { useState } from 'react';
import { Bus } from 'lucide-react';
import CityMapCanvas from './CityMapCanvas';
import VehicleInspectionPanel from './VehicleInspectionPanel';

export default function VehiclesView({ cityData, vehicles, incidents }) {
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]);

  return (
    <div className="space-y-4">
      {/* Quick Fleet Selector Strip */}
      <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
        {vehicles.map((v) => {
          const active = selectedVehicle?.id === v.id;
          return (
            <button
              key={v.id}
              onClick={() => setSelectedVehicle(v)}
              className={`flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'iris-purple-btn text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-violet-300'
              }`}
            >
              <Bus className="w-4 h-4" />
              <span>{v.name}</span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full ${
                  active ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {v.speed}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split View matching IRIS_Vehicle_Inspection_Light.png */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
        <div className="lg:col-span-7 xl:col-span-7 h-[320px] sm:h-[400px] lg:h-auto lg:min-h-[calc(100vh-195px)]">
          <CityMapCanvas
            cityName={cityData.centerLabel}
            vehicles={vehicles}
            incidents={incidents.slice(0, 2)}
            layers={{
              vehicles: true,
              routes: true,
              incidents: false,
              hazards: true,
              airQuality: false,
            }}
            selectedVehicleId={selectedVehicle?.id}
            onSelectVehicle={(v) => setSelectedVehicle(v)}
            showControls={false}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-5">
          <VehicleInspectionPanel
            vehicle={selectedVehicle || vehicles[0]}
            onClose={null}
          />
        </div>
      </div>
    </div>
  );
}
