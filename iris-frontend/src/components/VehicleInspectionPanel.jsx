import React, { useState } from 'react';
import {
  X,
  Bus,
  MapPin,
  Gauge,
  Users,
  Activity,
  Thermometer,
  Cloud,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';

export default function VehicleInspectionPanel({ vehicle, onClose }) {
  const [activeTab, setActiveTab] = useState('telemetry');

  if (!vehicle) return null;

  return (
    <div className="iris-card rounded-2xl p-5 flex flex-col justify-between h-full">
      <div>
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-violet-100 text-[#7C3AED] flex items-center justify-center">
              <MapPin className="w-3.5 h-3.5" strokeWidth={2.4} />
            </span>
            <h2 className="text-[17px] font-bold text-[#111827]">Vehicle Inspection</h2>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close inspection panel"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          )}
        </div>

        {/* Vehicle Identity Banner */}
        <div className="mt-4 flex items-center justify-between gap-2 bg-[#F8F9FC] border border-slate-200/70 rounded-xl px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <Bus className="w-5 h-5 text-[#7C3AED]" strokeWidth={2.2} />
            <span className="text-[15.5px] font-bold text-[#111827]">{vehicle.name}</span>
          </div>
          <span className="px-3 py-1 rounded-full text-[12px] font-semibold bg-[#86EFAC]/70 text-[#14532D]">
            {vehicle.status}
          </span>
        </div>

        {/* 2x2 Info Grid */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="iris-subcard rounded-xl p-3 flex items-center gap-2.5">
            <MapPin className="w-4.5 h-4.5 text-[#4B5563] flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11.5px] text-[#64748B]">Route</div>
              <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                {vehicle.route}
              </div>
            </div>
          </div>

          <div className="iris-subcard rounded-xl p-3 flex items-center gap-2.5">
            <Gauge className="w-4.5 h-4.5 text-[#4B5563] flex-shrink-0" />
            <div>
              <div className="text-[11.5px] text-[#64748B]">Speed</div>
              <div className="text-[13.5px] font-semibold text-[#111827]">{vehicle.speed}</div>
            </div>
          </div>

          <div className="iris-subcard rounded-xl p-3 flex items-center gap-2.5">
            <Users className="w-4.5 h-4.5 text-[#4B5563] flex-shrink-0" />
            <div>
              <div className="text-[11.5px] text-[#64748B]">Occupancy</div>
              <div className="text-[13.5px] font-semibold text-[#111827]">
                {vehicle.occupancy}
              </div>
            </div>
          </div>

          <div className="iris-subcard rounded-xl p-3 flex items-center gap-2.5">
            <Activity className="w-4.5 h-4.5 text-[#4B5563] flex-shrink-0" />
            <div>
              <div className="text-[11.5px] text-[#64748B]">Health</div>
              <div
                className={`text-[13.5px] font-semibold ${
                  vehicle.health === 'Normal' ? 'text-[#111827]' : 'text-amber-600'
                }`}
              >
                {vehicle.health}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mt-4 grid grid-cols-3 gap-2 p-1 bg-slate-100/80 rounded-xl">
          {[
            { id: 'telemetry', label: 'Telemetry' },
            { id: 'route', label: 'Route' },
            { id: 'history', label: 'History' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 rounded-lg text-[13px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'iris-purple-btn text-white'
                    : 'text-[#374151] hover:bg-white/70 hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="mt-4">
          {activeTab === 'telemetry' && (
            <div className="grid grid-cols-2 gap-3">
              <div className="iris-subcard rounded-xl p-3.5 flex items-center gap-3">
                <Thermometer className="w-6 h-6 text-[#374151] flex-shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="text-[12px] text-[#64748B]">Temperature</div>
                  <div className="text-[16px] font-bold text-[#111827] mt-0.5">
                    {vehicle.temperature}
                  </div>
                </div>
              </div>

              <div className="iris-subcard rounded-xl p-3.5 flex items-center gap-3">
                <Cloud className="w-6 h-6 text-[#374151] flex-shrink-0" strokeWidth={1.8} />
                <div>
                  <div className="text-[12px] text-[#64748B]">PM2.5</div>
                  <div className="text-[16px] font-bold text-[#111827] mt-0.5">
                    {vehicle.pm25}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'route' && (
            <div className="iris-subcard rounded-xl p-3.5 space-y-2.5 max-h-[165px] overflow-y-auto">
              {vehicle.stops.map((stop, i) => (
                <div key={stop.name} className="flex items-center justify-between text-[13px]">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        stop.status === 'completed'
                          ? 'bg-emerald-500'
                          : stop.status === 'current'
                          ? 'bg-violet-600 ring-4 ring-violet-200'
                          : 'bg-slate-300'
                      }`}
                    />
                    <span
                      className={
                        stop.status === 'current'
                          ? 'font-semibold text-violet-800'
                          : 'text-slate-700'
                      }
                    >
                      {i + 1}. {stop.name}
                    </span>
                  </div>
                  <span className="text-[12px] text-slate-500 font-medium">{stop.time}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="iris-subcard rounded-xl p-3.5 space-y-2.5 max-h-[165px] overflow-y-auto">
              {vehicle.history.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-[12.5px]">
                  {item.type === 'warning' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  ) : item.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-4 h-4 text-violet-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <span className="font-semibold text-slate-800 mr-1.5">{item.time}</span>
                    <span className="text-slate-600">{item.event}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
