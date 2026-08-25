import { Link, useOutletContext } from "react-router-dom";
import PipPanel from "@/components/widget/PipPanel";
import { useAppState } from "@/context/AppState";
import type { PlaceKind } from "@/types";

type ShellContext = {
  busy: boolean;
};

export default function Widget() {
  const { busy } = useOutletContext<ShellContext>();
  const { tagNearest, scanStatus, locationError } = useAppState();

  const onTag = (kind: PlaceKind) => {
    void tagNearest(kind, "widget");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="px-5 pt-8 pb-3 flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Parks &amp; Cafe
        </p>
        <Link to="/" className="text-xs font-bold text-blue-300">
          Open app
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 pb-8">
        <PipPanel onTag={onTag} busy={busy || scanStatus === "scanning"} />
      </div>
      {locationError && (
        <p className="px-5 pb-6 text-xs text-amber-200">{locationError}</p>
      )}
    </div>
  );
}
