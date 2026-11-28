import React from 'react';

export default function CookingLoader({
  title = 'Preparing your workspace...',
  subtitle = 'Syncing live data in the background, please wait.',
  fullscreen = false,
  theme = null,
}) {
  const wrapperClass = fullscreen
    ? 'cooking-loader-fullscreen'
    : 'cooking-loader-overlay';

  return (
    <div
      className={wrapperClass}
      data-cv-theme={theme || undefined}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="cooking-loader-card">
        <div className="cooking-svg-wrap" aria-hidden="true">
          <svg
            className="cooking-svg"
            width="76"
            height="76"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Rising animated steam lines */}
            <path
              className="steam-line steam-1"
              d="M22 19C22 15.5 25 14 25 10.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              className="steam-line steam-2"
              d="M32 17C32 13 35 11.5 35 8"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              className="steam-line steam-3"
              d="M42 19C42 15.5 45 14 45 10.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* Gently rocking dining cloche / cooking lid */}
            <g className="cloche-lid">
              <circle cx="32" cy="23" r="3" fill="currentColor" />
              <path
                d="M12 44C12 32.954 20.954 24 32 24C43.046 24 52 32.954 52 44"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M20 35C22.2 31.2 26.2 28.8 31 28.4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>

            {/* Serving platter base */}
            <path
              d="M8 45.5H56"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M15 51H49"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </div>

        <h3 className="cooking-loader-title">{title}</h3>
        <p className="cooking-loader-sub">{subtitle}</p>
        <div className="cooking-loader-progress">
          <div className="cooking-loader-bar" />
        </div>
      </div>
    </div>
  );
}
