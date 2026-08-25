import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMugHot, faTree } from "@fortawesome/free-solid-svg-icons";
import { formatDistance } from "@/lib/geo";
import { openInGoogleMaps } from "@/lib/maps";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAppState } from "@/context/AppState";

export default function ScanSheet() {
  const {
    settings,
    scanStatus,
    scanResult,
    scanError,
    confirmCandidate,
    tryNextCandidate,
    dismissScan,
  } = useAppState();

  const candidate = scanResult?.candidates[scanResult.index];
  const open =
    scanStatus === "locating" ||
    scanStatus === "scanning" ||
    scanStatus === "error" ||
    (settings.confirmBeforeSave && scanStatus === "found");

  return (
    <Sheet open={open} onOpenChange={(next) => !next && dismissScan()}>
      <SheetContent side="bottom" className="rounded-t-3xl pb-10">
        <SheetHeader>
          <SheetTitle>
            {scanStatus === "locating" && "Getting your location"}
            {scanStatus === "scanning" && "Scanning the area"}
            {scanStatus === "found" && "Nearest match"}
            {scanStatus === "error" && "Could not scan"}
          </SheetTitle>
        </SheetHeader>
        {(scanStatus === "locating" || scanStatus === "scanning") && (
          <p className="text-sm text-slate-500 mt-3">
            Looking for the nearest {scanResult?.kind === "cafe" ? "cafe" : "park"} around you…
          </p>
        )}
        {scanStatus === "error" && (
          <p className="text-sm text-slate-600 mt-3">{scanError}</p>
        )}
        {scanStatus === "found" && candidate && (
          <div className="mt-4">
            <div className="flex items-center gap-4 mb-5">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  candidate.kind === "cafe"
                    ? "bg-orange-50 text-orange-600"
                    : "bg-green-50 text-green-600"
                }`}
              >
                <FontAwesomeIcon
                  icon={candidate.kind === "cafe" ? faMugHot : faTree}
                  className="text-xl"
                />
              </div>
              <div>
                <p className="font-bold">{candidate.name}</p>
                <p className="text-sm text-slate-500">{formatDistance(candidate.distanceMeters)}</p>
                {candidate.address && (
                  <p className="text-xs text-slate-400 mt-1">{candidate.address}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={tryNextCandidate}
                className="rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-600"
              >
                Next nearby
              </button>
              <button
                type="button"
                onClick={() => confirmCandidate("drive")}
                className="rounded-2xl bg-blue-600 py-3 text-sm font-bold text-white"
              >
                Save to Maps
              </button>
            </div>
            <button
              type="button"
              className="w-full mt-3 text-sm font-semibold text-blue-600"
              onClick={() => openInGoogleMaps(candidate)}
            >
              Preview in Google Maps
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
