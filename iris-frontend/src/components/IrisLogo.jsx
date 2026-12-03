import React from 'react';

export default function IrisLogo() {
  return (
    <div className="flex items-start gap-3 px-2 py-1 select-none">
      {/* Purple 3D Hexagon Ring Icon */}
      <div className="relative flex-shrink-0 mt-0.5">
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-sm"
        >
          <defs>
            <linearGradient id="irisGrad1" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="55%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="irisGrad2" x1="18" y1="4" x2="18" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          {/* Outer Hexagon */}
          <path
            d="M18 2.5L31.5 10.25V25.75L18 33.5L4.5 25.75V10.25L18 2.5Z"
            fill="url(#irisGrad1)"
          />
          {/* Inner Hexagon Cutout */}
          <path
            d="M18 8.5L26 13.1V22.9L18 27.5L10 22.9V13.1L18 8.5Z"
            fill="#FFFFFF"
          />
          {/* Top-left accent facet */}
          <path
            d="M18 2.5L4.5 10.25L10 13.1L18 8.5V2.5Z"
            fill="url(#irisGrad2)"
            opacity="0.7"
          />
          {/* Small floating node dot on top-left */}
          <circle cx="8" cy="8" r="2.6" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="leading-tight">
        <div className="text-[22px] font-extrabold tracking-tight text-[#111827] leading-none">
          IRIS
        </div>
        <div className="mt-1 text-[10.5px] font-medium text-[#64748B] leading-[1.25]">
          Intelligent Road
          <br />
          Inspection &amp; Safety
        </div>
      </div>
    </div>
  );
}
