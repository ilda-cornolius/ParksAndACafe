import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faTree } from "@fortawesome/free-solid-svg-icons";
import { formatDistance } from "@/lib/geo";
import { osmEmbedUrl, openInGoogleMaps } from "@/lib/maps";
import { findNearbyPlaces } from "@/lib/overpass";
import { useAppState } from "@/context/AppState";
import type { NearbyPlace } from "@/types";

export default function Explore() {
  const { coords, locationError, refreshLocation, savePlace } = useAppState();
  const [nearby, setNearby] = useState<NearbyPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coords) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([findNearbyPlaces("park", coords), findNearbyPlaces("cafe", coords)])
      .then(([parks, cafes]) => {
        if (cancelled) return;
        setNearby(
          [...parks.slice(0, 6), ...cafes.slice(0, 6)].sort(
            (a, b) => a.distanceMeters - b.distanceMeters
          )
        );
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Scan failed.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [coords]);

  return (
    <div>
      <header className="bg-white px-6 pt-12 pb-6 border-b border-slate-100">
        <h1 className="text-2xl font-extrabold tracking-tight">Explore nearby</h1>
        <p className="text-sm text-slate-500 mt-1">Parks and cafes around your current pin.</p>
      </header>
      <main className="pb-32">
        <div className="h-52 bg-slate-200">
          {coords ? (
            <iframe
              title="Nearby map"
              className="w-full h-full border-0"
              src={osmEmbedUrl(coords, 0.02)}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-slate-500 px-6 text-center">
              {locationError || "Waiting for location…"}
            </div>
          )}
        </div>
        <div className="px-6 py-5 space-y-3">
          {loading && <p className="text-sm text-slate-500">Scanning the area…</p>}
          {error && <p className="text-sm text-amber-700">{error}</p>}
          <button
            type="button"
            className="text-sm font-bold text-blue-600"
            onClick={() => void refreshLocation()}
          >
            Refresh location
          </button>
          {nearby.map((place) => (
            <div
              key={place.id}
              className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm"
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  place.kind === "cafe"
                    ? "bg-orange-50 text-orange-600"
                    : "bg-green-50 text-green-600"
                }`}
              >
                <FontAwesomeIcon icon={place.kind === "cafe" ? faMugHot : faTree} />
              </div>
              <button
                type="button"
                className="flex-1 text-left"
                onClick={() => openInGoogleMaps(place)}
              >
                <p className="font-bold text-sm">{place.name}</p>
                <p className="text-xs text-slate-500">{formatDistance(place.distanceMeters)}</p>
              </button>
              <button
                type="button"
                className="text-xs font-bold text-blue-600"
                onClick={() => savePlace(place, "explore")}
              >
                Save
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
