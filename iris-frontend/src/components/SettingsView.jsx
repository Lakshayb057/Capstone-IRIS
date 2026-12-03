import React, { useState } from 'react';
import { Bell, Shield, Radio, Check } from 'lucide-react';

export default function SettingsView({ cityData }) {
  const [settings, setSettings] = useState({
    autoAlertHighSeverity: true,
    pm25ThresholdAlert: true,
    edgeVisionPothole: true,
    telemetryInterval: '5s',
  });
  const [saved, setSaved] = useState(false);

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-8 iris-card rounded-2xl p-5 space-y-5">
        <h2 className="text-[17px] font-bold text-slate-900">
          System &amp; Telemetry Preferences ({cityData.name})
        </h2>

        <div className="space-y-3">
          {[
            {
              key: 'autoAlertHighSeverity',
              icon: Bell,
              title: 'High-Severity Incident Push Alerts',
              desc: 'Notify Municipal Authority console immediately on High traffic or hazard alerts',
            },
            {
              key: 'pm25ThresholdAlert',
              icon: Radio,
              title: 'PM2.5 Air Quality Threshold (> 150 µg/m³)',
              desc: 'Trigger automated pollution alerts when bus sensors record unhealthy PM2.5',
            },
            {
              key: 'edgeVisionPothole',
              icon: Shield,
              title: 'Edge AI Pothole & Road Crack Verification',
              desc: 'Use onboard dashcam inference + accelerometer fusion before logging incidents',
            },
          ].map((item) => {
            const Icon = item.icon;
            const enabled = settings[item.key];
            return (
              <div
                key={item.key}
                className="iris-subcard rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold text-slate-900">{item.title}</div>
                    <div className="text-[12.5px] text-slate-500 mt-0.5">{item.desc}</div>
                  </div>
                </div>

                <button
                  onClick={() => toggle(item.key)}
                  className={`w-12 h-6.5 rounded-full transition-colors p-0.5 cursor-pointer flex-shrink-0 ${
                    enabled ? 'bg-[#7C3AED]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5.5 h-5.5 rounded-full bg-white shadow-xs transition-transform ${
                      enabled ? 'translate-x-5.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex items-center justify-between">
          <div className="text-[13px] text-slate-600">
            Telemetry Polling Interval:{' '}
            <select
              value={settings.telemetryInterval}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, telemetryInterval: e.target.value }))
              }
              className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-semibold text-slate-800"
            >
              <option value="2s">2 seconds (Real-time)</option>
              <option value="5s">5 seconds (Standard)</option>
              <option value="15s">15 seconds (Eco)</option>
            </select>
          </div>

          <button
            onClick={handleSave}
            className="iris-purple-btn text-white px-5 py-2.5 rounded-xl text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer"
          >
            {saved && <Check className="w-4 h-4" />}
            <span>{saved ? 'Preferences Saved' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-4 iris-card rounded-2xl p-5 space-y-3">
        <h3 className="text-[16px] font-bold text-slate-900">Authority Profile</h3>
        <div className="iris-subcard rounded-xl p-3.5 space-y-1.5 text-[13px]">
          <div className="text-slate-500">Organization</div>
          <div className="font-semibold text-slate-900">
            {cityData.name} Municipal Authority
          </div>
          <div className="text-slate-500 pt-2">System Version</div>
          <div className="font-semibold text-slate-900">IRIS Web Console v2.4</div>
          <div className="text-slate-500 pt-2">Active Edge Nodes</div>
          <div className="font-semibold text-emerald-700">
            {cityData.kpis.activeVehicles} Connected Vehicles
          </div>
        </div>
      </div>
    </div>
  );
}
