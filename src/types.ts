export type PlaceKind = "park" | "cafe";
export type SaveSource = "drive" | "voice" | "widget" | "explore";

export type Coords = {
  lat: number;
  lng: number;
};

export type NearbyPlace = {
  id: string;
  kind: PlaceKind;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  distanceMeters: number;
};

export type SavedPlace = NearbyPlace & {
  savedAt: string;
  source: SaveSource;
  googleMapsUrl: string;
};

export type AppSettings = {
  autoOpenMaps: boolean;
  confirmBeforeSave: boolean;
  overlayOnMap: boolean;
};

export type ScanStatus = "idle" | "locating" | "scanning" | "found" | "saving" | "error";
