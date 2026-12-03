import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header, { HeaderActions } from './components/Header';
import IrisLogo from './components/IrisLogo';
import DashboardView from './components/DashboardView';
import LiveMapView from './components/LiveMapView';
import VehiclesView from './components/VehiclesView';
import IncidentsView from './components/IncidentsView';
import AnalyticsView from './components/AnalyticsView';
import ReportsView from './components/ReportsView';
import SettingsView from './components/SettingsView';
import { CITIES, VEHICLES, INCIDENTS } from './data/mockData';

const PAGE_META = {
  dashboard: {
    title: 'Operations Dashboard',
    subtitle: 'Real-time city monitoring and road safety insights',
  },
  'live-map': {
    title: 'Live GIS Map',
    subtitle: 'Real-time vehicles, routes and urban hazards',
  },
  vehicles: {
    title: 'Vehicle Inspection',
    subtitle: 'Live fleet telemetry, route progress and diagnostics',
  },
  incidents: {
    title: 'Incident Alerts',
    subtitle: 'Active alerts and reported road incidents',
  },
  analytics: {
    title: 'Safety & Air Analytics',
    subtitle: 'Corridor performance, road health and PM2.5 trends',
  },
  reports: {
    title: 'Inspection Reports',
    subtitle: 'Downloadable municipal road safety and AQI audits',
  },
  settings: {
    title: 'System Settings',
    subtitle: 'Configure alert thresholds, telemetry and authority preferences',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [focusedIncident, setFocusedIncident] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const meta = PAGE_META[activePage] || PAGE_META.dashboard;

  const handleNavigate = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (page !== 'live-map') {
      setFocusedIncident(null);
    }
  };

  const handleViewIncidentOnMap = (incident) => {
    setFocusedIncident(incident);
    setActivePage('live-map');
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#F8F9FD] flex flex-col md:flex-row overflow-x-hidden relative">
      {/* Unified Mobile & Small-Screen Top Bar (< md) */}
      <div className="md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-9 h-9 rounded-xl bg-slate-100/80 hover:bg-violet-100 text-slate-800 hover:text-violet-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={2.2} />
          </button>
          <IrisLogo compact />
        </div>

        <HeaderActions onNavigate={handleNavigate} compact />
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
          cities={CITIES}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
        />
      </div>

      {/* Mobile 3-Bar Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full shadow-2xl">
            <Sidebar
              activePage={activePage}
              onNavigate={handleNavigate}
              cities={CITIES}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
              onClose={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 min-h-[calc(100dvh-56px)] md:min-h-screen p-3.5 sm:p-5 lg:p-7 pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          cityName={selectedCity.name}
          onNavigate={handleNavigate}
        />

        <div className="flex-1 flex flex-col">
          {activePage === 'dashboard' && (
            <DashboardView cityData={selectedCity} onNavigate={handleNavigate} />
          )}
          {activePage === 'live-map' && (
            <LiveMapView
              cityData={selectedCity}
              vehicles={VEHICLES}
              incidents={INCIDENTS}
              focusedIncident={focusedIncident}
              onClearFocusedIncident={() => setFocusedIncident(null)}
            />
          )}
          {activePage === 'vehicles' && (
            <VehiclesView
              cityData={selectedCity}
              vehicles={VEHICLES}
              incidents={INCIDENTS}
            />
          )}
          {activePage === 'incidents' && (
            <IncidentsView
              incidents={INCIDENTS}
              onViewOnMap={handleViewIncidentOnMap}
            />
          )}
          {activePage === 'analytics' && <AnalyticsView cityData={selectedCity} />}
          {activePage === 'reports' && <ReportsView cityData={selectedCity} />}
          {activePage === 'settings' && <SettingsView cityData={selectedCity} />}
        </div>
      </main>
    </div>
  );
}
