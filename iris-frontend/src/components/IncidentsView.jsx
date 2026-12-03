import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, Wind, MapPin, Clock, BarChart2 } from 'lucide-react';

function IncidentPreviewArt({ type }) {
  if (type === 'pothole') {
    return (
      <svg viewBox="0 0 180 150" className="w-full h-full object-cover rounded-xl bg-slate-200">
        <rect width="180" height="150" fill="#64748B" />
        <path d="M0 100 L180 75 L180 150 L0 150 Z" fill="#475569" />
        <line x1="20" y1="118" x2="160" y2="98" stroke="#FACC15" strokeWidth="3" strokeDasharray="12 10" />
        <ellipse cx="92" cy="112" rx="34" ry="14" fill="#1E293B" stroke="#334155" strokeWidth="3" />
        <ellipse cx="90" cy="113" rx="22" ry="8" fill="#0F172A" />
        <rect x="12" y="12" width="64" height="20" rx="6" fill="rgba(15,23,42,0.7)" />
        <text x="44" y="25" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="600">
          CAM-02 AI
        </text>
      </svg>
    );
  }
  if (type === 'air') {
    return (
      <svg viewBox="0 0 180 150" className="w-full h-full object-cover rounded-xl">
        <defs>
          <linearGradient id="smogSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <rect width="180" height="150" fill="url(#smogSky)" />
        <rect x="18" y="65" width="28" height="85" fill="#94A3B8" rx="2" />
        <rect x="52" y="45" width="34" height="105" fill="#64748B" rx="2" />
        <rect x="94" y="72" width="32" height="78" fill="#94A3B8" rx="2" />
        <rect x="132" y="55" width="30" height="95" fill="#64748B" rx="2" />
        <circle cx="140" cy="28" r="14" fill="#F59E0B" opacity="0.7" />
        <rect x="12" y="12" width="76" height="20" rx="6" fill="rgba(15,23,42,0.7)" />
        <text x="50" y="25" textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="600">
          PM2.5: 156
        </text>
      </svg>
    );
  }
  // Default: Traffic Congestion street scene matching screenshot
  return (
    <svg viewBox="0 0 180 150" className="w-full h-full object-cover rounded-xl">
      <rect width="180" height="150" fill="#CBD5E1" />
      {/* Trees */}
      <circle cx="16" cy="40" r="22" fill="#4ADE80" opacity="0.8" />
      <circle cx="162" cy="36" r="24" fill="#22C55E" opacity="0.8" />
      {/* Road */}
      <polygon points="55,20 125,20 175,150 5,150" fill="#64748B" />
      <line x1="90" y1="22" x2="90" y2="150" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="8 6" />
      {/* Cars */}
      <rect x="44" y="96" width="26" height="32" rx="5" fill="#F8FAFC" />
      <rect x="48" y="100" width="18" height="10" rx="2" fill="#334155" />
      <rect x="108" y="102" width="28" height="34" rx="5" fill="#EF4444" />
      <rect x="112" y="106" width="20" height="10" rx="2" fill="#1E293B" />
      <rect x="65" y="58" width="20" height="24" rx="4" fill="#3B82F6" />
      <rect x="96" y="64" width="20" height="24" rx="4" fill="#E2E8F0" />
      <rect x="52" y="34" width="16" height="18" rx="3" fill="#F59E0B" />
      <rect x="104" y="36" width="16" height="18" rx="3" fill="#1E293B" />
    </svg>
  );
}

export default function IncidentsView({ incidents, onViewOnMap }) {
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(incidents[0]?.id);

  const counts = {
    All: incidents.length,
    Traffic: incidents.filter((i) => i.category === 'Traffic').length,
    Road: incidents.filter((i) => i.category === 'Road').length,
    Environment: incidents.filter((i) => i.category === 'Environment').length,
  };

  const filtered =
    filter === 'All' ? incidents : incidents.filter((i) => i.category === filter);

  const selectedIncident =
    filtered.find((i) => i.id === selectedId) || filtered[0] || incidents[0];

  const renderIcon = (category) => {
    if (category === 'Traffic') {
      return (
        <span className="w-10 h-10 rounded-full bg-rose-100/80 flex items-center justify-center flex-shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#EF4444] text-white flex items-center justify-center">
            <AlertCircle className="w-4.5 h-4.5" strokeWidth={2.5} />
          </span>
        </span>
      );
    }
    if (category === 'Road') {
      return (
        <span className="w-10 h-10 rounded-full bg-orange-100/80 flex items-center justify-center flex-shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" strokeWidth={2.4} />
          </span>
        </span>
      );
    }
    return (
      <span className="w-10 h-10 rounded-full bg-amber-100/80 flex items-center justify-center flex-shrink-0">
        <span className="w-8 h-8 rounded-full bg-[#FACC15] text-white flex items-center justify-center">
          <Wind className="w-4 h-4" strokeWidth={2.4} />
        </span>
      </span>
    );
  };

  const severityBadge = (severity) => {
    if (severity === 'High') {
      return 'bg-[#F87171] text-white';
    }
    if (severity === 'Medium') {
      return 'bg-[#FDE047] text-[#713F12]';
    }
    return 'bg-slate-200 text-slate-700';
  };

  return (
    <div className="space-y-4">
      {/* Filter Pills */}
      <div className="flex flex-nowrap sm:flex-wrap items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
        {['All', 'Traffic', 'Road', 'Environment'].map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              onClick={() => {
                setFilter(tab);
                const firstMatch =
                  tab === 'All'
                    ? incidents[0]
                    : incidents.find((i) => i.category === tab);
                if (firstMatch) setSelectedId(firstMatch.id);
              }}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                active
                  ? 'iris-purple-btn text-white'
                  : 'bg-white border border-slate-200/90 text-[#1F2937] hover:border-violet-300'
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          );
        })}
      </div>

      {/* 2-Column Incidents Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Scrollable Incident Cards List */}
        <div className="lg:col-span-7 space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
          {filtered.map((inc) => {
            const isSelected = selectedIncident?.id === inc.id;
            return (
              <button
                key={inc.id}
                onClick={() => setSelectedId(inc.id)}
                className={`w-full iris-card rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-violet-500/60 border-violet-300 bg-violet-50/20'
                    : 'hover:border-violet-200'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {renderIcon(inc.category)}
                  <div className="min-w-0">
                    <div className="text-[15px] font-bold text-[#111827] truncate">
                      {inc.title}
                    </div>
                    <div className="text-[13px] text-[#64748B] truncate">{inc.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-[12.5px] font-medium text-[#4B5563] hidden sm:inline">
                    {inc.timeAgo}
                  </span>
                  <span
                    className={`px-3.5 py-1 rounded-full text-[12px] font-semibold min-w-[74px] text-center ${severityBadge(
                      inc.severity
                    )}`}
                  >
                    {inc.severity}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Incident Details Card */}
        {selectedIncident && (
          <div className="lg:col-span-5 iris-card rounded-2xl p-5">
            <h2 className="text-[18px] font-bold text-[#111827] mb-4">Incident Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              {/* Thumbnail */}
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-[145px] rounded-xl overflow-hidden border border-slate-200/80 shadow-xs">
                <IncidentPreviewArt type={selectedIncident.imageType} />
              </div>

              {/* Meta Details */}
              <div className="sm:col-span-7 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[16px] font-bold text-[#111827]">
                    {selectedIncident.title}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-[12px] font-semibold ${severityBadge(
                      selectedIncident.severity
                    )}`}
                  >
                    {selectedIncident.severity}
                  </span>
                </div>

                <div className="space-y-2 pt-1 text-[13px]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#64748B] flex-shrink-0" />
                    <span className="text-[#64748B]">Location</span>
                    <span className="font-semibold text-[#111827] truncate">
                      {selectedIncident.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#64748B] flex-shrink-0" />
                    <span className="text-[#64748B]">Reported</span>
                    <span className="font-semibold text-[#111827]">
                      {selectedIncident.timeAgo}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-[#64748B] flex-shrink-0" />
                    <span className="text-[#64748B]">Severity</span>
                    <span className="font-semibold text-[#111827]">
                      {selectedIncident.severity}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[12.5px] text-[#4B5563] bg-[#F8FAFC] border border-slate-200/70 rounded-xl p-3">
              {selectedIncident.description}
            </p>

            <button
              onClick={() => onViewOnMap(selectedIncident)}
              className="mt-4 w-full py-3 rounded-xl iris-purple-btn text-white font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <MapPin className="w-4.5 h-4.5" />
              <span>View on Map</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
