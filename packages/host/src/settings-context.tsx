import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  DEFAULT_SETTINGS,
  loadSettings,
  readSettings,
  openStore,
  saveSettings,
} from "@salvage-rights/shared";
import type { Settings, Store } from "@salvage-rights/shared";
import { clearPending, readPending, writePending } from "./pending-settings";

export interface SettingsValue {
  settings: Settings;
  /** Applies the settings at once and saves them. A failed save keeps them in memory and sets `saveFailed`. */
  update(next: Settings): void;
  /** False until the store is open, and when it falls back to memory. */
  persistent: boolean;
  /** True once the stored settings have been read (or could not be), so a first paint can wait for them. */
  loaded: boolean;
  saveFailed: boolean;
}

// The settings are in the database of Salvage Rights, `salvage-rights:host`: every game follows its theme, and it keeps which BattleTech games are hidden.
const SettingsContext = createContext<SettingsValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [persistent, setPersistent] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [{ storePromise, readPromise }] = useState(() => {
    const opened: Promise<Store> = openStore("host");
    // Resolves once the stored settings have been read; null when they could not be.
    const read: Promise<Settings | null> = opened.then(async (store) => {
      try {
        return await loadSettings(store);
      } catch {
        return null;
      }
    });
    return { storePromise: opened, readPromise: read };
  });
  const changedThisSession = useRef(false);

  // Saves to the store; the pending note (written at `at`) goes once that has worked in a persistent store,
  // and stays if it fails or the store is only memory.
  const save = useCallback(
    (next: Settings, at: number) => {
      storePromise
        .then(async (store) => {
          await saveSettings(store, next);
          return store.persistent;
        })
        .then(
          (persistent) => {
            // A memory store forgets on the next load, so then the note is the only durable copy.
            if (persistent) clearPending(at);
            setSaveFailed(false);
          },
          () => {
            setSaveFailed(true);
          },
        );
    },
    [storePromise],
  );

  useEffect(() => {
    let cancelled = false;
    void Promise.all([storePromise, readPromise]).then(([store, stored]) => {
      if (cancelled) return;
      setPersistent(store.persistent);
      if (!changedThisSession.current) {
        // A note means a save was cut off last time: it is newer than whatever the store holds.
        const note = readPending();
        if (note) {
          const noted = readSettings(note.settings);
          changedThisSession.current = true;
          setSettings(noted);
          save(noted, note.at);
        } else if (stored) {
          setSettings(stored);
        }
      }
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [storePromise, readPromise, save]);

  const update = useCallback(
    (next: Settings) => {
      changedThisSession.current = true;
      setSettings(next);
      save(next, writePending(next));
    },
    [save],
  );

  const value = useMemo(
    () => ({ settings, update, persistent, loaded, saveFailed }),
    [settings, update, persistent, loaded, saveFailed],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsValue {
  const value = useContext(SettingsContext);
  if (value === null) throw new Error("useSettings needs a SettingsProvider");
  return value;
}
