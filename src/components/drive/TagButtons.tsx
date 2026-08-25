import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faTree } from "@fortawesome/free-solid-svg-icons";
import type { PlaceKind } from "@/types";

type TagButtonsProps = {
  onTag: (kind: PlaceKind) => void;
  busy?: boolean;
  compact?: boolean;
};

export default function TagButtons({ onTag, busy, compact }: TagButtonsProps) {
  const pad = compact ? "p-4" : "p-6";
  const iconBox = compact ? "w-12 h-12 text-xl" : "w-16 h-16 text-2xl";

  return (
    <div className={`grid grid-cols-2 gap-4 ${compact ? "" : ""}`}>
      <button
        type="button"
        disabled={busy}
        onClick={() => onTag("park")}
        className={`group bg-white ${pad} rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-60`}
      >
        <div
          className={`${iconBox} bg-green-100 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors`}
        >
          <FontAwesomeIcon icon={faTree} />
        </div>
        <span className="font-bold text-slate-700">Tag Park</span>
        {!compact && (
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
            Tap to Save
          </span>
        )}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => onTag("cafe")}
        className={`group bg-white ${pad} rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-60`}
      >
        <div
          className={`${iconBox} bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors`}
        >
          <FontAwesomeIcon icon={faMugHot} />
        </div>
        <span className="font-bold text-slate-700">Tag Cafe</span>
        {!compact && (
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
            Tap to Save
          </span>
        )}
      </button>
    </div>
  );
}
