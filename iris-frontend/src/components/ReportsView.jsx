import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, Calendar } from 'lucide-react';

const INITIAL_REPORTS = [
  {
    id: 'RPT-2026-12',
    title: 'Daily Road Surface & Pothole Audit',
    date: 'Dec 03, 2026',
    type: 'Road Safety',
    size: '2.4 MB',
  },
  {
    id: 'RPT-2026-11',
    title: 'Municipal PM2.5 & Air Quality Summary',
    date: 'Dec 02, 2026',
    type: 'Environment',
    size: '1.8 MB',
  },
  {
    id: 'RPT-2026-10',
    title: 'Public Transit Fleet Telemetry & Speed Log',
    date: 'Dec 01, 2026',
    type: 'Fleet Ops',
    size: '3.1 MB',
  },
];

export default function ReportsView({ cityData }) {
  const [downloadedId, setDownloadedId] = useState(null);

  const handleDownload = (id) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="iris-card rounded-2xl p-5">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <div>
            <h2 className="text-[17px] font-bold text-slate-900">
              Generated Inspection Reports — {cityData.name}
            </h2>
            <p className="text-[13px] text-slate-500">
              Automated PDF &amp; CSV exports compiled from edge vehicle sensors
            </p>
          </div>
          <button
            onClick={() => handleDownload('NEW')}
            className="iris-purple-btn text-white px-4 py-2 rounded-xl text-[13.5px] font-semibold cursor-pointer"
          >
            {downloadedId === 'NEW' ? 'Report Exported!' : '+ Generate New Report'}
          </button>
        </div>

        <div className="space-y-3">
          {INITIAL_REPORTS.map((r) => (
            <div
              key={r.id}
              className="iris-subcard rounded-xl p-4 flex items-center justify-between gap-4 flex-wrap"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[14.5px] font-bold text-slate-900">{r.title}</div>
                  <div className="flex items-center gap-3 text-[12.5px] text-slate-500 mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {r.date}
                    </span>
                    <span>•</span>
                    <span>{r.type}</span>
                    <span>•</span>
                    <span>{r.size}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDownload(r.id)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[13px] font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors cursor-pointer"
              >
                {downloadedId === r.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
