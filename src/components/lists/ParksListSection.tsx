import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical, faTree } from "@fortawesome/free-solid-svg-icons";
import { formatDistance } from "@/lib/geo";
import { openInGoogleMaps } from "@/lib/maps";
import type { SavedPlace } from "@/types";

const PARK_IMAGES = [
  "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_77d7f5aecb_5ae6fab43e0d7f87.png",
  "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_96bff14d69_1bd690108b6bb6bd.png",
];

type ParksListSectionProps = {
  parks: SavedPlace[];
  onRemove: (id: string) => void;
};

export default function ParksListSection({ parks, onRemove }: ParksListSectionProps) {
  return (
    <section className="mb-8" id="parks-list">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <FontAwesomeIcon icon={faTree} className="text-green-600" />
          Recent Parks
        </h2>
        <span className="text-xs text-slate-400 font-medium">{parks.length} saved</span>
      </div>
      <div className="space-y-3">
        {!parks.length && (
          <p className="text-sm text-slate-500 bg-white rounded-2xl border border-slate-100 p-4">
            No parks yet. From Drive, tap Tag Park while you are nearby.
          </p>
        )}
        {parks.map((place, index) => (
          <div
            key={place.id}
            className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm"
          >
            <img
              alt=""
              className="w-16 h-16 rounded-xl object-cover"
              src={PARK_IMAGES[index % PARK_IMAGES.length]}
            />
            <button
              type="button"
              className="flex-1 text-left"
              onClick={() => openInGoogleMaps(place)}
            >
              <h3 className="font-bold text-sm">{place.name}</h3>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                Tagged {place.source === "voice" ? "via Voice" : "from Drive"}
              </p>
              <p className="text-xs text-slate-500 mt-1">{formatDistance(place.distanceMeters)}</p>
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400"
              onClick={() => onRemove(place.id)}
              aria-label={`Remove ${place.name}`}
            >
              <FontAwesomeIcon icon={faEllipsisVertical} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
