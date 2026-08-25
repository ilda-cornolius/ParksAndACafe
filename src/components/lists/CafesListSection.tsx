import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot } from "@fortawesome/free-solid-svg-icons";
import { formatDistance } from "@/lib/geo";
import { openInGoogleMaps } from "@/lib/maps";
import type { SavedPlace } from "@/types";

const CAFE_IMAGES = [
  "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_90cb310938_57b82ac8c81716f9.png",
  "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_6634f79487_c6d37568da52fc19.png",
];

type CafesListSectionProps = {
  cafes: SavedPlace[];
};

export default function CafesListSection({ cafes }: CafesListSectionProps) {
  return (
    <section id="cafes-list">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <FontAwesomeIcon icon={faMugHot} className="text-orange-600" />
          Recent Cafes
        </h2>
        <span className="text-xs text-slate-400 font-medium">{cafes.length} saved</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {!cafes.length && (
          <p className="col-span-2 text-sm text-slate-500 bg-white rounded-2xl border border-slate-100 p-4">
            No cafes yet. From Drive, tap Tag Cafe while you are nearby.
          </p>
        )}
        {cafes.map((place, index) => (
          <button
            type="button"
            key={place.id}
            className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm text-left"
            onClick={() => openInGoogleMaps(place)}
          >
            <img
              alt=""
              className="w-full h-24 rounded-xl object-cover mb-2"
              src={CAFE_IMAGES[index % CAFE_IMAGES.length]}
            />
            <h3 className="font-bold text-sm truncate">{place.name}</h3>
            <p className="text-[10px] text-slate-400 font-bold">
              {formatDistance(place.distanceMeters)}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
