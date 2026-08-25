import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faTree, faGripVertical } from "@fortawesome/free-solid-svg-icons";
import type { PlaceKind } from "@/types";

type MapsOverlayWidgetProps = {
  onTag: (kind: PlaceKind) => void;
  busy?: boolean;
};

export default function MapsOverlayWidget({ onTag, busy }: MapsOverlayWidgetProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="absolute right-4 top-20 z-30 maps-overlay-widget"
    >
      <div className="w-[168px] rounded-3xl bg-white/95 backdrop-blur-md border border-white/70 shadow-xl p-3">
        <div className="flex items-center justify-between mb-2 px-1 text-slate-400">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Maps widget
          </span>
          <FontAwesomeIcon icon={faGripVertical} className="text-xs" />
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => onTag("park")}
          className="w-full mb-2 bg-green-600 text-white rounded-2xl py-3 px-3 flex items-center gap-2 active:scale-95 transition disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faTree} />
          <span className="font-bold text-sm">Park</span>
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onTag("cafe")}
          className="w-full bg-orange-500 text-white rounded-2xl py-3 px-3 flex items-center gap-2 active:scale-95 transition disabled:opacity-60"
        >
          <FontAwesomeIcon icon={faMugHot} />
          <span className="font-bold text-sm">Cafe</span>
        </button>
      </div>
    </div>
  );
}
