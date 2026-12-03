import React, { useState } from 'react';
import { Bus, AlertTriangle, Leaf, ChevronUp, ChevronDown } from 'lucide-react';

function RoadIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8.5 5L4 27H28L23.5 5H8.5Z"
        fill="url(#roadGrad)"
        rx="2"
      />
      <defs>
        <linearGradient id="roadGrad" x1="16" y1="5" x2="16" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A855F7" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path d="M16 7.5V11.5M16 14.5V18.5M16 21.5V25" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function DashboardView({ cityData, onNavigate }) {
  const [hoveredSpeedIdx, setHoveredSpeedIdx] = useState(null);
  const [hoveredBarIdx, setHoveredBarIdx] = useState(null);

  const { kpis, speedProfile, pm25Trend } = cityData;

  // Build SVG path for Vehicle Speed Profile
  const chartW = 460;
  const chartH = 165;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxSpeed = 80;

  const pts = speedProfile.points.map((p, i) => {
    const x = padL + (i / (speedProfile.points.length - 1)) * innerW;
    const y = padT + innerH - (p.value / maxSpeed) * innerH;
    return { ...p, x, y };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const speedXTicks = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];

  return (
    <div className="space-y-5">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Active Vehicles */}
        <button
          onClick={() => onNavigate('vehicles')}
          className="iris-card rounded-2xl p-5 text-left hover:border-violet-300 transition-all cursor-pointer group"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center text-[#7C3AED] group-hover:scale-105 transition-transform">
              <Bus className="w-6 h-6" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[26px] font-bold text-[#111827] leading-none">
                {kpis.activeVehicles}
              </div>
              <div className="text-[13px] font-medium text-[#4B5563] mt-1">
                Active Vehicles
              </div>
            </div>
          </div>
          <div className="mt-3.5 flex items-center justify-center gap-1 text-[13.5px] font-semibold text-[#16A34A]">
            <ChevronUp className="w-4 h-4 stroke-[2.8]" />
            <span>{kpis.activeVehiclesDelta}</span>
          </div>
        </button>

        {/* Active Incidents */}
        <button
          onClick={() => onNavigate('incidents')}
          className="iris-card rounded-2xl p-5 text-left hover:border-rose-200 transition-all cursor-pointer group"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center text-[#EF4444] group-hover:scale-105 transition-transform">
              <AlertTriangle className="w-6 h-6 fill-[#EF4444] text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="text-[26px] font-bold text-[#111827] leading-none">
                {kpis.activeIncidents}
              </div>
              <div className="text-[13px] font-medium text-[#4B5563] mt-1">
                Active Incidents
              </div>
            </div>
          </div>
          <div
            className={`mt-3.5 flex items-center justify-center gap-1 text-[13.5px] font-semibold ${
              kpis.activeIncidentsDelta.startsWith('-') ? 'text-[#16A34A]' : 'text-[#EF4444]'
            }`}
          >
            {kpis.activeIncidentsDelta.startsWith('-') ? (
              <ChevronDown className="w-4 h-4 stroke-[2.8]" />
            ) : (
              <ChevronUp className="w-4 h-4 stroke-[2.8]" />
            )}
            <span>{kpis.activeIncidentsDelta}</span>
          </div>
        </button>

        {/* Monitored Routes */}
        <button
          onClick={() => onNavigate('live-map')}
          className="iris-card rounded-2xl p-5 text-left hover:border-violet-300 transition-all cursor-pointer group"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center group-hover:scale-105 transition-transform">
              <RoadIcon />
            </div>
            <div>
              <div className="text-[26px] font-bold text-[#111827] leading-none">
                {kpis.monitoredRoutes}
              </div>
              <div className="text-[13px] font-medium text-[#4B5563] mt-1">
                Monitored Routes
              </div>
            </div>
          </div>
          <div className="mt-3.5 flex items-center justify-center gap-1 text-[13.5px] font-semibold text-[#16A34A]">
            <ChevronUp className="w-4 h-4 stroke-[2.8]" />
            <span>{kpis.monitoredRoutesDelta}</span>
          </div>
        </button>

        {/* Air Quality */}
        <button
          onClick={() => onNavigate('analytics')}
          className="iris-card rounded-2xl p-5 text-left hover:border-emerald-200 transition-all cursor-pointer group"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-[#22C55E] group-hover:scale-105 transition-transform">
              <Leaf className="w-6 h-6 fill-[#22C55E] text-[#16A34A]" strokeWidth={1.8} />
            </div>
            <div>
              <div className="text-[26px] font-bold text-[#111827] leading-none">
                {kpis.aqi} <span className="text-[20px] font-bold">AQI</span>
              </div>
              <div className="text-[13px] font-medium text-[#4B5563] mt-1">
                Air Quality (PM2.5)
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-center">
            <span
              className={`inline-flex items-center px-4 py-1 rounded-full text-[12.5px] font-semibold ${
                kpis.aqiLabel === 'Good'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-[#FDE68A] text-[#78350F]'
              }`}
            >
              {kpis.aqiLabel}
            </span>
          </div>
        </button>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Vehicle Speed Profile */}
        <div className="iris-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-bold text-[#111827]">Vehicle Speed Profile</h2>
            <span className="text-[13.5px] text-[#4B5563]">
              Avg: <strong className="font-semibold text-[#111827]">{speedProfile.avg}</strong>
            </span>
          </div>

          <div className="relative w-full">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="speedAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Y Gridlines & Labels */}
              {[0, 20, 40, 60, 80].map((val) => {
                const y = padT + innerH - (val / maxSpeed) * innerH;
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#4B5563] text-[11px] font-medium"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Area & Line */}
              <path d={areaPath} fill="url(#speedAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Hover Points */}
              {pts.map((p, idx) => (
                <g
                  key={p.time}
                  onMouseEnter={() => setHoveredSpeedIdx(idx)}
                  onMouseLeave={() => setHoveredSpeedIdx(null)}
                  className="cursor-pointer"
                >
                  <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
                  {hoveredSpeedIdx === idx && (
                    <>
                      <line
                        x1={p.x}
                        y1={padT}
                        x2={p.x}
                        y2={padT + innerH}
                        stroke="#C4B5FD"
                        strokeDasharray="3 3"
                      />
                      <circle cx={p.x} cy={p.y} r="4.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform={`translate(${Math.min(Math.max(p.x - 32, padL), chartW - 74)}, ${Math.max(p.y - 32, 0)})`}>
                        <rect width="66" height="22" rx="6" fill="#1E1B4B" />
                        <text
                          x="33"
                          y="14.5"
                          textAnchor="middle"
                          className="fill-white text-[10.5px] font-semibold"
                        >
                          {p.value} km/h
                        </text>
                      </g>
                    </>
                  )}
                </g>
              ))}

              {/* X-Axis Labels */}
              {speedXTicks.map((label, idx) => {
                const x = padL + (idx / (speedXTicks.length - 1)) * innerW;
                return (
                  <text
                    key={label}
                    x={x}
                    y={chartH - 5}
                    textAnchor="middle"
                    className="fill-[#374151] text-[11px] font-medium"
                  >
                    {label}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* PM2.5 Trend */}
        <div className="iris-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-bold text-[#111827]">PM2.5 Trend</h2>
            <span className="text-[13.5px] text-[#4B5563]">
              Avg: <strong className="font-semibold text-[#111827]">{pm25Trend.avg}</strong>
            </span>
          </div>

          <div className="relative w-full">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto overflow-visible">
              <defs>
                <linearGradient id="pmBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              {/* Y Gridlines & Labels */}
              {[0, 50, 100, 150, 200].map((val) => {
                const y = padT + innerH - (val / 200) * innerH;
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#4B5563] text-[11px] font-medium"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Bars */}
              {pm25Trend.bars.map((bar, idx) => {
                const slotW = innerW / pm25Trend.bars.length;
                const barW = Math.min(42, slotW * 0.62);
                const x = padL + idx * slotW + (slotW - barW) / 2;
                const barH = (bar.value / 200) * innerH;
                const y = padT + innerH - barH;
                const isHovered = hoveredBarIdx === idx;

                return (
                  <g
                    key={bar.time}
                    onMouseEnter={() => setHoveredBarIdx(idx)}
                    onMouseLeave={() => setHoveredBarIdx(null)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={barH}
                      rx="5"
                      fill="url(#pmBarGrad)"
                      opacity={isHovered ? 1 : 0.9}
                    />
                    {isHovered && (
                      <g transform={`translate(${x + barW / 2 - 34}, ${Math.max(y - 26, 0)})`}>
                        <rect width="68" height="21" rx="6" fill="#1E1B4B" />
                        <text
                          x="34"
                          y="14"
                          textAnchor="middle"
                          className="fill-white text-[10.5px] font-semibold"
                        >
                          {bar.value} µg/m³
                        </text>
                      </g>
                    )}
                    <text
                      x={x + barW / 2}
                      y={chartH - 5}
                      textAnchor="middle"
                      className="fill-[#374151] text-[11px] font-medium"
                    >
                      {bar.time}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
