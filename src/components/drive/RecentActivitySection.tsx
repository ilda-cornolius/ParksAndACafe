import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faMugHot, faTree } from "@fortawesome/free-solid-svg-icons";
import { formatDistance, formatSavedAgo } from "@/lib/geo";
import { openInGoogleMaps } from "@/lib/maps";
import type { SavedPlace } from "@/types";

type RecentActivitySectionProps = {
  places: SavedPlace[];
};

export default function RecentActivitySection({ places }: RecentActivitySectionProps) {
  const today = places.filter((place) => {
    const saved = new Date(place.savedAt);
    const now = new Date();
    return saved.toDateString() === now.toDateString();
  });
  const items = (today.length ? today : places).slice(0, 4);

  return (
    <section className="mt-8 px-6" id="recent-activity">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-800">{today.length ? "Saved Today" : "Recently Saved"}</h2>
        {items[0] && (
          <button
            type="button"
            className="text-blue-600 text-sm font-semibold"
            onClick={() => openInGoogleMaps(items[0])}
          >
            View on Map
          </button>
        )}
      </div>
      <div className="space-y-4">
        {!items.length && (
          <div className="bg-white p-4 rounded-2xl border border-slate-100 text-sm text-slate-500">
            Tap Tag Park or Tag Cafe while you are driving or walking. We will geo-scan for the nearest match and save it.
          </div>
        )}
        {items.map((place) => (
          <div
            key={place.id}
            className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                place.kind === "cafe"
                  ? "bg-orange-50 text-orange-600"
                  : "bg-green-50 text-green-600"
              }`}
            >
              <FontAwesomeIcon icon={place.kind === "cafe" ? faMugHot : faTree} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sm">{place.name}</h3>
              <p className="text-xs text-slate-500">
                {formatSavedAgo(place.savedAt)} • {formatDistance(place.distanceMeters)}
              </p>
            </div>
            <button
              type="button"
              className="text-slate-400 hover:text-blue-600"
              onClick={() => openInGoogleMaps(place)}
              aria-label={`Open ${place.name} in Google Maps`}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
