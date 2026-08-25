import type { Coords } from "@/types";

export function haversineMeters(a: Coords, b: Coords) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(h));
}

export function formatDistance(meters: number) {
  if (!Number.isFinite(meters)) return "";
  if (meters < 1609.34) {
    const miles = meters / 1609.34;
    if (miles < 0.1) return `${Math.round(meters)} m away`;
    return `${miles.toFixed(1)} mi away`;
  }
  return `${(meters / 1609.34).toFixed(1)} mi away`;
}

export function formatSavedAgo(iso: string) {
  const then = new Date(iso).getTime();
  const mins = Math.max(0, Math.round((Date.now() - then) / 60000));
  if (mins < 1) return "Just now";
  if (mins === 1) return "Saved 1 min ago";
  if (mins < 60) return `Saved ${mins} mins ago`;
  const hours = Math.round(mins / 60);
  if (hours === 1) return "Saved 1 hr ago";
  if (hours < 24) return `Saved ${hours} hrs ago`;
  return new Date(iso).toLocaleDateString();
}

export function getCurrentPosition(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location is not supported on this device."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          reject(new Error("Turn on location so we can scan for the nearest park or cafe."));
        } else if (err.code === err.TIMEOUT) {
          reject(new Error("Location timed out. Try again in a clearer signal."));
        } else {
          reject(new Error("Could not read your location."));
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 15000 }
    );
  });
}

export function watchPosition(onChange: (coords: Coords) => void) {
  if (!navigator.geolocation) return () => {};
  const id = navigator.geolocation.watchPosition(
    (pos) =>
      onChange({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      }),
    () => {},
    { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 }
  );
  return () => navigator.geolocation.clearWatch(id);
}
