'use client';

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';

const OnlineContext = createContext(true);

function subscribe(callback) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

export function OnlineStatusProvider({ children }) {
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  const [preparedOffline, setPreparedOffline] = useState(false);

  useEffect(() => {
    let active = true;
    if (!navigator.onLine && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => {
        if (active) setPreparedOffline(true);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <OnlineContext.Provider value={online || preparedOffline}>{children}</OnlineContext.Provider>
  );
}

export function useOnlineStatus() {
  return useContext(OnlineContext);
}
