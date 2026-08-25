import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { formatDistance, getCurrentPosition, watchPosition } from "@/lib/geo";
import { googleMapsSearchUrl, openInGoogleMaps } from "@/lib/maps";
import { findNearbyPlaces } from "@/lib/overpass";
import { loadPlaces, loadSettings, savePlaces, saveSettings } from "@/lib/storage";
import type {
  AppSettings,
  Coords,
  NearbyPlace,
  PlaceKind,
  SavedPlace,
  SaveSource,
  ScanStatus,
} from "@/types";

type ScanResult = {
  kind: PlaceKind;
  candidates: NearbyPlace[];
  index: number;
};

type AppStateValue = {
  coords: Coords | null;
  locationError: string | null;
  places: SavedPlace[];
  settings: AppSettings;
  scanStatus: ScanStatus;
  scanResult: ScanResult | null;
  scanError: string | null;
  tagNearest: (kind: PlaceKind, source?: SaveSource) => Promise<SavedPlace | null>;
  savePlace: (place: NearbyPlace, source?: SaveSource) => SavedPlace;
  confirmCandidate: (source?: SaveSource) => SavedPlace | null;
  tryNextCandidate: () => void;
  dismissScan: () => void;
  removePlace: (id: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  refreshLocation: () => Promise<void>;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [places, setPlaces] = useState<SavedPlace[]>(() => loadPlaces());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [scanStatus, setScanStatus] = useState<ScanStatus>("idle");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);

  useEffect(() => {
    savePlaces(places);
  }, [places]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const refreshLocation = useCallback(async () => {
    try {
      const next = await getCurrentPosition();
      setCoords(next);
      setLocationError(null);
    } catch (error) {
      setLocationError(error instanceof Error ? error.message : "Location unavailable.");
    }
  }, []);

  useEffect(() => {
    void refreshLocation();
    return watchPosition((next) => {
      setCoords(next);
      setLocationError(null);
    });
  }, [refreshLocation]);

  const persistPlace = useCallback(
    (candidate: NearbyPlace, source: SaveSource) => {
      const saved: SavedPlace = {
        ...candidate,
        savedAt: new Date().toISOString(),
        source,
        googleMapsUrl: googleMapsSearchUrl(candidate),
      };
      setPlaces((current) => [saved, ...current.filter((item) => item.id !== saved.id)]);
      if (settings.autoOpenMaps) {
        openInGoogleMaps(saved);
      }
      toast.success(`Saved ${saved.name}`, {
        description: `${formatDistance(saved.distanceMeters)} · added to your Parks & Cafe list`,
      });
      return saved;
    },
    [settings.autoOpenMaps]
  );

  const tagNearest = useCallback(
    async (kind: PlaceKind, source: SaveSource = "drive") => {
      setScanError(null);
      setScanStatus("locating");
      setScanResult({ kind, candidates: [], index: 0 });
      try {
        const here = coords ?? (await getCurrentPosition());
        setCoords(here);
        setScanStatus("scanning");
        const candidates = await findNearbyPlaces(kind, here);
        if (!candidates.length) {
          throw new Error(
            kind === "park"
              ? "No parks found nearby. Try again a little closer."
              : "No cafes found nearby. Try again a little closer."
          );
        }
        const result = { kind, candidates, index: 0 };
        setScanResult(result);
        if (!settings.confirmBeforeSave) {
          const saved = persistPlace(candidates[0], source);
          setScanStatus("idle");
          return saved;
        }
        setScanStatus("found");
        return null;
      } catch (error) {
        const message = error instanceof Error ? error.message : "Scan failed.";
        setScanError(message);
        setScanStatus("error");
        toast.error(message);
        return null;
      }
    },
    [coords, persistPlace, settings.confirmBeforeSave]
  );

  const savePlace = useCallback(
    (place: NearbyPlace, source: SaveSource = "explore") => persistPlace(place, source),
    [persistPlace]
  );

  const confirmCandidate = useCallback(
    (source: SaveSource = "drive") => {
      if (!scanResult) return null;
      const candidate = scanResult.candidates[scanResult.index];
      if (!candidate) return null;
      const saved = persistPlace(candidate, source);
      setScanStatus("idle");
      return saved;
    },
    [persistPlace, scanResult]
  );

  const tryNextCandidate = useCallback(() => {
    setScanResult((current) => {
      if (!current) return current;
      const nextIndex = (current.index + 1) % current.candidates.length;
      return { ...current, index: nextIndex };
    });
  }, []);

  const dismissScan = useCallback(() => {
    setScanStatus("idle");
    setScanError(null);
  }, []);

  const removePlace = useCallback((id: string) => {
    setPlaces((current) => current.filter((place) => place.id !== id));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  const value = useMemo<AppStateValue>(
    () => ({
      coords,
      locationError,
      places,
      settings,
      scanStatus,
      scanResult,
      scanError,
      tagNearest,
      savePlace,
      confirmCandidate,
      tryNextCandidate,
      dismissScan,
      removePlace,
      updateSettings,
      refreshLocation,
    }),
    [
      coords,
      locationError,
      places,
      settings,
      scanStatus,
      scanResult,
      scanError,
      tagNearest,
      savePlace,
      confirmCandidate,
      tryNextCandidate,
      dismissScan,
      removePlace,
      updateSettings,
      refreshLocation,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used inside AppStateProvider");
  return value;
}
