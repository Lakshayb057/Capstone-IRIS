import React, { useState } from 'react';
import { TrendingUp, ShieldAlert, Gauge, Wind } from 'lucide-react';

export default function AnalyticsView({ cityData }) {
  const [range, setRange] = useState('Today');

  const corridorStats = [
    { name: 'GT Road Corridor', health: 74, incidents: 5, avgSpeed: '31 km/h', aqi: 138 },
    { name: 'Model Town Ring', health: 86, incidents: 3, avgSpeed: '42 km/h', aqi: 104 },
    { name: 'Civil Lines Loop', health: 81, incidents: 2, avgSpeed: '45 km/h', aqi: 128 },
    { name: 'North Loop (R-12)', health: 92, incidents: 2, avgSpeed: '48 km/h', aqi: 96 },
  ];

  return (
    <div className="space-y-5">
      {/* Timeframe selector */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          {['Today', '7 Days', '30 Days'].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold cursor-pointer transition-all ${
                range === r
                  ? 'iris-purple-btn text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-violet-300'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <span className="text-[13px] text-slate-500">
          Showing telemetry aggregates for <strong className="text-slate-800">{cityData.name}</strong>
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="iris-card rounded-2xl p-4 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[20px] font-bold text-slate-900">84.2%</div>
            <div className="text-[12.5px] text-slate-500">Road Health Index</div>
          </div>
        </div>

        <div className="iris-card rounded-2xl p-4 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[20px] font-bold text-slate-900">94.8%</div>
            <div className="text-[12.5px] text-slate-500">AI Detection Precision</div>
          </div>
        </div>

        <div className="iris-card rounded-2xl p-4 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Gauge className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[20px] font-bold text-slate-900">{cityData.speedProfile.avg}</div>
            <div className="text-[12.5px] text-slate-500">Fleet Mean Speed</div>
          </div>
        </div>

        <div className="iris-card rounded-2xl p-4 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Wind className="w-5 h-5" />
          </span>
          <div>
            <div className="text-[20px] font-bold text-slate-900">{cityData.pm25Trend.avg}</div>
            <div className="text-[12.5px] text-slate-500">Mean PM2.5 Exposure</div>
          </div>
        </div>
      </div>

      {/* Corridor Breakdown Table */}
      <div className="iris-card rounded-2xl p-5">
        <h2 className="text-[17px] font-bold text-slate-900 mb-4">
          Corridor Safety &amp; Air Quality Breakdown
        </h2>
        <div className="space-y-3">
          {corridorStats.map((c) => (
            <div
              key={c.name}
              className="iris-subcard rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
            >
              <div className="sm:col-span-4 font-semibold text-[14px] text-slate-900">
                {c.name}
              </div>
              <div className="sm:col-span-4 flex items-center gap-3">
                <span className="text-[12px] text-slate-500 w-20">Road Score</span>
                <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600"
                    style={{ width: `${c.health}%` }}
                  />
                </div>
                <span className="text-[12.5px] font-bold text-violet-700">{c.health}%</span>
              </div>
              <div className="sm:col-span-2 text-[13px] text-slate-600">
                Speed: <strong className="text-slate-900">{c.avgSpeed}</strong>
              </div>
              <div className="sm:col-span-2 text-right">
                <span className="px-2.5 py-1 rounded-full text-[12px] font-semibold bg-amber-100 text-amber-800">
                  {c.aqi} µg/m³
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
