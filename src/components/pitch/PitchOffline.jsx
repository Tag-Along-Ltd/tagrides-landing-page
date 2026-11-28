'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CloudOff, Download, Wifi, WifiOff } from 'lucide-react';

function subscribeToConnectivity(callback) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

export function PitchOffline() {
  const [status, setStatus] = useState('preparing');
  const online = useSyncExternalStore(
    subscribeToConnectivity,
    () => navigator.onLine,
    () => true,
  );
  const workerRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function prepare() {
      if (!('serviceWorker' in navigator)) {
        if (active) setStatus('unsupported');
        return;
      }
      try {
        const registration = await navigator.serviceWorker.register('/pitch-sw.js', {
          scope: '/',
        });
        workerRef.current = registration;
        await navigator.serviceWorker.ready;
        if (active) setStatus('ready');
      } catch (error) {
        console.warn('Pitch offline preparation failed', error);
        if (active) setStatus('error');
      }
    }

    prepare();
    return () => {
      active = false;
    };
  }, []);

  const label =
    status === 'ready'
      ? online
        ? 'Ready offline'
        : 'Offline mode'
      : status === 'preparing'
        ? 'Preparing offline…'
        : status === 'unsupported'
          ? 'Offline unavailable'
          : 'Offline not ready';

  return (
    <div className="flex items-center justify-center gap-2 border-t border-border/40 px-3 py-1.5 text-center text-[10px] text-foreground-muted sm:px-4">
      <span
        className="inline-flex items-center gap-1.5"
        role="status"
        title="Presentation assets are cached for offline use after preparation"
      >
        {status === 'ready' ? (
          online ? (
            <Download aria-hidden="true" className="size-3 text-primary-soft" />
          ) : (
            <WifiOff aria-hidden="true" className="size-3 text-accent" />
          )
        ) : status === 'preparing' ? (
          <Download aria-hidden="true" className="size-3 text-primary-soft" />
        ) : (
          <CloudOff aria-hidden="true" className="size-3 text-foreground-muted" />
        )}
        <span>{label}</span>
      </span>
      {!online && (
        <span className="hidden items-center gap-1.5 text-foreground-disabled sm:inline-flex">
          <Wifi aria-hidden="true" className="size-3" />
          External sources need internet
        </span>
      )}
    </div>
  );
}
