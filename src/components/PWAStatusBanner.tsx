import { RefreshCw, WifiOff, X } from 'lucide-react';

interface PWAStatusBannerProps {
  updateReady: boolean;
  isOffline: boolean;
  onApplyUpdate: () => void;
  onDismissUpdate: () => void;
}

export function PWAStatusBanner({
  updateReady,
  isOffline,
  onApplyUpdate,
  onDismissUpdate,
}: PWAStatusBannerProps) {
  if (!updateReady && !isOffline) return null;

  return (
    <div className="pwa-toast-stack no-print" aria-live="polite">
      {updateReady && (
        <div className="pwa-toast" role="status">
          <div className="pwa-toast-body">
            <RefreshCw size={15} className="pwa-toast-icon" aria-hidden="true" />
            <span>A new version is available.</span>
          </div>
          <div className="pwa-toast-actions">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={onApplyUpdate}
            >
              Refresh
            </button>
            <button
              type="button"
              className="icon-btn icon-btn-sm"
              onClick={onDismissUpdate}
              aria-label="Dismiss update notification"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {isOffline && (
        <div className="pwa-toast pwa-toast-offline" role="status">
          <div className="pwa-toast-body">
            <WifiOff size={15} className="pwa-toast-icon-warm" aria-hidden="true" />
            <span>Offline mode — viewing cached copy.</span>
          </div>
        </div>
      )}
    </div>
  );
}
