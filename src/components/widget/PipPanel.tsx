import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faTree } from "@fortawesome/free-solid-svg-icons";
import type { PlaceKind } from "@/types";

type PipPanelProps = {
  onTag: (kind: PlaceKind) => void;
  busy?: boolean;
};

export default function PipPanel({ onTag, busy }: PipPanelProps) {
  return (
    <div className="w-[248px] max-w-full rounded-3xl bg-slate-900 text-white p-4 shadow-2xl">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
        Parks &amp; Cafe widget
      </p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => onTag("park")}
          className="rounded-2xl bg-green-600 py-6 flex flex-col items-center gap-2 active:scale-95 disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faTree} className="text-2xl" />
          <span className="font-bold text-sm">Park</span>
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onTag("cafe")}
          className="rounded-2xl bg-orange-500 py-6 flex flex-col items-center gap-2 active:scale-95 disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faMugHot} className="text-2xl" />
          <span className="font-bold text-sm">Cafe</span>
        </button>
      </div>
      <p className="text-[11px] text-slate-400 mt-3 leading-snug">
        Tap once. We scan around you and save the nearest match to Google Maps.
      </p>
    </div>
  );
}
