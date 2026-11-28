import React from 'react';
import { IconVolume } from './Icons';

export default function VoiceAlertBanner({ message, variant = 'amber', onDismiss }) {
  if (!message) return null;

  return (
    <div className={`voice-alert-banner ${variant}`} role="status" aria-live="polite">
      <div className="voice-alert-left">
        <div className={`kpi-icon-tile ${variant === 'emerald' ? 'emerald' : 'amber'}`}>
          <IconVolume size={20} />
        </div>
        <div className="voice-alert-copy">
          <span className="voice-alert-eyebrow">SPOKEN VOICE ALERT · LIVE</span>
          <p className="voice-alert-msg">&ldquo;{message}&rdquo;</p>
        </div>
      </div>

      <div className="voice-alert-right">
        <div className="voice-eq" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        {onDismiss && (
          <button
            type="button"
            className="voice-alert-close"
            onClick={onDismiss}
            aria-label="Dismiss voice alert"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
