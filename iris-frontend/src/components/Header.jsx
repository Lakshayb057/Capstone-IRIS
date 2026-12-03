import React, { useState } from 'react';
import { Bell, ChevronDown, LogOut, ShieldCheck, User } from 'lucide-react';
import { NOTIFICATIONS } from '../data/mockData';

export function HeaderActions({ onNavigate, compact = false }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Notification Bell */}
      <div className="relative">
        <button
          onClick={() => {
            setNotifOpen((prev) => !prev);
            setProfileOpen(false);
          }}
          aria-label="Notifications"
          className={`relative ${
            compact ? 'w-9 h-9' : 'w-10 h-10'
          } rounded-full bg-white border border-slate-200/90 shadow-xs flex items-center justify-center text-[#1F2937] hover:border-violet-300 hover:text-violet-700 transition-colors cursor-pointer`}
        >
          <Bell className="w-[18px] h-[18px]" strokeWidth={2} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
          )}
        </button>

        {notifOpen && (
          <div className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-16 sm:top-auto sm:mt-2 sm:w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-[13.5px] font-semibold text-slate-900">
                Notifications ({unreadCount})
              </span>
              <button
                onClick={markAllRead}
                className="text-[12px] font-medium text-violet-600 hover:text-violet-800 cursor-pointer"
              >
                Mark all read
              </button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    setNotifOpen(false);
                    onNavigate('incidents');
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-colors cursor-pointer ${
                    n.unread ? 'bg-violet-50/70 hover:bg-violet-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-slate-900">{n.title}</span>
                    <span className="text-[11px] text-slate-400">{n.time}</span>
                  </div>
                  <p className="text-[12px] text-slate-600 mt-0.5">{n.detail}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Admin Profile Pill */}
      <div className="relative">
        <button
          onClick={() => {
            setProfileOpen((prev) => !prev);
            setNotifOpen(false);
          }}
          className={`flex items-center gap-2 bg-white border border-slate-200/90 rounded-2xl ${
            compact ? 'p-1 pr-2' : 'pl-2 pr-3 py-1.5'
          } shadow-xs hover:border-violet-300 transition-colors cursor-pointer`}
        >
          <div
            className={`${
              compact ? 'w-7 h-7 text-[12.5px]' : 'w-8 h-8 text-[14px]'
            } rounded-full bg-[#DDD6FE] text-[#6D28D9] font-bold flex items-center justify-center`}
          >
            A
          </div>
          <div className="text-left hidden sm:block leading-tight">
            <div className="text-[13px] font-semibold text-[#111827]">Admin</div>
            <div className="text-[11px] text-[#64748B]">Municipal Authority</div>
          </div>
          <ChevronDown className="w-4 h-4 text-[#64748B]" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 mt-2 w-52 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-2xl shadow-xl py-1.5 z-50">
            <div className="px-3.5 py-2 border-b border-slate-100">
              <div className="text-[13px] font-semibold text-slate-900">Municipal Admin</div>
              <div className="text-[11.5px] text-slate-500">admin@iris-smartcity.in</div>
            </div>
            <button
              onClick={() => {
                setProfileOpen(false);
                onNavigate('settings');
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <User className="w-4 h-4 text-slate-400" />
              Account &amp; Role
            </button>
            <button
              onClick={() => {
                setProfileOpen(false);
                onNavigate('settings');
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              System Permissions
            </button>
            <div className="my-1 border-t border-slate-100" />
            <button
              onClick={() => setProfileOpen(false)}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-rose-600 hover:bg-rose-50 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Header({ title, subtitle, cityName, onNavigate }) {
  return (
    <header className="flex items-start sm:items-center justify-between gap-3 pb-4 sm:pb-5">
      <div className="min-w-0">
        <h1 className="text-[21px] sm:text-[25px] lg:text-[26px] font-bold tracking-tight text-[#111827] leading-tight truncate">
          {title}
        </h1>
        <p className="text-[12.5px] sm:text-[13.5px] text-[#64748B] mt-0.5 leading-snug">
          {subtitle}
        </p>
      </div>

      {/* Mobile City Badge (Bell & Profile live in mobile top bar) */}
      <span className="md:hidden flex-shrink-0 text-[12px] font-semibold text-violet-700 bg-violet-100/90 px-3 py-1 rounded-full">
        {cityName}
      </span>

      {/* Desktop Header Actions */}
      <div className="hidden md:flex flex-shrink-0">
        <HeaderActions onNavigate={onNavigate} />
      </div>
    </header>
  );
}
