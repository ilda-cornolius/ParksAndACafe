import type { AppSettings, SavedPlace } from "@/types";

const PLACES_KEY = "parks-and-cafe:places";
const SETTINGS_KEY = "parks-and-cafe:settings";

export const DEFAULT_SETTINGS: AppSettings = {
  autoOpenMaps: true,
  confirmBeforeSave: false,
  overlayOnMap: true,
};

export function loadPlaces(): SavedPlace[] {
  try {
    const raw = localStorage.getItem(PLACES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedPlace[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePlaces(places: SavedPlace[]) {
  localStorage.setItem(PLACES_KEY, JSON.stringify(places));
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AppSettings>) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
