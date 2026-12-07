import React from 'react';

/**
 * BizMate Invoice brand mark and wordmark.
 */
export default function Logo({ dark = false, showTagline = false }) {
  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
      aria-label="BizMate Invoice Home"
    >
      <span className="w-9 h-9 rounded-xl bg-brand-blue flex items-center justify-center shadow-sm group-hover:bg-brand-blueDark transition-colors shrink-0">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6 4.75C6 4.05964 6.55964 3.5 7.25 3.5H14.5L18.5 7.5V19.25C18.5 19.9404 17.9404 20.5 17.25 20.5H7.25C6.55964 20.5 6 19.9404 6 19.25V4.75Z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14 3.5V8H18.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.25 12H15.25"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M9.25 15.5H12.75"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="17.5" r="3" fill="#18A66A" stroke="#1769E8" strokeWidth="1.2" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-bold tracking-tight ${
            dark ? 'text-white' : 'text-brand-navy'
          }`}
        >
          BizMate <span className="text-brand-blue font-semibold">Invoice</span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] mt-1 font-medium ${
              dark ? 'text-slate-400' : 'text-brand-muted'
            }`}
          >
            Your Business. Simplified.
          </span>
        )}
      </span>
    </a>
  );
}
