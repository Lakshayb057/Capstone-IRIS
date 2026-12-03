import React, { useState } from 'react';
import {
  Home,
  Map,
  CarFront,
  AlertTriangle,
  BarChart2,
  FileText,
  Settings,
  ChevronDown,
  Check,
  X,
} from 'lucide-react';
import IrisLogo from './IrisLogo';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'live-map', label: 'Live Map', icon: Map },
  { id: 'vehicles', label: 'Vehicles', icon: CarFront },
  { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activePage,
  onNavigate,
  cities,
  selectedCity,
  onSelectCity,
  onClose,
}) {
  const [cityOpen, setCityOpen] = useState(false);

  return (
    <aside className="iris-sidebar w-[256px] md:w-[236px] h-full min-h-[100dvh] flex-shrink-0 flex flex-col justify-between p-4 pb-[max(1rem,env(safe-area-inset-bottom))] select-none">
      <div>
        {/* Brand + Optional Mobile Close Button */}
        <div className="mb-6 pt-1 flex items-start justify-between gap-2">
          <IrisLogo />
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-xl bg-slate-100/80 hover:bg-violet-100 text-slate-600 hover:text-violet-700 flex items-center justify-center transition-colors cursor-pointer md:hidden flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Nav Links */}
        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[14.5px] transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#EDE9FE] text-[#6D28D9] font-semibold shadow-xs'
                    : 'text-[#374151] font-medium hover:bg-[#F3F4F6] hover:text-[#111827]'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] flex-shrink-0 ${
                    isActive ? 'text-[#6D28D9]' : 'text-[#4B5563]'
                  }`}
                  strokeWidth={isActive ? 2.2 : 1.9}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom City Selector */}
      <div className="relative mt-6 pt-2">
        <button
          onClick={() => setCityOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-slate-200/90 rounded-xl shadow-xs hover:border-violet-300 transition-colors cursor-pointer text-[13.5px]"
        >
          <span className="text-[#64748B]">
            City:{' '}
            <strong className="font-semibold text-[#111827]">{selectedCity.name}</strong>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#64748B] transition-transform duration-150 ${
              cityOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {cityOpen && (
          <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-30">
            {cities.map((city) => {
              const selected = city.id === selectedCity.id;
              return (
                <button
                  key={city.id}
                  onClick={() => {
                    onSelectCity(city);
                    setCityOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2 text-[13.5px] text-left cursor-pointer transition-colors ${
                    selected
                      ? 'bg-violet-50 text-violet-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{city.name}</span>
                  {selected && <Check className="w-4 h-4 text-violet-600" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
